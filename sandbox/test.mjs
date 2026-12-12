import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {sign,verify,origin,quote,checkedUrl} from './flitt.mjs';
import {sandbox} from './server.mjs';
test('Flitt reference, order ownership and amount integrity',()=>{
  // Independently checked with openssl dgst -sha1 on the canonical string.
  assert.equal(sign({server_callback_url:'http://myshop/callback/',order_id:'TestOrder2',currency:'GEL',merchant_id:1549901,order_desc:'Test payment',amount:1000}),'cd0edb710cbbdb6c2a4d965cdb91fdfabc343215');
  const order={id:'X',amount:24900,pid:'103'};
  const response={order_id:'X',payment_id:103,amount:'24900',merchant_id:1549901,currency:'GEL',response_status:'success',order_status:'approved',fee:0};
  const signed=o=>({...o,signature:sign(o)});
  assert.equal(verify(signed(response),order),'approved');
  for(const v of [{order_id:'Y'},{amount:1},{payment_id:104},{currency:'USD'},{merchant_id:22},{response_status:'failure'}])
    assert.throws(()=>verify(signed({...response,...v}),order));
  assert.throws(()=>verify({...response,signature:'bad'},order));
  assert.throws(()=>checkedUrl('https://pay.flitt.com.other.com/merchants/a?token=fake'));
  assert.equal(quote('custom','year'),null);
  assert.deepEqual(['solo','studio','agency'].flatMap(p=>['month','year'].map(t=>quote(p,t).amount)),[24900,249000,59900,599000,159000,1590000]);
});
async function harness(t){
  let state='created',opened=0,id='';
  const gateway={checkout:async(key,q)=>{
    opened++; id=key; assert.equal(q.amount,599000);
    return {pid:'123',url:'https://pay.flitt.com/merchants/demo?token='+key}
  },status:async row=>{assert.equal(row.id,id);return state}};
  const s=sandbox(':memory:',gateway).listen(0,'127.0.0.1');
  await once(s,'listening');
  t.after(()=>s.close());
  let cookie='';
  const call=(p,body=null,o=origin)=>fetch('http://127.0.0.1:'+s.address().port+p,{redirect:'manual',
    headers:{origin:o,cookie},...(body===null?{}:{method:'POST',body:new URLSearchParams(body)})});
  assert.equal((await call('/sandbox/start','plan=solo&period=month','https://evil.example')).status,403);
  assert.equal((await call('/sandbox/start','plan=custom&period=month')).status,400);
  const html=await call("/");
  assert.equal(html.headers.get("referrer-policy"),"same-origin");
  const a=await call('/sandbox/start','plan=studio&period=year&amount=1');
  assert.match(a.headers.get('set-cookie'),/HttpOnly; SameSite=Lax; Secure/);
  cookie=a.headers.get('set-cookie').split(';')[0];
  return {call,opened:()=>opened,set:v=>state=v,id:()=>id};
}
test('Ignore forged returns, reuse pending checkout, no paid access until upstream approval, sign out',async t=>{
  const {call,opened,set,id}=await harness(t);
  assert.equal((await call('/onboarding')).headers.get('location'),'/sandbox/review');
  const first=await call('/sandbox/pay','');
  assert.equal(first.status,303);
  assert.equal((await call('/sandbox/return','order_status=approved','null')).headers.get('location'),'/sandbox/result');
  assert.equal((await call('/sandbox/notify/'+id(),'order_status=approved','null')).status,200);
  assert.equal((await call('/onboarding')).status,303);
  assert.equal((await call('/sandbox/pay','')).headers.get('location'),first.headers.get('location'));
  set('processing');
  assert.equal((await call('/sandbox/pay','')).headers.get('location'),'/sandbox/result');
  assert.equal(opened(),1);
  set('approved');
  await call('/sandbox/pay','');
  assert.equal(opened(),1);
  assert.match(await (await call('/onboarding')).text(),/ბრენდის გაცნობა/);
  await call('/sandbox/end','');
  assert.equal((await call('/onboarding')).status,401);
});
test('Declined order permits a new attempt only after reconciliation',async t=>{
  const {call,opened,set}=await harness(t);
  await call('/sandbox/pay','');
  set('declined');
  await call('/sandbox/pay','');
  assert.equal(opened(),2);
  assert.equal((await call('/onboarding')).status,303);
});

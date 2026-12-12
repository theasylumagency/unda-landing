import {createServer} from 'node:http';
import {randomBytes,createHash,randomUUID} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as flitt from './flitt.mjs';
import {origin,quote,checkedUrl} from './flitt.mjs';
import * as ui from './views.mjs';

const cookie='__Host-unda-trial';
const ttl=7200;
const digest=raw=>createHash('sha256').update(raw).digest('hex');
const terminal=['declined','expired','reversed'];
export function sandbox(file,gateway=flitt) {
  const db=new DatabaseSync(file);
  db.exec(`PRAGMA secure_delete=ON;
    CREATE TABLE IF NOT EXISTS trials (
      sid TEXT PRIMARY KEY, plan TEXT NOT NULL, period TEXT NOT NULL, amount INTEGER NOT NULL,
      expires INTEGER NOT NULL, id TEXT UNIQUE, pid TEXT, url TEXT, state TEXT, checked INTEGER DEFAULT 0,
      attempts INTEGER DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS expiry ON trials(expires);`);
  const find=db.prepare('SELECT * FROM trials WHERE sid=? AND expires>?');
  const lookup=sid=>find.get(sid,Date.now());
  const cleanup=()=>db.prepare('DELETE FROM trials WHERE expires<=?').run(Date.now());
  cleanup();
  const timer=setInterval(cleanup,60000).unref();
  const jobs=new Map();
  // A callback or redirect is only a wake-up signal. No posted status or signature
  // grants access, since everyone knows the public test key.
  async function refresh(order,force=false) {
    if(!order?.id || order.state==='approved' || terminal.includes(order.state)) return order;
    if(jobs.has(order.id)) return jobs.get(order.id);
    if(!force && Date.now()-order.checked<2400) return order;
    const task=(async()=>{
      let state='unknown';
      try {state=await gateway.status(order)}
      catch(err){console.warn('Status unavailable',safeError(err))}
      db.prepare('UPDATE trials SET state=?, checked=? WHERE id=?').run(state,Date.now(),order.id);
      return lookup(order.sid);
    })().finally(()=>jobs.delete(order.id));
    jobs.set(order.id,task);
    return task;
  }
  const busy=new Set();
  const server=createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Robots-Tag','noindex, nofollow');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'self' https://pay.flitt.com");
    const send=(code,body='')=>{res.writeHead(code,{'Content-Type':'text/html; charset=utf-8'});res.end(body)};
    const go=location=>{res.writeHead(303,{Location:location});res.end()};
    const expired=()=>send(401,ui.problem('სესია დასრულდა','გახსენით სატესტო ანგარიში ამავე ბრაუზერში. დარწმუნდით, რომ ბრაუზერში ფაილების (cookies) შენახვა დაშვებულია.'));
    const invalid=()=>send(400,ui.problem('შეამოწმეთ არჩევანი','აირჩიეთ ერთ-ერთი სტანდარტული ტარიფი და გადახდის პერიოდი.'));
    try {
      const {pathname:path,searchParams:query}=new URL(req.url,origin);
      const post=req.method==='POST';
      if(!post && !['GET','HEAD'].includes(req.method)) return send(405);
      if(path==='/sandbox/return') {
        req.resume();
        return go('/sandbox/result');
      }
      if(post && /^\/sandbox\/notify\/unda-[a-f0-9-]{36}$/.test(path)) {
        req.resume();
        const row=db.prepare('SELECT * FROM trials WHERE id=? AND expires>?').get(path.split('/').at(-1),Date.now());
        if(row && !busy.has(row.sid)) void refresh(row).catch(()=>console.warn('Refresh failed'));
        return send(200,'OK');
      }
      if(post && req.headers.origin!==origin) return send(403);
      const raw=req.headers.cookie?.match(/(?:^|;\s*)__Host-unda-trial=([a-f0-9]{64})(?:;|$)/)?.[1];
      const sid=raw?digest(raw):'';
      let user=lookup(sid);
      const setCookie=(token,seconds)=>res.setHeader('Set-Cookie',
        cookie+'='+token+'; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age='+seconds);
      if(post && path==='/sandbox/end'){
        db.prepare('DELETE FROM trials WHERE sid=?').run(sid);
        setCookie('',0);
        return go('/');
      }
      if(!post && path==='/'){
        if(!user) return send(200,ui.start(quote('solo','month')));
        return go(user.state==='approved'?'/onboarding':'/sandbox/review');
      }
      if(path==='/sandbox/start'){
        if(user?.state==='approved') return go('/onboarding');
        if(user?.id && !terminal.includes(user.state)) return go('/sandbox/result');
        if(busy.has(sid)) return go('/sandbox/review');
        let data=query;
        if(post){
          if(!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return send(415);
          let form='';
          for await(const chunk of req){form+=chunk;if(form.length>256)return send(413)}
          data=new URLSearchParams(form);
        }
        const q=quote(data.get('plan'),data.get('period'));
        if(!q) return invalid();
        if(!post) return send(200,ui.start(q,Boolean(user)));
        if(user){
          if(busy.has(sid) || !db.prepare(`UPDATE trials SET plan=?,period=?,amount=?,id=NULL,pid=NULL,url=NULL,state=NULL,checked=0
            WHERE sid=? AND (id IS NULL OR state IN ('declined','expired','reversed'))`).run(q.plan,q.period,q.amount,sid).changes)
            return go('/sandbox/result');
        } else {
          const token=randomBytes(32).toString('hex');
          db.prepare('INSERT INTO trials(sid,plan,period,amount,expires) VALUES(?,?,?,?,?)')
            .run(digest(token),q.plan,q.period,q.amount,Date.now()+ttl*1000);
          setCookie(token,ttl);
        }
        return go('/sandbox/review');
      }
      if(!['/onboarding','/workspace','/sandbox/pay','/sandbox/result','/sandbox/review'].includes(path)) return send(404);
      if(!user) return expired();
      const q=quote(user.plan,user.period);
      if(!q || q.amount!==user.amount) return invalid();
      if(!post && ['/onboarding','/workspace'].includes(path)){
        if(user.state!=='approved') return go('/sandbox/review');
        return send(200,ui.workspace(q,user.id));
      }
      if(!post && (path==='/sandbox/review'||path==='/sandbox/result')){
        if(busy.has(sid)) return send(200,ui.result(q,'processing'));
        user=await refresh(user);
        if(!user) return expired();
        return send(200,user.id ? ui.result(q,user.state) : ui.review(q));
      }
      if(!post || path!=='/sandbox/pay') return send(405);
      if(busy.has(sid)) return go('/sandbox/result');
      busy.add(sid);
      try {
        user=await refresh(user,true);
        if(!user) return expired();
        if(user.id && !terminal.includes(user.state)){
          if(user.state==='created' && user.url) return go(checkedUrl(user.url));
          return go('/sandbox/result');
        }
        if(user.attempts>=5) return send(429,ui.problem('ცდების ლიმიტი ამოიწურა','სატესტო ანგარიშზე დაშვებულია ხუთი გადახდის მცდელობა.'));
        const id='unda-'+randomUUID();
        db.prepare(`UPDATE trials SET id=?,pid=NULL,url=NULL,state='opening',checked=0,attempts=attempts+1 WHERE sid=?`).run(id,sid);
        try {
          const {url,pid}=await gateway.checkout(id,q);
          const target=checkedUrl(url);
          if(!db.prepare("UPDATE trials SET pid=?,url=?,state='created' WHERE id=?").run(pid,target,id).changes) return expired();
          return go(target);
        } catch(err) {
          console.warn('Checkout unavailable',safeError(err));
          // No checkout URL was given to the customer. No card entry was possible.
          db.prepare('UPDATE trials SET id=NULL,state=NULL WHERE id=?').run(id);
          return send(502,ui.review(q,'Flitt-თან დაკავშირება ვერ მოხერხდა. სცადეთ მოგვიანებით.'));
        }
      } finally {busy.delete(sid)}
    } catch {console.warn('Request failed');if(!res.headersSent)send(500,ui.problem('დროებითი შეფერხება','გთხოვთ, სცადოთ მოგვიანებით.'))}
  });
  server.on('close',()=>{clearInterval(timer);db.close()});
  return server;
}
function safeError(err){
  return /^(gateway (HTTP|error) [0-9]+|status signature|order mismatch|checkout signature|invalid checkout URL)$/.test(err.message)?err.message:'network or protocol';
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  sandbox('/var/lib/unda-sandbox/trials.sqlite').listen(3018,'127.0.0.1');
}

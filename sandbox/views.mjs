const pricing='https://unda.pro/social/#pricing';
const steps=['ანგარიში','გადახდა','სამუშაო სივრცე'];
function layout(step,title,contents,session=false) {
  return `<!doctype html><html lang="ka"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow"><title>${title} · UNDA Social</title>
  <link rel="icon" href="/assets/wave.svg"><link rel="stylesheet" href="/assets/trial.css">
  <script src="/assets/trial.js" defer></script></head>
  <body><header><a class="logo" href="https://unda.pro/"><svg viewBox="0 0 54 42" width="42" height="34" aria-hidden="true" fill="none"><path d="M2 15C8 15 13 3 21 3s10 10 17 10S49 4 53 4M2 26c6 0 11-12 19-12s10 10 17 10 11-9 15-9M2 37c6 0 11-12 19-12s10 10 17 10 11-9 15-9" stroke="currentColor" stroke-width="4.2"/></svg>UNDA</a>
  <span class="tag">სატესტო რეჟიმი</span>
  ${session ? '<form method="post" action="/sandbox/end"><button class="text">გასვლა</button></form>' : '<a class="text" href="https://unda.pro/social/">უკან</a>'}</header>
  <main><ol aria-label="ეტაპები">${steps.map((s,i)=>`<li ${i===step?'aria-current="step"':''} class="${i<step?'done':''}"><span>${i<step?'✓':i+1}</span>${s}</li>`).join('')}</ol>
  <article><div class="content">${contents}</div></article></main>
  <footer>UNDA Social <b>·</b> <a href="${pricing}">ტარიფები</a><b>·</b><a href="mailto:hello@unda.pro">დახმარება</a></footer></body></html>`;
}
function plan(q,change=false) {
  return `<div class="plan"><div><strong>${q.name}</strong><small>${q.brands}</small></div>
  <div><strong>${String(q.price).replace(/\B(?=(\d{3})+(?!\d))/g,' ')} ₾</strong><small>${q.period==='month'?'თვეში':'წელიწადში'}</small></div></div>
  ${change?`<a class="text" href="${pricing}">ტარიფის შეცვლა</a>`:''}`;
}
function card() {
  return `<div class="sample"><div class="row"><strong>სატესტო Visa</strong><button type="button" class="text" id="copy">კოპირება</button></div>
  <div id="pan" tabindex="0">4444 5555 1111 6666</div><div class="row"><span>ვადა <b>12/30</b></span><span>CVV <b>123</b></span></div></div>
  <p class="help">Flitt-ის გვერდზე გამოიყენეთ მხოლოდ ეს სატესტო ბარათი. თანხა არ ჩამოგეჭრებათ.</p>`;
}
export function start(q,existing=false) {
  return layout(0,'სატესტო ანგარიში',`<p class="eyebrow">UNDA Social</p>
    <h1>სატესტო ანგარიში</h1>
    <p>გაიარეთ გადახდის პროცესი და ნახეთ, როგორ იწყება ბრენდის გაცნობა.</p>
    ${plan(q,true)}
    <form method="post" action="/sandbox/start">
      <input type="hidden" name="plan" value="${q.plan}"><input type="hidden" name="period" value="${q.period}">
      <button class="primary">${existing?'არჩევანის დადასტურება':'სატესტო ანგარიშის შექმნა'} <span>→</span></button>
    </form>
    <p class="help">ანგარიში მხოლოდ ამ ბრაუზერში, 2 საათით იმოქმედებს. ელფოსტა და პაროლი არ დაგჭირდებათ.</p>`,existing);
}
export function review(q,msg='') {
  return layout(1,'ბარათით გადახდა',`<h1>ბარათით გადახდა</h1>
    ${msg?`<p role="alert">${msg}</p>`:''}${plan(q,true)}${card()}
    <form method="post" action="/sandbox/pay">
    <button class="primary">Flitt-ზე გადასვლა <span>↗</span></button></form>`,true);
}
export function result(q,state) {
  if(state==='approved') return layout(2,'გადახდა დადასტურდა',`
    <span class="success" aria-hidden="true">✓</span>
    <h1>გადახდა დადასტურდა</h1><p>სატესტო გადახდა წარმატებულია. თანხა არ ჩამოგეჭრათ და ავტომატური გადახდა არ ჩართულა.</p>
    ${plan(q)}<a class="primary" href="/onboarding">სამუშაო სივრცეში შესვლა <span>→</span></a>`,true);
  const msg = {declined:'სატესტო გადახდა უარყოფილია. შეგიძლიათ ხელახლა სცადოთ.',
    expired:'შეკვეთას ვადა გაუვიდა. შეგიძლიათ ხელახლა სცადოთ.',reversed:'გადახდა გაუქმდა. შეგიძლიათ ხელახლა სცადოთ.'}[state];
  if (msg) return review(q,msg);
  const resume = state==='created';
  return layout(1,'გადახდის სტატუსი',`
    <h1>${resume?'გადახდა არ დასრულებულა':'ველოდებით დასტურს'}</h1>
    <p>${resume?'შეგიძლიათ გააგრძელოთ იგივე შეკვეთა.':'პასუხს Flitt-თან ვამოწმებთ. ახალი შეკვეთა არ შეიქმნება.'}</p>
    ${plan(q)}${resume?card():''}
    ${resume?'<form method="post" action="/sandbox/pay"><button class="primary">გადახდის გაგრძელება ↗</button></form>':''}
    <a class="${resume?'text refresh':'primary'}" id="status" href="/sandbox/result" ${resume?'':'data-poll'}>სტატუსის შემოწმება</a>`,true);
}
export function workspace(q,ref) {
  return layout(2,'ბრენდის გაცნობა',`
    <p class="eyebrow">UNDA Social · ${q.name} · ${q.period==='year'?'წლიური':'თვიური'}</p>
    <h1>ბრენდის გაცნობა</h1>
    <p>რა უნდა ვიცოდეთ თქვენს ბრენდზე? ჩაწერეთ საიტის მისამართი ან მოკლედ აღწერეთ თქვენი საქმიანობა.</p>
    <form id="draft" data-ref="${ref}">
      <label for="website">ბრენდის ვებსაიტი</label>
      <input id="website" type="url" maxlength="250" placeholder="https://example.com" autocomplete="off">
      <label for="notes">ბრენდის აღწერა</label>
      <textarea id="notes" rows="4" maxlength="1400" placeholder="მაგალითად, „თიხა“ კერამიკის პატარა სახელოსნოა. ხელით ვამზადებთ ყოველდღიური მოხმარების ჭურჭელს."></textarea>
      <button type="button" class="text" id="example">„თიხის“ მაგალითის ჩასმა</button>
      <button type="button" class="primary" id="save">მონახაზის შენახვა</button>
      <p role="status" id="saved"></p>
    </form>
    <p class="help">მონახაზი მხოლოდ ამ ჩანართში ინახება. გასვლისას წაიშლება. ბრენდის კვლევა და პოსტების გამოქვეყნება გამორთულია.</p>`,true);
}
export function problem(title,body) {
  return layout(0,title,`<h1>${title}</h1><p>${body}</p><a class="primary" href="/">საწყის გვერდზე დაბრუნება</a>`);
}

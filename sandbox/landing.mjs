import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
const root = process.argv[2];
function update(name, edits) {
  const file = join(root,name);
  let text = readFileSync(file,'utf8');
  for (const [before,after] of edits) {
    if (text.split(before).length !== 2) throw Error('Unexpected source in ' + name);
    text = text.replace(before,after);
  }
  writeFileSync(file,text);
}
const common = [
  ['/assets/main.js"', '/assets/main.js?v=flitt1"'],
  ['/assets/main.css"', '/assets/main.css?v=flitt1"'],
  ['<div class="controls"><a class="btn navbtn" href="mailto:hello@unda.pro" data-contact >დაგვიკავშირდით</a>',
   '<div class="controls"><a class="btn navbtn" href="https://app.unda.pro/">აპში შესვლა ↗</a>']
];
update('index.html', common);
update('social/index.html', [...common, [
  '<a class="btn darkbtn" href="mailto:hello@unda.pro" data-contact id="ask-plan">',
  `<div id="trial" hidden>
     <a class="btn darkbtn" id="checkout" href="https://app.unda.pro/">სატესტო გადახდა <span aria-hidden="true">↗</span></a>
     <p>მხოლოდ სატესტო ბარათით. თანხა არ ჩამოგეჭრებათ.</p>
   </div>
   <a class="btn darkbtn" href="mailto:hello@unda.pro" data-contact id="ask-plan">`
]]);
update('assets/main.js', [[
  "q('#billing').hidden=custom;",
  `q('#billing').hidden=custom;
    q('#trial').hidden=custom;
    if(custom) q('#checkout').removeAttribute('href');
    else q('#checkout').href='https://app.unda.pro/sandbox/start?plan='+key+'&period='+(yearly?'year':'month');`
]]);
update('assets/main.css', [['.quote .btn{margin-top:1.65rem}',`.quote .btn{margin-top:1.65rem}
#trial p{font-size:.85rem;margin-top:.85rem;line-height:1.6}
#trial:not([hidden])+#ask-plan{min-height:42px;color:var(--ink);background:none;transform:none;padding:0;font-size:.91rem;margin-top:.45rem;text-decoration:underline;text-underline-offset:4px;font-weight:500}`]]);

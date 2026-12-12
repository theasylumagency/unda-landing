'use strict';
const el=id=>document.getElementById(id);
addEventListener('pageshow',event=>{if(event.persisted) location.reload()});
el('copy')?.addEventListener('click',async e=>{
  const btn=e.currentTarget;
  try {
    await navigator.clipboard.writeText(el('pan').textContent.replaceAll(' ',''));
    btn.textContent='დაკოპირდა';
  } catch {
    getSelection().selectAllChildren(el('pan'));
    btn.textContent='მონიშნულია';
  }
});
const key='unda-sandbox-draft-';
const form=el('draft');
if(form) {
  const ref=key+form.dataset.ref;
  const website=el('website'),notes=el('notes');
  try {
    const data=JSON.parse(sessionStorage.getItem(ref));
    if(data){website.value=data.website;notes.value=data.notes}
  } catch {}
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',()=>el('saved').textContent='');
  el('example').onclick=()=>{
    notes.value='„თიხა“ კერამიკის პატარა სახელოსნოა. ხელით ვამზადებთ ყოველდღიური მოხმარების ჭურჭელს. გვინდა ადამიანებს ვაჩვენოთ, როგორ იქმნება თითოეული ნივთი.';
    el('saved').textContent=''; notes.focus();
  };
  el('save').onclick=()=>{
    if(!form.reportValidity()) return;
    if(!website.value.trim() && !notes.value.trim()) {
      el('saved').textContent='მიუთითეთ ვებსაიტი ან აღწერეთ ბრენდი.';return;
    }
    try {
      sessionStorage.setItem(ref, JSON.stringify({website:website.value,notes:notes.value}));
      el('saved').textContent='მონახაზი შენახულია ამ ჩანართში.';
    } catch {el('saved').textContent='ბრაუზერში შენახვა ვერ მოხერხდა.'}
  };
}
document.querySelector('form[action="/sandbox/end"]')?.addEventListener('submit',()=>{
  try {for(const k of Object.keys(sessionStorage)) if(k.startsWith(key)) sessionStorage.removeItem(k)} catch {}
});
const poll=document.querySelector('[data-poll]');
if(poll) {
  const n=parseInt(location.hash.slice(1),10)||0;
  if(n>=0 && n<6) setTimeout(()=>location.replace('/sandbox/result?check='+(n+1)+'#'+(n+1)),4500);
}

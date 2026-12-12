/* Browser-local management matching the existing portfolio editor. */
(() => {
'use strict';
const key='rijki_presentations';
const defaults=[{id:'holink',title:'HoLink — Arah Kreatif 90 Hari',url:'/slide/holink/'}];
const $=id=>document.getElementById(id);
function validURL(value){try{const u=new URL(value,location.origin);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password;}catch{return false;}}
function read(){try{const raw=localStorage.getItem(key);if(raw===null)return defaults;const rows=JSON.parse(raw);if(!Array.isArray(rows))return defaults;return rows.filter(x=>x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.url==='string'&&validURL(x.url));}catch{return defaults;}}
function authenticated(){try{return sessionStorage.getItem('auth')==='1';}catch{return false;}}
function element(tag,text,classes){const e=document.createElement(tag);if(text)e.textContent=text;if(classes)e.className=classes;return e;}
const activeKey='rijki_active_presentation';
function activeID(){try{return localStorage.getItem(activeKey)||'holink';}catch{return 'holink';}}
function loginPanel(){document.dispatchEvent(new KeyboardEvent('keydown',{key:'A',ctrlKey:true,shiftKey:true,bubbles:true}));}
function openActive(){
 if(!authenticated()){loginPanel();return;}
 const item=read().find(x=>x.id===activeID());
 if(!item){status.textContent='Pilih Presentasi Aktif terlebih dahulu.';loginPanel();section.scrollIntoView({block:'nearest'});return;}
 window.open(new URL(item.url,location.origin).href,'_blank','noopener,noreferrer');
}
document.addEventListener('keydown',e=>{
 if(!e.ctrlKey||!e.altKey||e.shiftKey||e.metaKey||e.repeat||e.key.toLowerCase()!=='p')return;
 if(e.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))return;
 e.preventDefault();openActive();
});
const section=element('section',null,'space-y-3 border-t gold-border pt-6');section.id='presentation-manager';
section.append(element('h3','Kelola Presentasi','text-lg font-bold'));
section.append(element('p','Pilih Presentasi Aktif, lalu tekan Ctrl + Alt + P setelah login untuk membukanya di tab baru. Jika shortcut dipakai browser, gunakan tombol Buka Presentasi Aktif di bawah. Pengaturan hanya tersimpan di browser ini. URL deck tetap publik; ini bukan proteksi password.','text-xs text-gray-400'));
const openButton=element('button','Buka Presentasi Aktif','px-4 py-2 border gold-border rounded text-gold');openButton.type='button';openButton.onclick=openActive;section.append(openButton);
const form=element('form',null,'space-y-3');
function field(id,label,placeholder){const wrap=element('label',null,'block text-xs text-gray-300');wrap.append(element('span',label));const input=element('input');input.id=id;input.required=true;input.maxLength=id==='presentation-title'?160:2048;input.placeholder=placeholder;input.className='w-full bg-charcoal border gold-border rounded px-3 py-2 text-white mt-1';wrap.append(input);form.append(wrap);return input;}
const title=field('presentation-title','Judul presentasi','Contoh: Presentasi HoLink');
const url=field('presentation-url','Link presentasi','/slide/holink/ atau https://...');
const actions=element('div',null,'flex flex-wrap gap-3');const submit=element('button','Simpan Presentasi','px-4 py-2 rounded text-black gold-gradient-bg');submit.type='submit';actions.append(submit);
const cancel=element('button','Batal Edit','px-4 py-2 rounded border gold-border text-gold');cancel.type='button';actions.append(cancel);form.append(actions);
const status=element('p',null,'text-xs text-gold');status.setAttribute('role','status');form.append(status);section.append(form);
const list=element('div',null,'space-y-2 max-h-64 overflow-y-auto');section.append(list);$('admin-dashboard').append(section);
let editing=null;
function reset(){editing=null;form.reset();submit.textContent='Simpan Presentasi';}
cancel.onclick=()=>{reset();status.textContent='';};
function save(rows){if(!authenticated()){status.textContent='Masuk melalui panel admin terlebih dahulu.';return false;}try{localStorage.setItem(key,JSON.stringify(rows));render();return true;}catch{status.textContent='Penyimpanan browser tidak tersedia. Perubahan belum tersimpan.';return false;}}
form.onsubmit=e=>{e.preventDefault();if(!authenticated())return;const name=title.value.trim(),href=url.value.trim();if(!name||!validURL(href)){status.textContent='Isi judul dan gunakan link HTTP/HTTPS atau path website yang valid.';return;}const rows=read();if(editing){const item=rows.find(x=>x.id===editing);if(!item){status.textContent='Presentasi tidak ditemukan. Batalkan edit dan coba lagi.';return;}item.title=name;item.url=href;}else rows.push({id:crypto.randomUUID(),title:name,url:href});if(save(rows)){reset();status.textContent='Presentasi tersimpan di browser ini.';}};
function render(){
 const rows=read();list.replaceChildren();
 if(!rows.length)list.append(element('p','Belum ada presentasi tersedia.','text-gray-400'));
 rows.forEach(item=>{
 const row=element('div',null,'p-3 bg-black rounded border gold-border text-xs');row.append(element('strong',item.title,'block text-white'));row.append(element('p',item.url,'text-gray-400 break-all my-2'));
 const controls=element('div',null,'flex gap-4');const edit=element('button','Edit','text-gold');edit.type='button';edit.onclick=()=>{if(!authenticated())return;editing=item.id;title.value=item.title;url.value=item.url;submit.textContent='Simpan Perubahan';status.textContent='';title.focus();};
 const remove=element('button','Hapus','text-red-400');remove.type='button';remove.onclick=()=>{if(!authenticated()||!confirm('Hapus presentasi “'+item.title+'” dari daftar browser ini?'))return;if(save(read().filter(x=>x.id!==item.id))){if(editing===item.id)reset();status.textContent='Presentasi dihapus dari daftar browser ini. File deck tidak dihapus.';}};
 const select=element('button',item.id===activeID()?'Presentasi Aktif':'Jadikan Aktif','text-gold');select.type='button';select.setAttribute('aria-pressed',String(item.id===activeID()));select.onclick=()=>{if(!authenticated())return;try{localStorage.setItem(activeKey,item.id);render();status.textContent='Presentasi aktif diperbarui di browser ini.';}catch{status.textContent='Pilihan aktif tidak tersimpan: penyimpanan browser diblokir.';}};
 controls.classList.add('flex-wrap');controls.append(select,edit,remove);row.append(controls);list.append(row);
 });
}
window.addEventListener('storage',e=>{if(e.key===key||e.key===activeKey||e.key===null)render();});
$('admin-logout').addEventListener('click',()=>{reset();status.textContent='';});
render();
})();

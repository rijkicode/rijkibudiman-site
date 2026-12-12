/* Reusable, dependency-free presentation engine. Content supplied by window.presentation. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = n => String(n+1).padStart(2,'0');
let language = document.documentElement.lang === 'en' ? 'en' : 'id';
let active = 0;
const data = () => window.presentation[language];
const title = s => `<h1>${esc(s.title).replace(/\n/g,'<br>')}</h1>`;
const concept = () => `<span class="concept">${esc(data().ui.concept)}</span>`;
const cards = (items, render) => items.map((x,i)=>`<div class="card" style="--i:${i+1}">${render(x,i)}</div>`).join('');
function content(s) {
 switch(s.type) {
 case 'cover': return `<div class="cover-copy"><p class="eyebrow">${esc(s.eyebrow)}</p>${title(s)}<h2 class="subtitle">${esc(s.subtitle)}</h2><p class="lead">${esc(s.text)}</p><div class="signature"><strong>${esc(s.credit)}</strong><span>${esc(s.role)}</span></div></div><div class="connection-art" aria-hidden="true"><div class="orbit o1"></div><div class="orbit o2"></div><div class="orbit o3"></div><span class="connection-mark">↗</span><i></i><b></b></div>`;
 case 'network': return `<div>${title(s)}<p class="lead">${esc(s.text)}</p><p class="eyebrow tag-line">${esc(s.tags)}</p></div><div class="network">${concept()}<svg viewBox="0 0 500 400" aria-hidden="true"><path d="M250 200L100 75M250 200L400 75M250 200L65 260M250 200L435 260M250 200L250 350"/></svg><div class="hub">HoLink</div>${s.nodes.map((x,i)=>`<span class="node n${i}">${esc(x)}</span>`).join('')}</div>`;
 case 'audience': return `${title(s)}<div class="grid three">${cards(s.items,(x,i)=>`<span class="index">${num(i)}</span><h2>${esc(x[0])}</h2><span class="eyebrow">${esc(s.label)}</span><p>${esc(x[1])}</p>`)}</div>`;
 case 'principles': return `<div>${title(s)}<ol class="principles">${s.items.map((x,i)=>`<li><span>${num(i)}</span>${esc(x)}</li>`).join('')}</ol></div><div class="flow">${s.flow.map((x,i)=>`<div style="--i:${i+1}"><span>${num(i)}</span><h2>${esc(x)}</h2>${i<2?'<b aria-hidden="true">↓</b>':''}</div>`).join('')}</div>`;
 case 'pillars': return `${title(s)}<div class="grid five">${cards(s.items,(x,i)=>`<span class="index">${num(i)}</span><div class="pillar-symbol" aria-hidden="true">${['◉','✳','▣','⌘','↗'][i]}</div><h2>${esc(x[0])}</h2><p>${esc(x[1])}</p>`)}</div>`;
 case 'beforeafter': return `<div class="section-heading">${title(s)}<p class="lead">${esc(s.text)}</p></div><div class="comparison">${concept()}<div><h2 class="eyebrow">${esc(s.before)}</h2><div class="scattered" aria-hidden="true">${[1,2,3,4].map(i=>`<span class="loose l${i}">↗ <i></i><i></i></span>`).join('')}</div></div><span class="merge-arrow" aria-hidden="true">→</span><div><h2 class="eyebrow">${esc(s.after)}</h2><div class="concept-page" aria-hidden="true"><div class="avatar">H</div><strong>HoLink</strong><div class="mock-line"></div>${[1,2,3].map(()=>'<div class="mock-link"><i></i><span>↗</span></div>').join('')}</div></div></div>`;
 case 'roadmap': return `${title(s)}<div class="grid three timeline">${cards(s.items,(x,i)=>`<span class="eyebrow">${esc(s.phase)} ${num(i)}</span><p class="days">${esc(s.days)} ${esc(x[0])}</p><h2>${esc(x[1])}</h2><p>${esc(x[2])}</p><div class="outcome"><span class="eyebrow">${esc(s.outcome)}</span><p>${esc(x[3])}</p></div>`)}</div>`;
 case 'metrics': return `<div>${title(s)}<p class="eyebrow accent">${esc(s.flow)}</p><p class="statement">${esc(s.statement)}</p><p class="note">${esc(s.note)}</p></div><ol class="metrics">${s.items.map((x,i)=>`<li><span class="index">${num(i)}</span><div><h2>${esc(x[0])}</h2><p>${esc(x[1])}</p></div></li>`).join('')}</ol>`;
 case 'closing': return `<div><p class="eyebrow">${esc(s.eyebrow)}</p>${title(s)}<blockquote>${esc(s.quote)}</blockquote><div class="signature"><strong>${esc(s.credit)}</strong><span>${esc(s.role)}</span></div></div><div class="closing-needs"><h2 class="eyebrow">${esc(s.label)}</h2><ul>${s.items.map(x=>`<li><span aria-hidden="true">↗</span>${esc(x)}</li>`).join('')}</ul></div>`;
 }
}
function render() {
 const {ui,slides} = data();
 document.documentElement.lang = language;
 $('stage').setAttribute('aria-label',ui.stage);
 $('stage').innerHTML = slides.map((s,i)=>`<section class="slide ${s.type}" id="slide-${i+1}" aria-label="${num(i)} / ${slides.length}" ${i===active?'':'hidden inert'}><div class="slide-label eyebrow">${esc(ui.label)}<span>${num(i)} / ${slides.length}</span></div><div class="slide-body">${content(s)}</div></section>`).join('');
 for(const [id,key] of [['previous','previous'],['next','next'],['overview','overview'],['fullscreen','fullscreen'],['close-menu','close'],['language','language']]) $(id).setAttribute('aria-label',ui[key]);
 $('overview').textContent=ui.overview;
 $('language').innerHTML=`<span ${language==='id'?'class="selected"':''}>ID</span> / <span ${language==='en'?'class="selected"':''}>EN</span>`;
 $('confidential').textContent=ui.confidential;
 $('disclaimer').textContent=ui.disclaimer;
 $('menu-title').textContent=ui.overview;
 $('menu').setAttribute('aria-labelledby','menu-title');
 document.querySelector('.navigation').setAttribute('aria-label',ui.stage);
 document.querySelector('.progress').setAttribute('aria-label',ui.progress);
 $('menu-items').innerHTML=slides.map((s,i)=>`<button type="button" data-slide="${i}" ${i===active?'aria-current="step"':''}><span>${num(i)}</span>${esc(s.type==='cover'?s.title+' — '+s.subtitle:s.title.replace(/\n/g,' '))}</button>`).join('');
 update();
}
function update() {
 const slides=[...document.querySelectorAll('.slide')];
 slides.forEach((s,i)=>{s.hidden=i!==active;s.inert=i!==active;});
 $('previous').disabled=active===0;
 $('next').disabled=active===slides.length-1;
 $('counter').textContent=`${num(active)} / ${String(slides.length).padStart(2,'0')}`;
 $('progress').style.width=`${(active+1)/slides.length*100}%`;
 document.querySelector('.progress').setAttribute('aria-valuenow',active+1);
 document.querySelectorAll('[data-slide]').forEach(b=>{if(Number(b.dataset.slide)===active)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 $('announcement').textContent=data().slides[active].title.replace(/\n/g,' ');
}
function fromHash() {const m=location.hash.match(/^#slide-([1-9])$/);active=m?Number(m[1])-1:0;update();}
function go(n) {
 n=Math.max(0,Math.min(data().slides.length-1,n));
 if(n===active)return;
 active=n;history.pushState(null,'',`#slide-${n+1}`);update();
 document.querySelector('.slide:not([hidden])').scrollTop=0;
}
async function fullscreen() {
 try {
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
 else throw new Error('unsupported');
 }catch{ $('announcement').textContent=data().ui.fallback;alert(data().ui.fallback); }
}
$('previous').onclick=()=>go(active-1);
$('next').onclick=()=>go(active+1);
$('language').onclick=()=>{language=language==='id'?'en':'id';try{localStorage.setItem('presentation-language',language);}catch{}render();};
$('fullscreen').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>$('fullscreen').setAttribute('aria-label',data().ui[document.fullscreenElement?'exitFullscreen':'fullscreen']));
$('overview').onclick=()=>{$('menu').showModal();$('menu').querySelector('[aria-current]')?.focus();};
$('close-menu').onclick=()=>$('menu').close();
$('menu-items').onclick=e=>{const b=e.target.closest('[data-slide]');if(b){go(Number(b.dataset.slide));$('menu').close();}};
$('menu').addEventListener('click',e=>{if(e.target===$('menu')){const r=$('menu').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('menu').close();}});
document.addEventListener('keydown',e=>{
 if(e.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])')||e.ctrlKey||e.metaKey||e.altKey)return;
 if($('menu').open)return;
 if(e.key==='Escape'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});return;}
 if(e.target.closest('button,a')&&[' ','Enter'].includes(e.key))return;
 const actions={ArrowRight:()=>go(active+1),PageDown:()=>go(active+1),' ':()=>go(active+1),ArrowLeft:()=>go(active-1),PageUp:()=>go(active-1),Home:()=>go(0),End:()=>go(data().slides.length-1),f:fullscreen,F:fullscreen};
 if(actions[e.key]){e.preventDefault();actions[e.key]();}
});
let touch;
$('stage').addEventListener('touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
$('stage').addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.8)go(active+(dx<0?1:-1));touch=null;},{passive:true});
window.addEventListener('hashchange',fromHash);
window.addEventListener('popstate',fromHash);
const initial=location.hash.match(/^#slide-([1-9])$/);active=initial?Number(initial[1])-1:0;
if(!initial)history.replaceState(null,'','#slide-1');
render();
})();

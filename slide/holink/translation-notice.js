(() => {
 let saved=false;
 try{saved=['id','en'].includes(localStorage.getItem('presentation-language'));}catch{}
 const preferred=(navigator.languages&&navigator.languages[0])||navigator.language||'id';
 if(saved||/^id(?:-|$)/i.test(preferred))return;
 const chinese=/^(zh|cmn)(?:-|$)/i.test(preferred);
 const copy=chinese?{
 title:'需要翻译吗？',text:'此演示文稿默认使用印尼语。您可以切换为英语，或使用浏览器的翻译功能翻译为中文。网站无法自动开启 Google 翻译提示。',english:'切换为英语',keep:'继续使用印尼语',help:'如何翻译',instructions:'打开浏览器菜单，选择“翻译”，再选择中文。是否可用取决于浏览器；如果没有此功能，请使用支持翻译的浏览器，例如 Chrome。'
 }:{title:'Would you like a translation?',text:'This presentation starts in Indonesian. Switch all slides to English, or use your browser Translate feature for another language. This website cannot automatically open Google Translate prompts.',english:'Switch to English',keep:'Continue in Indonesian',help:'How to translate',instructions:'Open your browser menu, choose Translate, then select your language. Availability depends on your browser. If the option is missing, try a browser with translation support, such as Chrome.'};
 const notice=document.createElement('dialog');
 notice.id='translation-notice';notice.lang=chinese?'zh-Hans':'en';notice.setAttribute('aria-labelledby','translation-title');
 const heading=document.createElement('h2');heading.id='translation-title';heading.textContent=copy.title;notice.append(heading);
 const text=document.createElement('p');text.textContent=copy.text;text.style.cssText='margin:20px 0;line-height:1.6';notice.append(text);
 const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:12px';notice.append(actions);
 const english=document.createElement('button');english.type='button';english.textContent=copy.english;english.id='translation-english';actions.append(english);
 const keep=document.createElement('button');keep.type='button';keep.textContent=copy.keep;keep.id='translation-keep';actions.append(keep);
 const details=document.createElement('details');details.style.marginTop='24px';const summary=document.createElement('summary');summary.textContent=copy.help;details.append(summary);const instructions=document.createElement('p');instructions.textContent=copy.instructions;instructions.style.marginTop='12px';details.append(instructions);notice.append(details);
 const dismiss=()=>notice.remove();
 english.onclick=()=>{dismiss();document.getElementById('language').click();};
 keep.onclick=()=>{try{localStorage.setItem('presentation-language','id');}catch{}dismiss();};
 notice.addEventListener('cancel',dismiss);
 notice.addEventListener('keydown',event=>event.stopPropagation());
 document.body.append(notice);notice.showModal();
})();

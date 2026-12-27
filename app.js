"use strict";
const view=document.querySelector("#view");
const cats=[
{key:'brand',pill:'Brand designer',title:'Brand design',frames:3,labels:['Magic Play Ground','esbuild','DAE BIK!']},
{key:'editorial',pill:'Editorial designer',title:'Editorial design',frames:1,labels:['Illustrated editorial layout']},
{key:'social',pill:'Social media designer',title:'Social media design',frames:2,labels:['Restaurant social media campaign','Beauty brand social media campaign'],purple:true},
{key:'packaging',pill:'Packaging designer',title:'Packaging and label design',frames:2,labels:['NIRGOS Yuca packaging','Ember beauty packaging'],purple:true},
{key:'ui',pill:'UI designer',title:'UI design',frames:2,labels:['Floral storefront UI','Ember mobile interface']}
];
let carouselIndex=0;
const dialog=document.querySelector('#work-dialog');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pills=()=>'<div class="category-pills">'+cats.map(c=>`<a class="pill ${c.key} ${c.purple?'purple':''} ${['brand','social'].includes(c.key)?'left-star':''}" href="#${c.key}">${c.pill}<img alt="" src="assets/star.png"></a>`).join('')+'</div>';
const home=()=>`<section class="home" aria-label="Isabel Design Studio portfolio"><img class="home-logo" src="assets/graphic-1.png" alt="Isabel design studio">${pills()}<div class="hint"><i aria-hidden="true">i</i><span>CLICK ON EACH CATEGORY TO SEE MY WORK</span></div></section>`;
const about=()=>`<section class="about" aria-labelledby="about-title"><img class="portrait" src="assets/portrait.png" alt="Isabel, creative director"><img class="keychain" alt="" src="assets/graphic-3.png"><h1 id="about-title">about me</h1><div class="about-copy"><p>Creative Director &amp; Social Media Strategist with 7+ years of experience leading brand identity, short-form video production, and visual content strategy.</p><p>Specialized in graphic, editorial, and UI design, with a proven track record in structuring content matrices, crafting high-converting briefs/copy, and producing high-impact visual assets across multi channel social platforms.</p></div>${pills()}</section>`;
const logofolio=()=>`<section class="logofolio"><h2>LOGOFOLIO</h2><div class="logo-grid">${['GeoSkin beauty','esbuild','Ragged Shore','Flavor Ella','Magic Playground','DAE BIK!','María Antúnez'].map((label,i)=>`<img src="assets/graphic-${i+4}.png" alt="${label}">`).join('')}</div></section>`;
const category=c=>`<section class="category ${c.key==='brand'?'brand-page':''}"><div class="category-title"><img src="assets/graphic-1.png" alt="Isabel design studio"><h1>${c.title}</h1></div><section class="carousel" aria-label="${c.title} portfolio carousel" aria-roledescription="carousel"><button class="arrow prev" aria-label="Previous work"></button><div class="carousel-viewport"><div class="cards" aria-live="polite"></div></div><button class="arrow next" aria-label="Next work"></button><span class="sr-only" id="carousel-status"></span></section>${c.key==='brand'?logofolio():''}</section>`;
const contact=()=>`<section class="contact"><h1>let’s start your</h1><div class="form-wrap"><div class="pill new-project">new project!<img alt="" src="assets/star.png"></div><form id="contact-form" action="https://formsubmit.co/yisabelandrade@gmail.com" method="POST"><input type="hidden" name="_next" value="https://isabeldesignstudio.github.io/#contact"><input type="hidden" name="_subject" value="New portfolio inquiry | Isabel Design Studio"><input type="text" name="_honey" class="form-trap" tabindex="-1" autocomplete="off" aria-hidden="true"><label>Name<input name="name" required placeholder="Value" autocomplete="given-name"></label><label>Surname<input name="surname" required placeholder="Value" autocomplete="family-name"></label><label>Email<input name="email" type="email" required placeholder="Value" autocomplete="email"></label><label>Message<textarea name="message" required placeholder="Value"></textarea></label><button type="submit">Submit</button><button type="button" class="standard-submit" hidden>Open standard submission</button></form><p class="form-note">Your message is sent through FormSubmit. You can also email <a href="mailto:yisabelandrade@gmail.com">yisabelandrade@gmail.com</a>.</p><p class="form-status" role="status"></p></div></section>`;
function renderCards(c){
 const mobile=matchMedia('(max-width:540px)').matches,step=mobile?1:3,total=6;carouselIndex=((carouselIndex%total)+total)%total;
 let start=mobile?carouselIndex:Math.floor(carouselIndex/3)*3;
 const list=Array.from({length:step},(_,i)=>start+i);
 const cards=view.querySelector('.cards'); cards.innerHTML=list.map((i,j)=>i<c.frames?`<button class="card ${j===0?'active-mobile':''}" data-index="${i}" aria-label="View ${esc(c.labels[i])}"><img src="assets/${c.key}-${i+1}.png" alt="${esc(c.labels[i])}"></button>`:`<div class="card placeholder ${j===0?'active-mobile':''}" aria-label="Project artwork not yet provided"><img alt="Artwork not yet provided" src="assets/placeholder.png"></div>`).join('');
 view.querySelector('#carousel-status').textContent=`Showing ${start+1}–${start+step} of ${total} portfolio slots.`;
 cards.querySelectorAll('button[data-index]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.index);openProject(c,i);});
}
function openProject(c,i){
 const title=esc(c.labels[i]),cat=esc(c.title),isMagic=c.key==='brand'&&i===0;
 const projectInfo=`<aside class="project-info"><span class="project-tag">${cat}</span><h2 id="project-title">${title}</h2>${isMagic?'<div class="project-overview"><h3>ABOUT THE PROJECT</h3><p>A playful visual identity built around expressive lettering, illustrated characters, and a flexible graphic system.</p></div>':''}</aside>`;
 const media=isMagic?`<div class="project-gallery" aria-label="Magic Play Ground gallery">
  <div class="wide-media"><figure class="gallery-hero"><img src="assets/projects/magic-play-ground/hero.webp" alt="Magic Play Ground branded merchandise"><figcaption>01 / Hero image</figcaption></figure><figure class="gallery-process"><img src="assets/projects/magic-play-ground/process.webp" alt="Expressive lettering and brand pattern"><figcaption>03 / Process</figcaption></figure></div>
  <div class="narrow-media"><figure class="gallery-detail"><img src="assets/projects/magic-play-ground/process.webp" alt="Illustrated lettering and sticker details"><figcaption>02 / Detail</figcaption></figure><figure class="gallery-result"><img src="assets/projects/magic-play-ground/final.webp" alt="Final Magic Play Ground packaging"><figcaption>04 / Final result</figcaption></figure></div></div>`:
  `<div class="project-gallery single-media"><figure><img src="assets/${c.key}-${i+1}.png" alt="${title}"></figure></div>`;
 dialog.classList.toggle('full-gallery',isMagic);
 document.querySelector('#project-content').innerHTML=media+projectInfo;
 dialog.showModal();
}
function cleanAddress(){
 const u=new URL(location.href);
 for(const k of [...u.searchParams.keys()])if(k.toLowerCase().startsWith('utm_'))u.searchParams.delete(k);
 if(u.hash==='#home')u.hash='';
 if(u.href!==location.href)history.replaceState(history.state,'',u);
}
function render(){
 cleanAddress();
 let route=location.hash.slice(1)||'home',c=cats.find(x=>x.key===route);if(!c&&!['home','about','contact'].includes(route))route='home';
 if(dialog.open)dialog.close();carouselIndex=0;
 view.innerHTML=c?category(c):route==='about'?about():route==='contact'?contact():home();
 document.title=`${c?c.title:route==='about'?'About me':route==='contact'?'Contact':'Portfolio'} | Isabel Design Studio`;
 document.querySelectorAll('nav a').forEach(a=>a.dataset.route===route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(c){
  const advance=d=>{carouselIndex+=d*(matchMedia('(max-width:540px)').matches?1:3);renderCards(c);};
  view.querySelector('.prev').onclick=()=>advance(-1);view.querySelector('.next').onclick=()=>advance(1);
  view.querySelector('.carousel').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1);}});
  renderCards(c);
 }
 if(route==='contact'){
  const form=view.querySelector('#contact-form'),status=view.querySelector('.form-status'),button=form.querySelector('button[type="submit"]'),fallback=form.querySelector('.standard-submit');
  fallback.addEventListener('click',()=>{if(form.reportValidity())HTMLFormElement.prototype.submit.call(form);});
  form.addEventListener('submit',async e=>{
   e.preventDefault();
   if(button.disabled)return;
   const data=Object.fromEntries(new FormData(form));
   if(data._honey)return;
   fallback.hidden=true;button.disabled=true;button.textContent='Sending…';form.setAttribute('aria-busy','true');status.textContent='Sending your message…';
   try{
    const response=await fetch('https://formsubmit.co/ajax/yisabelandrade@gmail.com',{
     method:'POST',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)
    });
    const result=await response.json();
    const message=String(result.message||'');
    if(/activat|confirm.*email|verif.*email/i.test(message)){
     status.textContent='The contact form is awaiting email activation. Please email Isabel directly for now.';
    }else if(response.ok&&String(result.success).toLowerCase()==='true'){
     status.textContent='Thank you! Your message was submitted.';form.reset();
    }else{
     throw new Error('Submission not accepted');
    }
   }catch{
    status.textContent='No confirmation was received. Your message is still here. You can use standard submission or email Isabel directly.';fallback.hidden=false;
   }finally{
    button.disabled=false;button.textContent='Submit';form.removeAttribute('aria-busy');
   }
  });
 }
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
matchMedia('(max-width:540px)').addEventListener('change',()=>{const c=cats.find(x=>x.key===location.hash.slice(1));if(c)renderCards(c);});
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
render();



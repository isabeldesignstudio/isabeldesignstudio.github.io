"use strict";
const view=document.querySelector('#view'),dialog=document.querySelector('#work-dialog');
const translations={
 en:{
 navHome:'HOME',navAbout:'ABOUT ME',navContact:'CONTACT',home:'Home',about:'About me',contact:'Contact',portfolio:'Portfolio',mainNav:'Main navigation',language:'Website language',brandHome:'Isabel Design Studio home',footer:'Site footer',footerNav:'Footer navigation',footerDesc:'Brand, editorial, packaging, social media & UI design.',explore:'EXPLORE',socialLinks:'FIND ME ONLINE',copyright:'© 2026 Isabel Design Studio. All rights reserved.',projectDetails:'PROJECT DETAILS',closeProject:'Close project',zoomOpen:'Enlarge image',zoomViewer:'Image viewer',zoomClose:'Close enlarged image',zoomIn:'Zoom in',zoomOut:'Zoom out',zoomReset:'Fit image',
 brandPill:'Brand designer',editorialPill:'Editorial designer',socialPill:'Social media designer',packagingPill:'Packaging designer',uiPill:'UI designer',brandTitle:'Brand design',editorialTitle:'Editorial design',socialTitle:'Social media design',packagingTitle:'Packaging and label design',uiTitle:'UI design',hint:'CLICK ON EACH CATEGORY TO SEE MY WORK',portfolioLabel:'Isabel Design Studio portfolio',portrait:'Isabel, creative director',aboutHeading:'about me',bio1:'Creative Director & Social Media Strategist with 7+ years of experience leading brand identity, short-form video production, and visual content strategy.',bio2:'Specialized in graphic, editorial, and UI design, with a proven track record in structuring content matrices, crafting high-converting briefs/copy, and producing high-impact visual assets across multi channel social platforms.',logofolio:'LOGOFOLIO',carousel:'portfolio carousel',previous:'Previous work',next:'Next work',viewProject:'View',missingArt:'Project artwork not yet provided',showing:'Showing',of:'of',slots:'portfolio slots.',aboutProject:'ABOUT THE PROJECT',magicDescription:'A playful visual identity built around expressive lettering, illustrated characters, and a flexible graphic system.',magicGallery:'Magic Play Ground gallery',heroAlt:'Magic Play Ground branded merchandise',processAlt:'Expressive lettering and brand pattern',detailAlt:'Illustrated lettering and sticker details',resultAlt:'Final Magic Play Ground packaging',hero:'Hero image',process:'Process',detail:'Detail',result:'Final result',
 contactTitle:'let’s start your',newProject:'new project!',formIntro:'Tell me about your idea so we can find the right creative direction together.',requiredNote:'* Required fields',fullName:'What’s your full name?',email:'Email address',phone:'Phone number / WhatsApp',phoneHelp:'If you use WhatsApp, I can contact you there.',brandName:'What is your brand or project called, and what is it about?',brandHelp:'Share its name and what it does.',links:'Website or social media (optional)',linksPlaceholder:'Share a link to your brand or project',services:'What services do you need?',servicesHelp:'Select all that apply.',svcBrand:'Branding / visual identity',svcWeb:'Website / UI design',svcEditorial:'Editorial design',svcPackaging:'Packaging and label design',svcSocial:'Social media design',svcOther:'Other / I’m not sure yet',project:'Brief project description / goal',projectHelp:'Tell me as much as you can. Feel free to include links, references and anything that helps me understand your idea.',budget:'What is your ideal budget?',budgetHelp:'Enter an estimated amount and currency, or write “not sure yet”.',budgetPlaceholder:'Your estimate or “not sure yet”',source:'How did you find me?',sourceNone:'Select an option (optional)',sourceReferral:'Recommendation / referral',sourceSearch:'Web search',sourceOther:'Other',sourceSocial:'Other social media',closing:'I’ll be in touch to see if we’re a good match, then we can talk about the details and get started!',submit:'Send inquiry',sending:'Sending…',sendingStatus:'Sending your inquiry…',slow:'Still waiting for FormSubmit. Please don’t submit a second time yet.',submitted:'Thank you! FormSubmit accepted your inquiry.',activation:'The contact form is awaiting email activation. Please email Isabel directly for now.',unconfirmed:'No confirmation was received. Your inquiry is still here. Check before retrying; you can also use standard submission or email Isabel directly.',standard:'Use standard submission',formNote:'Your inquiry is processed by FormSubmit. You can also email',required:'Please fill in this field.',invalidEmail:'Please enter a valid email address.',chooseService:'Please select at least one service.',selectOption:'Please select an option.',tooLong:'Please shorten this response.',formError:'Please review the highlighted fields.',
 namePlaceholder:'Your name and surname',emailPlaceholder:'you@example.com',phonePlaceholder:'+ country code and number',brandPlaceholder:'Brand name and description',projectPlaceholder:'Tell me about your project…'
 },
 es:{
 navHome:'INICIO',navAbout:'SOBRE MÍ',navContact:'CONTACTO',home:'Inicio',about:'Sobre mí',contact:'Contacto',portfolio:'Portafolio',mainNav:'Navegación principal',language:'Idioma del sitio',brandHome:'Inicio de Isabel Design Studio',footer:'Pie de página',footerNav:'Navegación del pie de página',footerDesc:'Diseño de marca, editorial, packaging, redes sociales y UI.',explore:'EXPLORA',socialLinks:'ENCUÉNTRAME EN REDES',copyright:'© 2026 Isabel Design Studio. Todos los derechos reservados.',projectDetails:'DETALLES DEL PROYECTO',closeProject:'Cerrar proyecto',zoomOpen:'Ampliar imagen',zoomViewer:'Visor de imagen',zoomClose:'Cerrar imagen ampliada',zoomIn:'Acercar',zoomOut:'Alejar',zoomReset:'Ajustar imagen',
 brandPill:'Diseño de marca',editorialPill:'Diseño editorial',socialPill:'Diseño para redes sociales',packagingPill:'Diseño de packaging',uiPill:'Diseño UI',brandTitle:'Diseño de marca',editorialTitle:'Diseño editorial',socialTitle:'Diseño para redes sociales',packagingTitle:'Diseño de packaging y etiquetas',uiTitle:'Diseño UI',hint:'HAZ CLIC EN CADA CATEGORÍA PARA VER MI TRABAJO',portfolioLabel:'Portafolio de Isabel Design Studio',portrait:'Isabel, directora creativa',aboutHeading:'sobre mí',bio1:'Directora creativa y estratega de redes sociales con más de 7 años de experiencia liderando identidades de marca, producción de videos cortos y estrategias de contenido visual.',bio2:'Especializada en diseño gráfico, editorial y UI, con experiencia comprobada en estructurar matrices de contenido, redactar briefs y textos orientados a la conversión, y producir piezas visuales de alto impacto en distintas plataformas sociales.',logofolio:'LOGOFOLIO',carousel:'carrusel de portafolio',previous:'Trabajo anterior',next:'Trabajo siguiente',viewProject:'Ver',missingArt:'Material del proyecto aún no disponible',showing:'Mostrando',of:'de',slots:'espacios del portafolio.',aboutProject:'SOBRE EL PROYECTO',magicDescription:'Una identidad visual lúdica construida a partir de lettering expresivo, personajes ilustrados y un sistema gráfico flexible.',magicGallery:'Galería de Magic Play Ground',heroAlt:'Productos de marca Magic Play Ground',processAlt:'Lettering expresivo y patrón de marca',detailAlt:'Lettering ilustrado y detalles de stickers',resultAlt:'Packaging final de Magic Play Ground',hero:'Imagen principal',process:'Proceso',detail:'Detalle',result:'Resultado final',
 contactTitle:'comencemos tu',newProject:'¡nuevo proyecto!',formIntro:'Cuéntame tu idea para encontrar juntos la dirección creativa ideal.',requiredNote:'* Campos obligatorios',fullName:'¿Cuál es tu nombre y apellido?',email:'Correo electrónico',phone:'Número de teléfono / WhatsApp',phoneHelp:'Si tienes WhatsApp, puedo contactarte por allí.',brandName:'¿Cómo se llama tu marca o proyecto y de qué se trata?',brandHelp:'Comparte el nombre y a qué se dedica.',links:'Sitio web o redes sociales (opcional)',linksPlaceholder:'Comparte un enlace de tu marca o proyecto',services:'¿Qué tipo de servicios necesitas?',servicesHelp:'Marca todas las opciones que correspondan.',svcBrand:'Branding / identidad visual',svcWeb:'Diseño web / UI',svcEditorial:'Diseño editorial',svcPackaging:'Diseño de packaging y etiquetas',svcSocial:'Diseño para redes sociales',svcOther:'Otro / aún no lo sé',project:'Descripción breve del proyecto / objetivo',projectHelp:'Cuéntame todo lo que puedas. Puedes añadir enlaces, referencias y cualquier detalle que me ayude a entender tu idea.',budget:'¿Cuál es tu presupuesto ideal?',budgetHelp:'Indica un monto estimado y la moneda, o escribe “aún no lo sé”.',budgetPlaceholder:'Tu estimación o “aún no lo sé”',source:'¿Cómo me encontraste?',sourceNone:'Elige una opción (opcional)',sourceReferral:'Recomendación / referido',sourceSearch:'Búsqueda en internet',sourceOther:'Otro',sourceSocial:'Otras redes sociales',closing:'Te responderé en breve para ver si hacemos un buen equipo. Después podemos conversar sobre los detalles y comenzar.',submit:'Enviar consulta',sending:'Enviando…',sendingStatus:'Enviando tu consulta…',slow:'FormSubmit todavía no responde. Por favor, no envíes otra vez por ahora.',submitted:'¡Gracias! FormSubmit aceptó tu consulta.',activation:'El formulario está pendiente de activación por correo. Mientras tanto, escribe directamente a Isabel.',unconfirmed:'No se recibió confirmación. Tu consulta sigue aquí. Comprueba antes de reintentar; también puedes usar el envío estándar o escribirle a Isabel.',standard:'Usar envío estándar',formNote:'Tu consulta se procesa mediante FormSubmit. También puedes escribir a',required:'Completa este campo.',invalidEmail:'Introduce un correo electrónico válido.',chooseService:'Selecciona al menos un servicio.',selectOption:'Selecciona una opción.',tooLong:'Acorta esta respuesta.',formError:'Revisa los campos señalados.',
 namePlaceholder:'Tu nombre y apellido',emailPlaceholder:'tu@ejemplo.com',phonePlaceholder:'+ código de país y número',brandPlaceholder:'Nombre y descripción de la marca',projectPlaceholder:'Cuéntame sobre tu proyecto…'
 }
};
let lang='en';try{if(localStorage.getItem('isabel-language')==='es')lang='es'}catch{}
const t=key=>translations[lang][key]??translations.en[key]??key;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cats=[
 {key:'brand',frames:3,labels:{en:['Magic Play Ground','esbuild','DAE BIK!'],es:['Magic Play Ground','esbuild','DAE BIK!']}},
 {key:'editorial',frames:1,labels:{en:['Illustrated editorial layout'],es:['Maquetación editorial ilustrada']}},
 {key:'social',frames:2,labels:{en:['Restaurant social media campaign','Beauty brand social media campaign'],es:['Campaña para redes de restaurante','Campaña para redes de marca de belleza']},purple:true},
 {key:'packaging',frames:2,labels:{en:['NIRGOS Yuca packaging','Ember beauty packaging'],es:['Packaging de NIRGOS Yuca','Packaging de belleza Ember']},purple:true},
 {key:'ui',frames:2,labels:{en:['Floral storefront UI','Ember mobile interface'],es:['Interfaz de tienda floral','Interfaz móvil de Ember']}}
];
const catTitle=c=>t(c.key+'Title'),catLabel=(c,i)=>c.labels[lang][i];
let carouselIndex=0,submissionState='',currentRoute='';
const pills=()=>'<div class="category-pills">'+cats.map(c=>`<a class="pill ${c.key} ${c.purple?'purple':''} ${['brand','social'].includes(c.key)?'left-star':''}" href="#${c.key}">${esc(t(c.key+'Pill'))}<img alt="" src="assets/star.png"></a>`).join('')+'</div>';
const home=()=>`<section class="home" aria-label="${esc(t('portfolioLabel'))}"><img class="home-logo" src="assets/graphic-1.png" alt="Isabel design studio">${pills()}<div class="hint"><i aria-hidden="true">i</i><span>${t('hint')}</span></div></section>`;
const about=()=>`<section class="about" aria-labelledby="about-title"><div class="about-portrait-wrap"><img class="portrait" src="assets/portrait.png" alt="${esc(t('portrait'))}"><img class="keychain" alt="" src="assets/graphic-3.png"></div><h1 id="about-title">${t('aboutHeading')}</h1><div class="about-copy"><p>${esc(t('bio1'))}</p><p>${esc(t('bio2'))}</p></div>${pills()}</section>`;
const logofolio=()=>`<section class="logofolio"><h2>${t('logofolio')}</h2><div class="logo-grid">${['GeoSkin beauty','esbuild','Ragged Shore','Flavor Ella','Magic Playground','DAE BIK!','María Antúnez'].map((label,i)=>`<img src="assets/graphic-${i+4}.png" alt="${label}">`).join('')}</div></section>`;
const category=c=>`<section class="category ${c.key==='brand'?'brand-page':''}"><div class="category-title"><img src="assets/graphic-1.png" alt="Isabel design studio"><h1>${esc(catTitle(c))}</h1></div><section class="carousel" aria-label="${esc(catTitle(c)+' — '+t('carousel'))}" aria-roledescription="${esc(t('carousel'))}"><button class="arrow prev" aria-label="${t('previous')}"></button><div class="carousel-viewport"><div class="cards" aria-live="polite"></div></div><button class="arrow next" aria-label="${t('next')}"></button><span class="sr-only" id="carousel-status"></span></section>${c.key==='brand'?logofolio():''}</section>`;
const serviceKeys=['svcBrand','svcWeb','svcEditorial','svcPackaging','svcSocial','svcOther'];
const tr=(key)=>`<span data-t="${key}">${esc(t(key))}</span>`;
const requiredMark='<span class="required-mark" aria-hidden="true">*</span>';
const field=(name,key,attrs,ph,help='',required=true)=>`<label class="field" for="f-${name}"><span class="field-label">${tr(key)}${required?requiredMark:''}</span>${help?`<small data-t="${help}">${t(help)}</small>`:''}<input id="f-${name}" name="${name}" ${required?'required':''} ${attrs} data-ph="${ph}" placeholder="${esc(t(ph))}"><span class="field-error" id="err-${name}" aria-live="polite"></span></label>`;
const contact=()=>`<section class="contact project-contact"><h1 data-t="contactTitle">${t('contactTitle')}</h1><div class="form-wrap"><div class="pill new-project"><span data-t="newProject">${t('newProject')}</span><img alt="" src="assets/star.png"></div><p class="contact-intro" data-t="formIntro">${t('formIntro')}</p><form id="contact-form" action="https://formsubmit.co/yisabelandrade@gmail.com" method="POST" novalidate>
<input type="hidden" name="_next" value="https://isabeldesignstudio.github.io/#contact"><input type="hidden" name="_subject" value="New portfolio inquiry | Isabel Design Studio"><input type="hidden" name="_template" value="table"><input type="text" name="_honey" class="form-trap" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="services"><input type="hidden" name="language" value="${lang}">
<p class="required-note" data-t="requiredNote">${t('requiredNote')}</p>
${field('name','fullName','autocomplete="name" maxlength="150"','namePlaceholder')}
<div class="contact-pair">${field('email','email','type="email" autocomplete="email" maxlength="254"','emailPlaceholder')}${field('phone','phone','type="tel" autocomplete="tel" maxlength="80"','phonePlaceholder','phoneHelp')}</div>
${field('brand','brandName','maxlength="400"','brandPlaceholder','brandHelp')}
${field('links','links','maxlength="1000"','linksPlaceholder','',false)}
<fieldset class="service-field"><legend>${tr('services')}${requiredMark}</legend><small data-t="servicesHelp">${t('servicesHelp')}</small><div class="service-list">${serviceKeys.map(k=>`<label class="service-option"><input type="checkbox" data-service="${k}" value="${esc(translations.en[k])}">${tr(k)}</label>`).join('')}</div><span class="field-error" id="err-services" aria-live="polite"></span></fieldset>
<label class="field" for="f-message"><span class="field-label">${tr('project')}${requiredMark}</span><small data-t="projectHelp">${t('projectHelp')}</small><textarea id="f-message" name="message" rows="5" required maxlength="5000" data-ph="projectPlaceholder" placeholder="${esc(t('projectPlaceholder'))}"></textarea><span class="field-error" id="err-message" aria-live="polite"></span></label>
${field('budget','budget','maxlength="200"','budgetPlaceholder','budgetHelp')}
<label class="field" for="f-source"><span class="field-label">${tr('source')}</span><select id="f-source" name="source"><option value="" data-t="sourceNone">${t('sourceNone')}</option><option value="Instagram">Instagram</option><option value="Behance">Behance</option>${['sourceReferral','sourceSearch','sourceSocial','sourceOther'].map(k=>`<option value="${esc(translations.en[k])}" data-t="${k}">${t(k)}</option>`).join('')}</select><span class="field-error" id="err-source" aria-live="polite"></span></label>
<p class="contact-closing" data-t="closing">${t('closing')}</p><button type="submit" data-t="submit">${t('submit')}</button><button type="button" class="standard-submit" data-t="standard" hidden>${t('standard')}</button>
</form><p class="form-status" role="status" aria-live="polite"></p><p class="form-note">${tr('formNote')} <a href="mailto:yisabelandrade@gmail.com">yisabelandrade@gmail.com</a>.</p></div></section>`;
function renderCards(c){
 const mobile=matchMedia('(max-width:540px)').matches,step=mobile?1:3,total=6;carouselIndex=((carouselIndex%total)+total)%total;
 const start=mobile?carouselIndex:Math.floor(carouselIndex/3)*3,list=Array.from({length:step},(_,i)=>start+i);
 const cards=view.querySelector('.cards');cards.innerHTML=list.map((i,j)=>i<c.frames?`<button class="card ${j===0?'active-mobile':''}" data-index="${i}" aria-label="${esc(t('viewProject')+' '+catLabel(c,i))}"><img src="assets/${c.key}-${i+1}.png" alt="${esc(catLabel(c,i))}"></button>`:`<div class="card placeholder ${j===0?'active-mobile':''}" aria-label="${esc(t('missingArt'))}"><img alt="${esc(t('missingArt'))}" src="assets/placeholder.png"></div>`).join('');
 view.querySelector('#carousel-status').textContent=`${t('showing')} ${start+1}–${start+step} ${t('of')} ${total} ${t('slots')}`;
 cards.querySelectorAll('button[data-index]').forEach(b=>b.onclick=()=>openProject(c,Number(b.dataset.index)));
}

// Project image viewer. The project dialog remains open behind the enlarged image.
const zoomDialog=document.querySelector('#image-zoom'),zoomStage=zoomDialog.querySelector('.zoom-stage'),
 zoomCanvas=zoomDialog.querySelector('.zoom-canvas'),zoomImage=zoomDialog.querySelector('.zoom-image'),
 zoomPercent=zoomDialog.querySelector('.zoom-percent'),zoomMinus=zoomDialog.querySelector('[data-zoom="out"]'),
 zoomPlus=zoomDialog.querySelector('[data-zoom="in"]'),zoomFit=zoomDialog.querySelector('[data-zoom="fit"]');
const hdImages={
 'assets/projects/magic-play-ground/hero.webp':'assets/projects/magic-play-ground/zoom/hero.webp',
 'assets/projects/magic-play-ground/process.webp':'assets/projects/magic-play-ground/zoom/process.webp',
 'assets/projects/magic-play-ground/final.webp':'assets/projects/magic-play-ground/zoom/final.webp'
};
let zoomScale=1,zoomTrigger=null,zoomFallback='',zoomDrag=null,suppressZoomClick=false;
function resizeZoom(scale=zoomScale,anchorX,anchorY){
 if(!zoomDialog.open)return;
 const w=zoomStage.clientWidth,h=zoomStage.clientHeight;
 const oldW=zoomCanvas.offsetWidth||w,oldH=zoomCanvas.offsetHeight||h;
 const ax=anchorX??w/2,ay=anchorY??h/2;
 const px=(zoomStage.scrollLeft+ax)/oldW,py=(zoomStage.scrollTop+ay)/oldH;
 zoomScale=Math.max(1,Math.min(4,scale));
 zoomPercent.textContent=Math.round(zoomScale*100)+'%';
 zoomMinus.disabled=zoomScale<=1;zoomPlus.disabled=zoomScale>=4;zoomFit.disabled=zoomScale<=1;
 zoomStage.classList.toggle('is-zoomed',zoomScale>1);
 if(!zoomImage.naturalWidth||!w||!h)return;
 const fit=Math.min(w/zoomImage.naturalWidth,h/zoomImage.naturalHeight);
 const iw=Math.round(zoomImage.naturalWidth*fit*zoomScale),ih=Math.round(zoomImage.naturalHeight*fit*zoomScale);
 const cw=Math.max(w,iw),ch=Math.max(h,ih);
 zoomImage.style.width=iw+'px';zoomImage.style.height=ih+'px';
 zoomCanvas.style.width=cw+'px';zoomCanvas.style.height=ch+'px';
 zoomStage.scrollLeft=zoomScale===1?0:Math.max(0,px*cw-ax);
 zoomStage.scrollTop=zoomScale===1?0:Math.max(0,py*ch-ay);
}
function openZoom(img,trigger){
 zoomTrigger=trigger;zoomFallback=img.getAttribute('src');zoomScale=1;
 zoomDialog.setAttribute('aria-label',t('zoomViewer'));
 zoomImage.alt=img.alt;zoomDialog.querySelector('.zoom-title').textContent=img.alt;
 zoomImage.style.width='';zoomImage.style.height='';zoomCanvas.style.width='';zoomCanvas.style.height='';
 zoomDialog.showModal();zoomImage.src=hdImages[zoomFallback]||zoomFallback;
 resizeZoom(1);zoomStage.focus({preventScroll:true});
}
zoomImage.addEventListener('load',()=>resizeZoom());
zoomImage.addEventListener('error',()=>{if(zoomFallback&&zoomImage.getAttribute('src')!==zoomFallback)zoomImage.src=zoomFallback});
zoomMinus.onclick=()=>resizeZoom(zoomScale-.5);zoomPlus.onclick=()=>resizeZoom(zoomScale+.5);
zoomFit.onclick=()=>resizeZoom(1);zoomDialog.querySelector('.zoom-close').onclick=()=>zoomDialog.close();
zoomDialog.addEventListener('close',()=>{zoomImage.removeAttribute('src');zoomDrag=null;suppressZoomClick=false;if(zoomTrigger?.isConnected)zoomTrigger.focus({preventScroll:true});zoomTrigger=null});
zoomStage.addEventListener('click',e=>{
 if(suppressZoomClick){suppressZoomClick=false;return}
 if(e.target!==zoomImage)return;
 const r=zoomStage.getBoundingClientRect();resizeZoom(zoomScale===1?2:1,e.clientX-r.left,e.clientY-r.top);
});
zoomStage.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||zoomScale===1||e.button!==0)return;
 zoomDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:zoomStage.scrollLeft,top:zoomStage.scrollTop,moved:false};
});
zoomStage.addEventListener('pointermove',e=>{
 if(!zoomDrag||zoomDrag.id!==e.pointerId)return;
 const dx=e.clientX-zoomDrag.x,dy=e.clientY-zoomDrag.y;
 if(Math.abs(dx)+Math.abs(dy)>5){
  zoomDrag.moved=true;zoomStage.setPointerCapture(e.pointerId);
  zoomStage.scrollLeft=zoomDrag.left-dx;zoomStage.scrollTop=zoomDrag.top-dy;
 }
});
function finishZoomDrag(e){if(zoomDrag?.id===e.pointerId){suppressZoomClick=zoomDrag.moved;zoomDrag=null;if(zoomStage.hasPointerCapture(e.pointerId))zoomStage.releasePointerCapture(e.pointerId)}}
zoomStage.addEventListener('pointerup',finishZoomDrag);zoomStage.addEventListener('pointercancel',finishZoomDrag);
zoomImage.addEventListener('dragstart',e=>e.preventDefault());
zoomStage.addEventListener('keydown',e=>{if(['+','=','-','0'].includes(e.key)){e.preventDefault();resizeZoom(e.key==='0'?1:zoomScale+(e.key==='-'?-.5:.5))}});
window.addEventListener('resize',()=>resizeZoom());
function bindProjectZoom(){
 document.querySelectorAll('#project-content .project-gallery figure').forEach(figure=>{
  const img=figure.querySelector('img');if(!img)return;
  const button=document.createElement('button');button.type='button';button.className='zoom-tile';
  button.setAttribute('aria-label',t('zoomOpen')+': '+img.alt);button.onclick=()=>openZoom(img,button);
  figure.append(button);
 });
}

function openProject(c,i){
 const title=esc(catLabel(c,i)),cat=esc(catTitle(c)),isMagic=c.key==='brand'&&i===0;
 const isFlorist=c.key==='ui'&&i===0;
 const floristImage=(role,file)=>`<figure class="gallery-${role}"><img src="assets/projects/florist/${file}.webp" alt="${title} — ${esc(t(role==='hero'?'hero':role==='process'?'process':role==='detail'?'detail':'result'))}"></figure>`;
 const floristMedia=`<div class="project-gallery florist-gallery" aria-label="${title}"><div class="wide-media">${floristImage('hero','hero')}${floristImage('process','process')}</div><div class="narrow-media">${floristImage('detail','detail')}${floristImage('result','detail')}</div></div>`;
 const media=isFlorist?floristMedia:isMagic?`<div class="project-gallery" aria-label="${t('magicGallery')}"><div class="wide-media"><figure class="gallery-hero"><img src="assets/projects/magic-play-ground/hero.webp" alt="${t('heroAlt')}"></figure><figure class="gallery-process"><img src="assets/projects/magic-play-ground/process.webp" alt="${t('processAlt')}"></figure></div><div class="narrow-media"><figure class="gallery-detail"><img src="assets/projects/magic-play-ground/process.webp" alt="${t('detailAlt')}"></figure><figure class="gallery-result"><img src="assets/projects/magic-play-ground/final.webp" alt="${t('resultAlt')}"></figure></div></div>`:`<div class="project-gallery single-media"><figure><img src="assets/${c.key}-${i+1}.png" alt="${title}"></figure></div>`;
 const projectInfo=`<aside class="project-info"><span class="project-tag">${cat}</span><h2 id="project-title">${title}</h2>${isMagic?`<div class="project-overview"><h3>${t('aboutProject')}</h3><p>${esc(t('magicDescription'))}</p></div>`:''}</aside>`;
 dialog.classList.toggle('full-gallery',isMagic||isFlorist);
 document.querySelector('#project-content').innerHTML=media+projectInfo;
 bindProjectZoom();dialog.showModal();
}
function updateTranslations(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.aria)));
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 document.querySelectorAll('[data-error-key]').forEach(el=>el.textContent=t(el.dataset.errorKey));
 document.querySelector('meta[name=description]').content='Isabel Design Studio — '+t('footerDesc');
 const form=view.querySelector('#contact-form');if(form){form.elements.language.value=lang;const status=view.querySelector('.form-status');if(submissionState)status.textContent=t(submissionState);}
}
function setStatus(key){submissionState=key;const status=view.querySelector('.form-status');if(status)status.textContent=key?t(key):'';}
function bindForm(){
 const form=view.querySelector('#contact-form'),button=form.querySelector('button[type=submit]'),fallback=form.querySelector('.standard-submit');
 const checks=[...form.querySelectorAll('[data-service]')];
 function syncServices(){form.elements.services.value=checks.filter(c=>c.checked).map(c=>c.value).join(', ')}
 function error(el,key,name=el.name){
  const item=form.querySelector('#err-'+name);if(!item)return;
  if(key){item.dataset.errorKey=key;item.textContent=t(key);el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',item.id)}
  else{delete item.dataset.errorKey;item.textContent='';el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}
 }
 function validate(){
  syncServices();let first=null;
  for(const el of form.querySelectorAll('input[required],textarea[required],select[required]')){
   const key=!el.value.trim()?'required':el.validity.typeMismatch?'invalidEmail':el.validity.tooLong?'tooLong':'';
   error(el,key);if(key&&!first)first=el;
  }
  const key=form.elements.services.value?'':'chooseService';error(checks[0],key,'services');if(key&&!first)first=checks[0];
  if(first){setStatus('formError');first.focus();return false}return true;
 }
 checks.forEach(c=>c.addEventListener('change',()=>{syncServices();if(form.elements.services.value)error(checks[0],'','services')}));
 form.querySelectorAll('input[required],textarea[required]').forEach(el=>el.addEventListener('input',()=>{if(el.value.trim()&&el.validity.valid)error(el,'')}));
 fallback.addEventListener('click',()=>{if(validate()&&!form.elements._honey.value)HTMLFormElement.prototype.submit.call(form)});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(button.disabled||!validate()||form.elements._honey.value)return;
  const data=Object.fromEntries(new FormData(form));data.language=lang;
  fallback.hidden=true;button.disabled=true;button.dataset.t='sending';button.textContent=t('sending');form.setAttribute('aria-busy','true');setStatus('sendingStatus');
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),45000),slow=setTimeout(()=>{if(form.isConnected)setStatus('slow')},12000);
  try{
   const response=await fetch('https://formsubmit.co/ajax/yisabelandrade@gmail.com',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
   const result=await response.json();const message=String(result.message||'');
   if(!form.isConnected)return;
   if(/activat|confirm.*email|verif.*email/i.test(message)){setStatus('activation');fallback.hidden=false}
   else if(response.ok&&String(result.success).toLowerCase()==='true'){setStatus('submitted');form.reset();form.elements.language.value=lang;syncServices()}
   else throw Error('Submission not accepted');
  }catch{if(form.isConnected){setStatus('unconfirmed');fallback.hidden=false}}
  finally{clearTimeout(timeout);clearTimeout(slow);button.disabled=false;button.dataset.t='submit';button.textContent=t('submit');form.removeAttribute('aria-busy')}
 });
}
function cleanAddress(){
 const u=new URL(location.href);for(const k of [...u.searchParams.keys()])if(k.toLowerCase().startsWith('utm_'))u.searchParams.delete(k);
 if(u.hash==='#home')u.hash='';if(u.href!==location.href)history.replaceState(history.state,'',u);
}
function render({languageOnly=false}={}){
 cleanAddress();let route=location.hash.slice(1)||'home',c=cats.find(x=>x.key===route);if(!c&&!['home','about','contact'].includes(route))route='home';
 const preserveContact=languageOnly&&currentRoute==='contact'&&route==='contact'&&view.querySelector('#contact-form');
 if(!preserveContact){
  if(zoomDialog.open)zoomDialog.close();if(dialog.open)dialog.close();if(!languageOnly||currentRoute!==route)carouselIndex=0;
  submissionState='';view.innerHTML=c?category(c):route==='about'?about():route==='contact'?contact():home();
  if(c){const advance=d=>{carouselIndex+=d*(matchMedia('(max-width:540px)').matches?1:3);renderCards(c)};view.querySelector('.prev').onclick=()=>advance(-1);view.querySelector('.next').onclick=()=>advance(1);view.querySelector('.carousel').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}});renderCards(c)}
  if(route==='contact')bindForm();
 }
 currentRoute=route;updateTranslations();document.title=`${c?catTitle(c):route==='about'?t('about'):route==='contact'?t('contact'):t('portfolio')} | Isabel Design Studio`;
 document.querySelectorAll('nav a').forEach(a=>a.dataset.route===route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(!languageOnly)window.scrollTo(0,0);
}
document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{const next=button.dataset.lang;if(next===lang)return;lang=next;try{localStorage.setItem('isabel-language',lang)}catch{}render({languageOnly:true})}));
window.addEventListener('hashchange',()=>render());
matchMedia('(max-width:540px)').addEventListener('change',()=>{const c=cats.find(x=>x.key===location.hash.slice(1));if(c)renderCards(c)});
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
render();

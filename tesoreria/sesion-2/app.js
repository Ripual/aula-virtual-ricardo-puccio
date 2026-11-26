(() => {
'use strict';
const DATA=window.PROGRAM_DATA, RT=window.RESOURCE_TEXTS;
const KEY='ipn_tesoreria_sesion2_ibp_v5_calculos_2026';
const LEGACY_KEYS=[];
try{LEGACY_KEYS.forEach(k=>localStorage.removeItem(k));}catch(e){}
const SECTIONS=['inicio','conceptos','simulador','comprobacion','recursos','cierre'];
let conceptIndex=0, resourceContext=null, teamTimer=null, currentUtter=null, toneCtx=null, imageReturnContext=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const shuffle=n=>{const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const freshState=()=>({section:'inicio',theme:'light',font:1,sound:true,layout:'auto',intro:null,concepts:{},random:{intro:Math.floor(Math.random()*4),concept:Math.floor(Math.random()*4),lab:Math.floor(Math.random()*4),team:Math.floor(Math.random()*4),quiz:Math.floor(Math.random()*4)},sim:{current:0,missions:{},completed:{},evidenceSelected:[],evidenceOrder:null,builder:{},builderOrders:{},whatIfState:null,signature:null},teams:{mode:'regular',round:0,tbIndex:0,tbCycle:0,rounds:{},scoreA:0,scoreB:0,finished:false,tieDeclared:false,winner:null,pendingWinner:null},quiz:{questionIds:shuffle(DATA.quiz.length).slice(0,6),current:0,answers:{}},reflection:'',floating:{mode:'compact',minimized:false,left:null,top:null}});
let state=freshState();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)state=mergeState(state,s);}catch(e){}
function mergeState(b,s){return {...b,...s,random:{...b.random,...(s.random||{})},concepts:{...b.concepts,...(s.concepts||{})},sim:{...b.sim,...(s.sim||{}),missions:{...(s.sim?.missions||{})},completed:{...(s.sim?.completed||{})},builder:{...(s.sim?.builder||{})},evidenceSelected:[...(s.sim?.evidenceSelected||[])]},teams:{...b.teams,...(s.teams||{}),rounds:{...(s.teams?.rounds||{})}},quiz:{...b.quiz,...(s.quiz||{}),answers:{...(s.quiz?.answers||{})}}};}
Object.values(state.teams.rounds||{}).forEach(r=>{if(r.started&&!r.revealed){r.started=false;r.remaining=r.duration||0;}});
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function orderWithCorrectAt(length,correctIndex,targetPos){
  const rest=shuffle(length).filter(i=>i!==correctIndex),order=[];
  const target=((Number(targetPos)||0)%length+length)%length;
  for(let pos=0;pos<length;pos++)order.push(pos===target?correctIndex:rest.shift());
  return order;
}
function correctIndexOf(options){return options.findIndex(o=>Array.isArray(o)?!!o[1]:!!o?.correct);}
function variedOrder(options,sequence,key){
  const n=options.length,ci=correctIndexOf(options);
  if(ci<0)return shuffle(n);
  const offset=Number(state.random?.[key]??0)%n;
  return orderWithCorrectAt(n,ci,(sequence+offset)%n);
}
function variedStringOrder(options,correctValue,sequence,key){
  const ci=options.indexOf(correctValue),n=options.length;
  if(ci<0)return shuffle(n);
  const offset=Number(state.random?.[key]??0)%n;
  return orderWithCorrectAt(n,ci,(sequence+offset)%n);
}

function openDialog(id){
  const d=document.getElementById(id);if(!d)return;
  $$('dialog[open]').forEach(other=>{if(other!==d){try{other.close();}catch(e){other.removeAttribute('open');}}});
  try{if(!d.open)d.showModal();document.body.classList.add('dialog-open');requestAnimationFrame(()=>{d.style.pointerEvents='auto';const shell=d.querySelector('.modal-shell,.image-shell');if(shell)shell.style.pointerEvents='auto';});}
  catch(e){d.setAttribute('open','');d.style.display='grid';}
}


function closeDialog(id){
  if(id==='imageModal' && _pptProjectionOwnFullscreen){
    _pptProjectionOwnFullscreen=false;
    if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
  }
  if(id==='resourceModal'&&document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});}
  const d=document.getElementById(id);
  if(d){
    d.querySelectorAll('audio,video').forEach(m=>{try{m.pause();m.currentTime=0;m.removeAttribute('autoplay');}catch(e){}});
  }
  if(d?.open){try{d.close();}catch(e){d.removeAttribute('open');}}
  if(d)d.style.display='';
  if(!$$('dialog[open]').length)document.body.classList.remove('dialog-open');
  stopSpeech();
  try{document.activeElement?.blur();document.body.focus({preventScroll:true});}catch(e){}
}


function closeAllDialogs(){
  _pptProjectionOwnFullscreen=false;
  if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});}
  $$('dialog[open]').forEach(d=>{try{d.close();}catch(e){d.removeAttribute('open');}d.style.display='';});
  document.body.classList.remove('dialog-open');
  $$('audio,video').forEach(m=>{try{m.pause();}catch(e){}});
  stopSpeech();
}

function go(section){if(!SECTIONS.includes(section))return;closeAllDialogs();state.section=section;save();$$('.section').forEach(s=>{const on=s.id===section;s.hidden=!on;s.classList.toggle('active',on);});$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.go===section));$('#mainNav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});if(section==='conceptos')renderConceptCards();if(section==='simulador')renderSimulator();if(section==='comprobacion')renderQuiz();if(section==='recursos')renderResources();if(section==='cierre')renderReport();}

// Apariencia y pantalla
function initTheme(){document.documentElement.dataset.theme=state.theme;document.documentElement.style.setProperty('--fontScale',state.font);$('#soundBtn').textContent=state.sound?'🔊':'🔇';applyLayout();}
function detectedLayout(){const r=window.innerWidth/Math.max(1,window.innerHeight);return r<=1.43?'4x3':'16x9';}
function applyLayout(mode=state.layout){state.layout=mode;const active=mode==='auto'?detectedLayout():mode;document.documentElement.dataset.layoutMode=mode;document.documentElement.dataset.layoutActive=active;const sel=$('#layoutSelect');if(sel)sel.value=mode;$$('[data-layout-choice]').forEach(b=>b.classList.toggle('active',b.dataset.layoutChoice===mode));const names={auto:'Automático', '16x9':'16:9', '4x3':'4:3', normal:'Normal'};const detected=detectedLayout()==='4x3'?'4:3':'16:9';const status=$('#layoutStatus');if(status)status.innerHTML=`<strong>${names[mode]}</strong><span>${mode==='auto'?`Detectado ahora: ${detected}. La distribución se ajustará si cambia la ventana.`:'Distribución forzada para esta sesión. Los recursos conservarán su proporción sin recortes.'}</span>`;save();}
window.addEventListener('resize',()=>{if(state.layout==='auto')applyLayout('auto');});

// Voz y sonidos
function pauseProgramMedia(except=null){
  document.querySelectorAll('video,audio').forEach(m=>{
    if(m!==except&&!m.paused){try{m.pause();}catch(e){}}
  });
}
function speak(text){
  if(!('speechSynthesis'in window))return;
  pauseProgramMedia();
  stopSpeech();
  currentUtter=new SpeechSynthesisUtterance(text);
  currentUtter.lang='es-PE';
  currentUtter.rate=.96;
  speechSynthesis.speak(currentUtter);
}
function stopSpeech(){if('speechSynthesis'in window)speechSynthesis.cancel();currentUtter=null;}
function pauseSpeech(){if('speechSynthesis'in window)speechSynthesis.pause();}
function resumeSpeech(){if('speechSynthesis'in window)speechSynthesis.resume();}

function playCue(kind='confirm'){
  if(!state.sound)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{
    toneCtx=toneCtx||new AC();if(toneCtx.state==='suspended')toneCtx.resume();
    const now=toneCtx.currentTime;
    const map={reset:[[520,.06],[360,.13]],soft:[[440,.07]],select:[[510,.035]],start:[[430,.05],[580,.06]],lock:[[620,.05],[620,.05]],nav:[[470,.035],[560,.04]],confirm:[[530,.06],[720,.13]]};
    const seq=map[kind]||map.confirm;
    seq.forEach((x,i)=>{const o=toneCtx.createOscillator(),g=toneCtx.createGain();o.type='sine';o.frequency.value=x[0];const t=now+i*.075;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.065,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+x[1]);o.connect(g).connect(toneCtx.destination);o.start(t);o.stop(t+x[1]+.02);});
  }catch(e){}
}


function playApplause(){
  if(!state.sound)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{
    toneCtx=toneCtx||new AC();if(toneCtx.state==='suspended')toneCtx.resume();
    const sr=toneCtx.sampleRate,len=Math.floor(sr*.18),buf=toneCtx.createBuffer(1,len,sr),data=buf.getChannelData(0);
    for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*(1-i/len);
    const now=toneCtx.currentTime;
    for(let k=0;k<14;k++){const src=toneCtx.createBufferSource(),g=toneCtx.createGain(),f=toneCtx.createBiquadFilter();src.buffer=buf;f.type='bandpass';f.frequency.value=900+Math.random()*1400;f.Q.value=.7;const t=now+k*.055+Math.random()*.035;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045+Math.random()*.045,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.16);src.connect(f).connect(g).connect(toneCtx.destination);src.start(t);src.stop(t+.19);}
  }catch(e){}
}
function launchConfetti(){
  const layer=document.createElement('div');layer.className='confetti-layer';layer.setAttribute('aria-hidden','true');
  const colors=['#118ac9','#46a06d','#f5c04a','#f39b31','#c95049','#47bcc8','#8d6bc4'];
  for(let i=0;i<70;i++){const s=document.createElement('i');s.style.left=`${Math.random()*100}%`;s.style.background=colors[i%colors.length];s.style.setProperty('--delay',`${Math.random()*.35}s`);s.style.setProperty('--dur',`${1.6+Math.random()*1.2}s`);s.style.setProperty('--drift',`${-90+Math.random()*180}px`);s.style.transform=`rotate(${Math.random()*180}deg)`;layer.appendChild(s);}
  document.body.appendChild(layer);setTimeout(()=>layer.remove(),3200);
}
function celebrate(){launchConfetti();playApplause();}
function scrollToTarget(sel){
  const el=typeof sel==='string'?document.querySelector(sel):sel;if(!el)return;
  requestAnimationFrame(()=>{const topbar=$('.topbar')?.getBoundingClientRect().height||0,nav=$('.main-nav')?.getBoundingClientRect().height||0;const y=el.getBoundingClientRect().top+window.scrollY-topbar-nav-14;window.scrollTo({top:Math.max(0,y),behavior:'auto'});});
}
function resetConceptViewport(){const area=$('#conceptReadArea');if(area){area.scrollTop=0;area.scrollLeft=0;}const body=$('#conceptModalBody');if(body){body.scrollTop=0;body.scrollLeft=0;}const d=$('#conceptModal');if(d){d.scrollTop=0;d.scrollLeft=0;}}
function repairInteractiveLayer(){document.body.style.pointerEvents='auto';document.documentElement.style.pointerEvents='auto';$$('dialog').forEach(d=>{d.style.pointerEvents=d.open?'auto':'';const shell=d.querySelector('.modal-shell,.image-shell');if(shell)shell.style.pointerEvents='auto';});}
async function toggleFullscreen(target=document.body){
  repairInteractiveLayer();
  if(document.body.classList.contains('presentation-mode')&&!document.fullscreenElement){document.body.classList.remove('presentation-mode');playCue('nav');return;}
  try{
    if(document.fullscreenElement){await document.exitFullscreen?.();}
    else if((target||document.body).requestFullscreen){await (target||document.body).requestFullscreen({navigationUI:'hide'});}
    else{document.body.classList.add('presentation-mode');playCue('nav');}
  }catch(e){document.body.classList.toggle('presentation-mode');playCue('soft');}
  finally{setTimeout(()=>{applyLayout(state.layout);repairInteractiveLayer();},100);}
}

function feedbackCards(items){return `<div class="feedback-grid">${items.map(x=>`<div><strong>${esc(x.label)}</strong><p>${esc(x.text)}</p></div>`).join('')}</div>`;}
function optionRationale(options){
 const wrong=options.filter(x=>!x[1]);
 return `<div class="feedback-distractors"><h4>Por qué se descartan las otras opciones</h4>${wrong.map((o,i)=>`<div class="feedback-distractor-row"><strong>Alternativa no válida ${i+1}:</strong> ${esc(o[0])}<p><strong>Motivo:</strong> ${esc(o[2])}</p></div>`).join('')}</div>`;
}

// Inicio

function introMeta(){return {correct:'Compara régimen de interés, período y condiciones de capitalización antes de tomar una decisión.',wrong:'Una tasa aislada, sin período o régimen, puede conducir a comparaciones incorrectas.',apply:'El ejemplo compara S/ 5,000 al 3 % mensual durante seis meses y un depósito de S/ 10,000 al 6 % nominal anual capitalizable mensualmente.',limit:'Los ejemplos no incluyen comisiones ni cronogramas completos de cuotas.'};} 
function ensureIntro(){
  if(!state.intro||!Array.isArray(state.intro.order)){const ci=correctIndexOf(DATA.intro.options);state.intro={selected:null,order:orderWithCorrectAt(DATA.intro.options.length,ci,state.random?.intro||0),closingChecked:false};}
  if(state.intro.closingChecked===undefined)state.intro.closingChecked=false;
  return state.intro;
}
function renderIntro(){
  const st=ensureIntro();
  const opts=st.order.map((orig,pos)=>{const o=DATA.intro.options[orig],sel=st.selected===orig,cls=['option-button',sel?'selected':''].filter(Boolean).join(' ');return `<button class="${cls}" data-intro="${orig}"><strong>${String.fromCharCode(65+pos)}.</strong><span>${esc(o[0])}</span></button>`;}).join('');
  const note=st.selected===null?'<div class="feedback neutral"><strong>Aún no has marcado una respuesta.</strong> Elige la alternativa que hoy consideras más defendible. No recibirás retroalimentación todavía.</div>':'<div class="feedback neutral"><strong>Respuesta inicial registrada.</strong> Quedará marcada y volverá a aparecer en el cierre para ser comprobada.</div>';
  const host=$('#introQuestion');host.innerHTML=`<div class="question-options intro-options">${opts}</div>${note}`;
  host.querySelectorAll('[data-intro]').forEach(b=>b.addEventListener('click',()=>{st.selected=Number(b.dataset.intro);st.closingChecked=false;save();playCue('select');renderIntro();}));
}
function renderClosingIntro(){
  const st=ensureIntro(),meta=introMeta(),host=$('#closingIntroQuestion');if(!host)return;
  if(st.selected===null){host.innerHTML='<div class="feedback neutral"><strong>No registraste una respuesta al inicio.</strong> Vuelve a Inicio, marca una alternativa y regresa al cierre para comprobarla.</div><button class="btn secondary" type="button" data-return-intro>← Volver a la pregunta inicial</button>';host.querySelector('[data-return-intro]')?.addEventListener('click',()=>go('inicio'));return;}
  const correctIndex=DATA.intro.options.findIndex(x=>x[1]);
  const opts=st.order.map((orig,pos)=>{const o=DATA.intro.options[orig],sel=st.selected===orig,show=st.closingChecked,cls=['option-button',sel?'selected':'',show&&o[1]?'correct-reveal':'',show&&sel&&!o[1]?'wrong-reveal':''].filter(Boolean).join(' ');return `<button class="${cls}" disabled><strong>${String.fromCharCode(65+pos)}.</strong><span>${esc(o[0])}</span></button>`;}).join('');
  let fb='';
  if(st.closingChecked){const ok=!!DATA.intro.options[st.selected][1];fb=ok?`<div class="feedback success"><strong>Tu respuesta inicial era defendible.</strong> ${esc(meta.correct)}</div>${feedbackCards([{label:'Aplicación al caso',text:meta.apply},{label:'Criterio final',text:'Una decisión de tesorería debe relacionar cobros, pagos y disponibilidad efectiva de fondos.'},{label:'Límite del estudio',text:meta.limit}])}`:`<div class="feedback error"><strong>Tu respuesta inicial necesitaba ser revisada.</strong> ${esc(meta.wrong)}</div>${feedbackCards([{label:'Respuesta defendible',text:DATA.intro.options[correctIndex][0]},{label:'Por qué',text:meta.correct},{label:'Aplicación al caso',text:meta.apply},{label:'Qué cambió después de la sesión',text:'Ahora distingues ventas de cobros, saldos de fondos libres y previsiones de movimientos confirmados.'}])}`;}
  host.innerHTML=`<div class="question-options intro-options">${opts}</div>${st.closingChecked?'':`<button class="btn primary" type="button" data-check-intro-close>Comprobar respuesta inicial</button>`}${fb}`;
  host.querySelector('[data-check-intro-close]')?.addEventListener('click',()=>{st.closingChecked=true;save();playCue(DATA.intro.options[st.selected][1]?'confirm':'soft');renderClosingIntro();});
}

function conceptState(c){if(!state.concepts[c.id]){const seq=Math.max(0,DATA.concepts.indexOf(c));state.concepts[c.id]={openQ:false,selected:null,attempts:0,correct:false,route:false,order:variedOrder(c.options,seq,'concept')};}return state.concepts[c.id];}
function renderConceptCards(){const host=$('#conceptGrid');host.innerHTML=DATA.concepts.map((c,i)=>{const s=conceptState(c),done=s.correct||s.route;return `<article class="concept-card" tabindex="0" data-concept="${i}"><div class="concept-card-inner"><div class="concept-face concept-front">${done?'<span class="concept-status">✓ Revisada</span>':''}<div class="concept-slide-thumb"><img src="assets/ppt/slide-${c.slide}.jpg" alt="Diapositiva de ${esc(c.title)}"></div><div class="concept-front-copy"><span class="concept-number">${c.number}</span><h2>${esc(c.title)}</h2><p>${esc(c.short)}</p><small>Pasa el mouse para descubrir el resumen · clic para abrir</small>${c.video?`<span class="concept-media-tag">🎬 Microvideo de refuerzo · ${esc(c.videoLabel||'Disponible')}</span>`:''}${AUDIO_CUES[c.id]?'<span class="concept-audio-tag">🎧 Incluye extracto de podcast</span>':''}</div></div><div class="concept-face concept-back"><p class="eyebrow">Resumen antes de abrir</p><h2>${esc(c.title)}</h2><p>${esc(c.body)}</p><p class="micro-warning"><strong>Criterio:</strong> ${esc(c.limit||c.error)}</p><div class="open-cue">Haz clic para abrir →</div></div></div></article>`;}).join('');host.querySelectorAll('[data-concept]').forEach(card=>{const fn=()=>openConcept(Number(card.dataset.concept));card.addEventListener('click',fn);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});});const done=DATA.concepts.filter(c=>{const s=conceptState(c);return s.correct||s.route;}).length;$('#conceptProgress').textContent=`${done}/${DATA.concepts.length}`;bindSessionMedia($('#treasuryMediaIndex'));}
function conceptReadText(){const c=DATA.concepts[conceptIndex],body=$('#conceptModalBody');const clone=body?.cloneNode(true);clone?.querySelectorAll('button,script,style').forEach(x=>x.remove());const visible=(clone?.innerText||'').replace(/\s+/g,' ').trim();return `${c.title}. ${visible}`;}
function conceptSpeech(type){const c=DATA.concepts[conceptIndex],idx=Math.max(0,Number(c.slide)-1),ppt=RT.ppt?.[idx];if(ppt?.[type])return ppt[type];if(type==='read')return conceptReadText();return `Explicación. ${c.meaning} Regla principal: ${c.body} En el caso: ${c.example} Límite: ${c.limit}`;}

function openConcept(i){
  conceptIndex=Math.max(0,Math.min(DATA.concepts.length-1,i));
  conceptState(DATA.concepts[conceptIndex]);
  save();playCue('nav');renderConceptModal();openDialog('conceptModal');setTimeout(resetConceptViewport,30);
}

const AUDIO_CUES={c1:{file:'podcast_fragmento_01.m4a',number:1},c3:{file:'podcast_fragmento_02.m4a',number:2},c5:{file:'podcast_fragmento_03.m4a',number:3},m2:{file:'podcast_fragmento_04.m4a',number:4},m4:{file:'podcast_fragmento_04.m4a',number:4}};
function audioCue(key){const c=AUDIO_CUES[key];if(!c)return '';return `<div class="session-audio-cue"><strong>🎧 Podcast · Extracto ${c.number} (36 segundos)</strong><p>Escucha esta intervención del podcast y relaciona sus ideas con la situación analizada. Audio íntegro disponible en Recursos.</p><audio controls preload="none" aria-label="Podcast, extracto ${c.number}"><source src="recursos/media/${c.file}" type="audio/mp4"></audio></div>`;}
const SHORT_MEDIA={'video-risk':{title:'Interés simple frente a compuesto',thumb:'assets/thumbs/video-riesgo.jpg'},'video-oac':{title:'Tasa nominal y efectiva',thumb:'assets/thumbs/video-oac.jpg'},'video-crono':{title:'¿Es un cronograma de amortización?',thumb:'assets/thumbs/video-crono.jpg'}};
function shortMediaCue(id){const m=SHORT_MEDIA[id];if(!m)return '';return `<div class="session-media-cue"><img alt="Miniatura del video" src="${m.thumb}"><div><strong>🎬 Microvideo de refuerzo · ${esc(m.title)}</strong><p>Úsalo como apoyo a la decisión y vuelve a la actividad cuando termine.</p></div><button class="btn secondary" type="button" data-play-session-video="${id}">▶ Ver video</button></div>`;}
function bindSessionMedia(host){host?.querySelectorAll?.('[data-play-session-video]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openResource(b.dataset.playSessionVideo);}));}
function renderConceptModal(){const c=DATA.concepts[conceptIndex],s=conceptState(c),slide=`assets/ppt/slide-${c.slide}.jpg`;$('#conceptModalKicker').textContent=`Tarjeta ${c.number} · Concepto aplicado`;$('#conceptModalTitle').textContent=c.title;$('#conceptCounter').textContent=`${conceptIndex+1} / ${DATA.concepts.length}`;$('#prevConcept').disabled=conceptIndex===0;$('#nextConcept').disabled=conceptIndex===DATA.concepts.length-1;let q='';if(!s.openQ){q=`<div class="question-gate-v3"><div><strong>¿Quieres comprobar este concepto?</strong><span>Primero revisa la explicación y el ejemplo. La pregunta se activa solo cuando decidas comprobar tu comprensión.</span></div><button class="btn primary" type="button" data-activate-question>Ver pregunta →</button></div>`;}else{const locked=s.correct||s.route||s.attempts>=2,reveal=s.attempts>=2&&!s.correct;const opts=s.order.map((orig,pos)=>{const item=c.options[orig],sel=s.selected===orig,ok=!!item[1],cls=['option-button',sel?'selected':'',reveal&&ok?'correct-reveal':'',reveal&&sel&&!ok?'wrong-reveal':''].filter(Boolean).join(' ');return `<button type="button" class="${cls}" data-concept-option="${orig}" ${locked?'disabled':''}><strong>${String.fromCharCode(65+pos)}.</strong><span>${esc(item[0])}</span></button>`;}).join('');let fb='';if(s.correct){const it=c.options[s.selected];fb=`<div class="feedback success"><strong>Correcto: profundicemos.</strong> ${esc(it[2])}</div>${feedbackCards([{label:'Por qué corresponde',text:c.correctFeedback},{label:'Aplicación al caso',text:c.apply},{label:'Límite del estudio',text:c.limit},{label:'Error que evita',text:c.error}])}${optionRationale(c.options)}`;}else if(s.attempts===1){const it=c.options[s.selected];fb=`<div class="feedback error"><strong>Primer intento: revisa el criterio.</strong> ${esc(it?.[2]||'La alternativa no mantiene la coherencia necesaria.')}</div>${feedbackCards([{label:'Qué debes distinguir',text:c.meaning},{label:'Pista 1',text:c.route[0]},{label:'Pista 2',text:c.route[1]},{label:'Antes de volver a intentar',text:'Vuelve al caso de esta tarjeta: identifica el dato comprobado, el compromiso pendiente y el efecto de la decisión. No basta con reconocer palabras del tema.'}])}`;}else if(s.attempts>=2&&!s.route){const chosen=c.options[s.selected],correct=c.options.find(x=>x[1]);fb=`<div class="feedback error"><strong>Segundo intento: activamos Ruta correcta.</strong> ${esc(chosen?.[2]||'La elección todavía rompe la cadena de coherencia.')}</div>${feedbackCards([{label:'Dónde estuvo la confusión',text:c.error},{label:'Criterio que debía guiarte',text:c.body},{label:'Aplicación',text:c.apply},{label:'Límite',text:c.limit}])}<div class="route-b"><h3>🧭 Ruta B · razonamiento guiado</h3><p>La alternativa defendible queda resaltada arriba para vincular el razonamiento con la opción concreta.</p><ol>${c.route.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><strong>Respuesta sustentada:</strong> ${esc(correct[0])}</p><p><strong>Por qué:</strong> ${esc(c.correctFeedback)}</p><button class="btn primary" data-accept-route>Aplicar Ruta correcta y continuar</button></div>`;}else if(s.route){const correct=c.options.find(x=>x[1]);fb=`<div class="feedback success"><strong>Ruta correcta completada.</strong> La respuesta resaltada conserva la coherencia del razonamiento.</div>${feedbackCards([{label:'Respuesta sustentada',text:correct[0]},{label:'Por qué corresponde',text:c.correctFeedback},{label:'Aplicación al caso',text:c.apply},{label:'Límite',text:c.limit}])}${optionRationale(c.options)}`;}q=`<section class="concept-question"><div class="question-heading"><div><span>Pregunta de comprobación</span><h3>${esc(c.question)}</h3></div><div class="attempts">${Math.min(s.attempts,2)}/2 intentos</div></div><div class="question-options">${opts}</div>${!locked?`<button class="btn primary" data-check-concept ${s.selected===null?'disabled':''}>Comprobar</button>`:''}${fb}</section>`;}
  const conceptDetails=`<section class="detail-box"><p class="eyebrow">Qué significa</p><p>${esc(c.meaning)}</p></section><section class="detail-box example"><p class="eyebrow">Ejemplo aplicado</p><p>${esc(c.example)}</p></section><section class="detail-box warning"><p class="eyebrow">Error que conviene evitar</p><p>${esc(c.error)}</p></section>`;
  const media=c.video?shortMediaCue(c.video):'';
  const rightContent=s.openQ?`<details class="concept-review"><summary>▶ Revisar explicación del concepto</summary><div class="review-inner">${conceptDetails}</div></details>${media}${audioCue(c.id)}${q}`:`${conceptDetails}${media}${audioCue(c.id)}${q}`;
  $('#conceptModalBody').innerHTML=`<div class="concept-modal-layout"><div class="concept-image-column"><img class="concept-main-slide" src="${slide}" data-full-image="${slide}" alt="Diapositiva de ${esc(c.title)}" title="Toca la diapositiva para ampliar"></div><div class="concept-detail-scroll" id="conceptReadArea">${rightContent}</div></div>`;
  const body=$('#conceptModalBody');bindSessionMedia(body);body.querySelector('[data-activate-question]')?.addEventListener('click',()=>{s.openQ=true;save();playCue('nav');renderConceptModal();setTimeout(()=>{const a=$('#conceptReadArea'),qel=a?.querySelector('.concept-question');if(a&&qel)a.scrollTo({top:Math.max(0,qel.offsetTop-8),behavior:'auto'});},50);});body.querySelectorAll('[data-concept-option]').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;s.selected=Number(b.dataset.conceptOption);save();playCue('select');renderConceptModal();}));body.querySelector('[data-check-concept]')?.addEventListener('click',()=>{if(s.selected===null)return;s.attempts=Math.min(2,s.attempts+1);s.correct=!!c.options[s.selected][1];save();playCue(s.correct?'confirm':'soft');renderConceptModal();renderConceptCards();});body.querySelector('[data-accept-route]')?.addEventListener('click',()=>{s.selected=c.options.findIndex(x=>x[1]);s.route=true;save();playCue('confirm');renderConceptModal();renderConceptCards();});body.querySelector('[data-concept-video]')?.addEventListener('click',b=>{const id=b.currentTarget.dataset.conceptVideo;requestAnimationFrame(()=>openResource(id));});body.querySelectorAll('[data-full-image]').forEach(img=>img.addEventListener('click',()=>openImage(img.dataset.fullImage,img.alt)));}

// Laboratorio adaptado a tesorería conservando el motor IBP de tarjetas, intentos y visores.
const MISSION_META=[
{id:'m1',title:'Misión 1 · Interés simple',short:'Interés simple'},
{id:'m2',title:'Misión 2 · Interés compuesto',short:'Interés compuesto'},
{id:'m3',title:'Misión 3 · Conversión de tasas',short:'TNA a TEA'},
{id:'m4',title:'Misión 4 · Sensibilidad',short:'Escenarios'},
{id:'m5',title:'Misión 5 · Cronograma',short:'Amortización'}
];
function mstate(id){if(!state.sim.missions[id])state.sim.missions[id]={selected:null,attempts:0,correct:false,route:false,hint:0,answers:{},order:null,optionOrders:{}};const ms=state.sim.missions[id];ms.answers||={};ms.optionOrders||={};return ms;}
function numOrNull(v){if(v===null||v===undefined||v==='')return null;const n=Number(v);return Number.isFinite(n)&&n>=0?n:null;}
function ledger(){if(!state.sim.ledger)state.sim.ledger={bank:'',reserved:'',todayIn:'',todayOut:'',inputs:Array(5).fill(''),outputs:Array(5).fill('')};return state.sim.ledger;}
function cashCalc(){const l=ledger(),b=numOrNull(l.bank),r=numOrNull(l.reserved);if(b===null||r===null)return {valid:false,free:null,today:null,closing:[]};const free=b-r,today=free+(numOrNull(l.todayIn)||0)-(numOrNull(l.todayOut)||0);let run=today;const closing=l.inputs.map((_,i)=>{run+=(numOrNull(l.inputs[i])||0)-(numOrNull(l.outputs[i])||0);return run;});return {valid:true,free,today,closing};}
const soles=n=>n===null||n===undefined?'—':new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN',minimumFractionDigits:2}).format(n);
function cashGraph(v){if(!v?.length)return '<div class="report-placeholder">Ingresa saldo y fondos comprometidos para visualizar los cierres.</div>';let min=Math.min(0,...v),max=Math.max(0,...v);const range=Math.max(1,max-min),p=v.map((n,i)=>[35+i*105,142-(n-min)/range*100]);return `<svg class="treasury-cash-svg" viewBox="0 0 520 170" role="img" aria-label="Proyección de cierre en cinco jornadas"><line x1="30" y1="142" x2="480" y2="142" stroke="#8899ad"/><line x1="30" y1="${142-(0-min)/range*100}" x2="480" y2="${142-(0-min)/range*100}" stroke="#ec8126" stroke-dasharray="5 4"/><polyline points="${p.map(x=>x.join(',')).join(' ')}" fill="none" stroke="#00a99d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${p.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="${v[i]<0?'#db6839':'#008e84'}"/><text x="${x}" y="160" text-anchor="middle" font-size="12" fill="currentColor">${['Lun','Mar','Mié','Jue','Vie'][i]}</text>`).join('')}</svg>`;}
function renderCashMetrics(){const v=cashCalc();const el=$('#cashLiveMetrics');if(!el)return;let first=v.closing.findIndex(x=>x<0);el.innerHTML=`<div class="treasury-metrics"><div><small>Efectivo libre</small><strong>${soles(v.free)}</strong></div><div><small>Después de hoy</small><strong>${soles(v.today)}</strong></div><div><small>Cierre de viernes</small><strong>${soles(v.closing[4])}</strong></div></div><div class="treasury-chart">${cashGraph(v.closing)}</div><div class="treasury-notice ${first>=0||v.free<0?'warn':''}">${!v.valid?'Primero registra el saldo bancario y los fondos comprometidos.':v.free<0?'Los compromisos identificados superan el saldo bancario.':v.today<0?'La disponibilidad después de los pagos de hoy sería insuficiente.':first>=0?'Se proyecta una insuficiencia en '+['lunes','martes','miércoles','jueves','viernes'][first]+'.':'El escenario ingresado no presenta saldo negativo en los cierres proyectados; comprueba fechas y calidad de cobros.'}</div>`;}
function renderSimulator(){const done=MISSION_META.filter(m=>state.sim.completed[m.id]).length;$('#simProgress').textContent=`${done}/5`;state.sim.current=Math.max(0,Math.min(4,state.sim.current||0));renderMission();renderAuditSide();renderExecutive();$('#traceSection').hidden=done<5;if(done>=5)renderTrace();}
function hintBox(ms,hints){if(!ms.hint)return'';return `<div class="hint-box level-${ms.hint}"><strong>${ms.hint===1?'Pista 1':ms.hint===2?'Pista 2':'Criterio de decisión'}</strong><p>${esc(hints[Math.min(ms.hint-1,hints.length-1)])}</p></div>`;}
function hintButtons(ms){return `<div class="hint-actions"><button class="mini-tab" data-hint="1" ${ms.hint>=1?'disabled':''}>Pista 1</button><button class="mini-tab" data-hint="2" ${ms.hint>=2?'disabled':''}>Pista 2</button><button class="mini-tab" data-hint="3" ${ms.hint>=3?'disabled':''}>Mostrar criterio</button></div>`;}
function missionSlide(num,title){const src=`assets/ppt/slide-${num}.jpg`,idx=Math.max(0,Number(num)-1);return `<button class="mission-ppt-cue" data-mission-slide="${src}" data-mission-slide-title="${esc(title)}" type="button"><img src="${src}" alt="${esc(title)}"><span><strong>PPT · ${esc(title)}</strong><small>Ampliar sin recorte</small></span></button><div class="inline-slide-tools compact"><button data-mission-slide-speech="read" data-ppt-index="${idx}">▶ Leer</button><button data-mission-slide-speech="explain" data-ppt-index="${idx}">💡 Explicar</button><button data-speech="pause">Ⅱ</button><button data-speech="resume">↻</button><button data-speech="stop">■</button></div>`;}
function bindMissionSlides(host){host.querySelectorAll('[data-mission-slide]').forEach(b=>b.addEventListener('click',()=>openImage(b.dataset.missionSlide,b.dataset.missionSlideTitle||'Diapositiva')));host.querySelectorAll('[data-mission-slide-speech]').forEach(b=>b.addEventListener('click',()=>speak(RT.ppt[Number(b.dataset.pptIndex)]?.[b.dataset.missionSlideSpeech]||'')));bindSpeechButtons();}
function missionNav(){return `<div class="mission-nav"><button class="btn secondary" data-mission-nav="-1" ${state.sim.current===0?'disabled':''}>← Misión anterior</button><div class="mission-dots">${MISSION_META.map((m,i)=>`<button data-jump-mission="${i}" class="${i===state.sim.current?'active':''} ${state.sim.completed[m.id]?'done':''}" title="${esc(m.title)}">${i+1}</button>`).join('')}</div><button class="btn primary" data-mission-nav="1" ${state.sim.current===4?'disabled':''}>Siguiente misión →</button></div>`;}
function bindMissionNav(host){bindMissionSlides(host);host.querySelectorAll('[data-mission-nav]').forEach(b=>b.addEventListener('click',()=>{state.sim.current=Math.max(0,Math.min(4,state.sim.current+Number(b.dataset.missionNav)));save();playCue('nav');renderSimulator();scrollToTarget('#missionPanel');}));host.querySelectorAll('[data-jump-mission]').forEach(b=>b.addEventListener('click',()=>{state.sim.current=Number(b.dataset.jumpMission);save();playCue('nav');renderSimulator();scrollToTarget('#missionPanel');}));host.querySelectorAll('[data-hint]').forEach(b=>b.addEventListener('click',()=>{const ms=mstate(MISSION_META[state.sim.current].id);ms.hint=Math.max(ms.hint,Number(b.dataset.hint));save();renderMission();playCue('soft');}));}
function classification(id,items,correctFn,heading,subtitle,slide,button){const ms=mstate(id),locked=ms.correct||ms.route||ms.attempts>=2;if(!ms.optionOrders)ms.optionOrders={};let rows=items.map((f,i)=>{const options=f.options||['Mantener en la proyección','Revisar y ajustar antes de decidir'];if(!ms.optionOrders[i])ms.optionOrders[i]=variedStringOrder(options,f.correct,i,'lab');const choices=ms.optionOrders[i].map(ix=>options[ix]);return `<div class="risk-class-row"><div><span>${i+1}</span><p><strong>${esc(f.label)}</strong></p></div><select data-class="${i}" ${locked?'disabled':''}><option value="">Selecciona tratamiento...</option>${choices.map(o=>`<option value="${esc(o)}" ${ms.answers[i]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`;}).join('');let feedback='';if(ms.attempts||ms.route){feedback=`<div class="classification-feedback">${items.map((f,i)=>{const chosen=ms.route?ms.beforeRoute?.[i]:ms.answers[i],ok=chosen===f.correct;return `<div class="${ok?'answer-good':'answer-bad'}"><strong>${ok?'✓':'○'} ${esc(f.label)}</strong><p>Elección: ${esc(chosen||'Sin respuesta')}.<br><strong>Criterio:</strong> ${esc(f.correct)}. ${esc(f.explain)}</p></div>`;}).join('')}</div>`;if(ms.attempts>=2&&!ms.correct&&!ms.route)feedback+=`<div class="route-b"><h3>🧭 Ruta correcta</h3><p>Revisarás las cinco decisiones y la justificación de cada una.</p><button class="btn primary" data-class-route>Aplicar Ruta correcta</button></div>`;}
 return `<article class="mission-card"><p class="eyebrow">${esc(heading)}</p><h2>${esc(subtitle)}</h2><p class="mission-context">Selecciona una alternativa en cada fila. Dispones de dos intentos; después se habilita la Ruta correcta con revisión completa.</p>${missionSlide(slide,subtitle)}<div class="risk-class-grid">${rows}</div>${!locked?`<button class="btn primary" data-check-class>${esc(button)}</button>`:''}${feedback}${hintButtons(ms)}${hintBox(ms,['Observa las fechas efectivas de cobro y pago.','Distingue dinero comprometido del saldo visible.','Una decisión debe estar respaldada en los registros disponibles.'])}${missionNav()}</article>`;
}
function bindClass(id,items){const ms=mstate(id),host=$('#missionPanel');host.querySelectorAll('[data-class]').forEach(b=>b.addEventListener('change',()=>{ms.answers[b.dataset.class]=b.value;save();}));host.querySelector('[data-check-class]')?.addEventListener('click',()=>{if(items.some((_,i)=>!ms.answers[i])){playCue('soft');return;}ms.attempts=Math.min(2,ms.attempts+1);ms.correct=items.every((f,i)=>ms.answers[i]===f.correct);if(ms.correct)state.sim.completed[id]=true;save();playCue(ms.correct?'confirm':'soft');renderSimulator();});host.querySelector('[data-class-route]')?.addEventListener('click',()=>{ms.beforeRoute={...ms.answers};items.forEach((f,i)=>ms.answers[i]=f.correct);ms.route=true;state.sim.completed[id]=true;save();playCue('confirm');renderSimulator();});bindMissionNav(host);}
// LABORATORIO S2: se reutilizan sin reemplazarlos el visor, tarjetas, motores de preguntas y controles V5.
const TASA_MISSION_DEFS=[
 {title:'Interés simple · calcular y explicar',slide:'05',keys:[['P','Capital (S/)'],['i','Tasa mensual (%)'],['n','Número de meses']],desc:'Utiliza el ejemplo original de la PPT, modifica capital, tasa o plazo y analiza el interés acumulado.',video:'video-risk',options:[
 ['El interés se calcula sobre el mismo principal cada mes y aumenta proporcionalmente con el número de períodos.',true,'En interés simple: I = P × i × n. Si las demás condiciones no cambian, los intereses mensuales se mantienen constantes y el acumulado es proporcional al plazo.'],
 ['El interés se calcula sobre el saldo creciente cada mes y aumenta por capitalización de los períodos previos.',false,'Ese procedimiento es de interés compuesto, porque incorpora los intereses anteriores a la base del nuevo período.'],
 ['El interés se calcula descontando cada cuota mensual y disminuye aunque no se hayan definido pagos parciales.',false,'La PPT no informa cuotas ni amortización; introducirlas modifica los supuestos del ejercicio.'],
 ['El interés se calcula sobre el principal inicial, pero el plazo deja de afectar el interés total de la operación.',false,'Si i y P permanecen constantes, el número de períodos multiplica directamente el interés simple.']]},
 {title:'Interés compuesto · capitalización',slide:'06',keys:[['P','Capital (S/)'],['i','Tasa mensual (%)'],['n','Número de meses']],desc:'Observa la evolución mensual del saldo, compara contra el interés simple y explica la diferencia.',audio:'m2',options:[
 ['El saldo aumenta porque los intereses se agregan al capital cada mes y generan nuevos intereses después.',true,'La capitalización suma intereses al saldo: para S/ 5,000 al 3 % mensual durante seis meses, I ≈ S/ 970.26.'],
 ['El saldo aumenta porque el interés de cada mes se calcula siempre sobre los S/ 5,000 del inicio.',false,'Esa es la regla del interés simple, que produciría S/ 900 en el ejemplo base.'],
 ['El saldo aumenta porque se reconocen cuotas pagadas al inicio de cada mes con una tasa anual constante.',false,'La tabla de la PPT no contiene cuotas ni pagos; solo registra capitalización de intereses.'],
 ['El saldo aumenta porque la tasa mensual se modifica automáticamente para compensar cada período pasado.',false,'La tasa del ejemplo sigue siendo 3 % mensual; cambia la base, no el porcentaje.']]},
 {title:'Tasa nominal → efectiva anual',slide:'07',keys:[['TNA','Tasa nominal anual (%)'],['m','Capitalizaciones por año'],['deposit','Depósito (S/)'],['d','Días comerciales para equivalencia']],desc:'Convierte una TNA capitalizable en una TEA y calcula la tasa efectiva de un plazo en días sobre base 360.',video:'video-oac',options:[
 ['Primero se divide la tasa nominal entre los períodos y después se capitaliza para obtener su equivalente anual.',true,'Una TNA del 6 % capitalizable doce veces da 0.5 % mensual y TEA ≈ 6.1678 %.'],
 ['Primero se multiplica la tasa nominal por doce y después se aplica ese total como rendimiento anual efectivo.',false,'Multiplicar por doce una tasa ya anual confunde el significado de la TNA.'],
 ['Primero se mantiene la tasa nominal sin ajustes y después se expresa como efectiva porque el capital no varía.',false,'Con capitalización subanual, TNA y TEA difieren aunque el principal inicial sea constante.'],
 ['Primero se determina el capital final de la deuda y después se resta la TEA al interés acumulado del período.',false,'El monto final no convierte por sí solo TNA en TEA; es necesario usar la periodicidad de capitalización.']]},
 {title:'Escenarios · sensibilidad e interpretación',slide:'08',keys:[['P','Capital (S/)'],['i','Tasa mensual base (%)'],['n','Plazo base (meses)'],['iAlt','Tasa del escenario alternativo (%)'],['nAlt','Meses del escenario alternativo']],desc:'Compara la variación del interés total al cambiar tasas o plazos y argumenta por qué importa para tesorería.',audio:'m4',options:[
 ['Comparar capital, tasa y plazo con el mismo régimen y explicar el efecto de cada cambio en el interés total.',true,'Comparar escenarios exige igualar condiciones o identificar qué variable cambió y cómo afecta el costo.'],
 ['Elegir el menor porcentaje anunciado sin identificar si la capitalización y el plazo coinciden entre alternativas.',false,'Una tasa menor no asegura menor costo si difieren régimen, plazo, unidades o cargos.'],
 ['Tomar la diferencia entre saldos finales como una comisión obligatoria que el banco siempre cobra al cliente.',false,'La diferencia puede proceder de capitalización o plazos; no se debe afirmar que es una comisión.'],
 ['Considerar como cuota abonada el saldo final proyectado aunque el escenario no muestre pagos intermedios pactados.',false,'Un saldo acumulado no indica las cuotas pagadas ni la amortización del capital.']]},
 {title:'Cronograma de cuotas · interpretación',slide:'08',keys:[['amortP','Capital del préstamo (S/)'],['amorti','Tasa mensual (%)'],['amortn','Número de cuotas mensuales']],desc:'Extensión didáctica: genera un cronograma francés de cuotas fijas y distingue interés, amortización y saldo pendiente.',video:'video-crono',options:[
 ['La cuota distribuye intereses y amortización; el saldo pendiente desciende según los pagos programados.',true,'En un cronograma francés cada cuota se divide entre interés y amortización. La PPT original no incluye estos pagos.'],
 ['La cuota representa únicamente intereses capitalizados; el principal continúa aumentando aunque se paguen cuotas.',false,'Eso describe acumulación sin amortización, no un cronograma de pago de capital.'],
 ['La cuota mantiene constante la amortización del capital; el interés también permanece igual en todos los meses.',false,'En el sistema francés la cuota es fija, pero el interés disminuye y la amortización crece.'],
 ['La cuota equivale al interés total acumulado del semestre, sin considerar vencimientos ni capital pendiente.',false,'El interés total acumulado no equivale a una cuota individual del préstamo.']]}
];
const TASA_BASE={P:5000,i:3,n:6,TNA:6,m:12,deposit:10000,d:45,iAlt:4,nAlt:9,amortP:5000,amorti:3,amortn:6};
function tasaInputs(){if(!state.sim.tasaInputs)state.sim.tasaInputs={...TASA_BASE};return state.sim.tasaInputs;}
function tasaNumeric(x,fall=0){const n=Number(x);return Number.isFinite(n)?n:fall;}
function tasaValues(){const x=tasaInputs();return {...x,P:Math.max(0,tasaNumeric(x.P)),i:Math.max(0,tasaNumeric(x.i))/100,n:Math.max(1,Math.min(24,Math.round(tasaNumeric(x.n,6)))),TNA:Math.max(0,tasaNumeric(x.TNA))/100,m:Math.max(1,Math.min(12,Math.round(tasaNumeric(x.m,12)))),deposit:Math.max(0,tasaNumeric(x.deposit)),d:Math.max(1,Math.min(360,Math.round(tasaNumeric(x.d,45)))),iAlt:Math.max(0,tasaNumeric(x.iAlt))/100,nAlt:Math.max(1,Math.min(24,Math.round(tasaNumeric(x.nAlt,9)))),amortP:Math.max(0,tasaNumeric(x.amortP)),amorti:Math.max(0,tasaNumeric(x.amorti))/100,amortn:Math.max(1,Math.min(24,Math.round(tasaNumeric(x.amortn,6))))};}
const tasaMoney=x=>new Intl.NumberFormat('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2}).format(x);
const tasaPercent=x=>(100*x).toFixed(4)+' %';
function tasaCompute(){const v=tasaValues(),I=v.P*v.i*v.n,S=v.P+I,Mc=v.P*Math.pow(1+v.i,v.n),Ic=Mc-v.P,monthly=v.TNA/v.m,tea=Math.pow(1+monthly,v.m)-1,dep=v.deposit*(1+tea),day=Math.pow(1+tea,v.d/360)-1,A=v.amorti===0?v.amortP/v.amortn:v.amortP*v.amorti/(1-Math.pow(1+v.amorti,-v.amortn));return {...v,I,S,Mc,Ic,tea,monthly,dep,day,A};}
function tasaTableSimple(t){let out='<table class="tasa-table"><thead><tr><th>Mes</th><th>Interés simple</th><th>Interés acumulado</th><th>Monto simple</th><th>Monto compuesto</th></tr></thead><tbody>';
for(let k=0;k<=t.n;k++){const amount=t.P*Math.pow(1+t.i,k);out+=`<tr><td>${k}</td><td>${k?tasaMoney(t.P*t.i):'—'}</td><td>${tasaMoney(t.P*t.i*k)}</td><td>${tasaMoney(t.P*(1+t.i*k))}</td><td>${tasaMoney(amount)}</td></tr>`;}
return out+'</tbody></table><p class="tasa-note">Los valores están redondeados solo para visualización; el cálculo interno conserva precisión.</p>';}
function tasaTableAmort(t){let balance=t.amortP,out='<table class="tasa-table"><thead><tr><th>Cuota</th><th>Saldo inicial</th><th>Interés</th><th>Cuota fija*</th><th>Amortización</th><th>Saldo final</th></tr></thead><tbody>';
for(let k=1;k<=t.amortn;k++){const interest=balance*t.amorti,payment=k===t.amortn?balance+interest:t.A,prin=payment-interest;out+=`<tr><td>${k}</td><td>${tasaMoney(balance)}</td><td>${tasaMoney(interest)}</td><td>${tasaMoney(payment)}</td><td>${tasaMoney(prin)}</td><td>${tasaMoney(Math.max(0,balance-prin))}</td></tr>`;balance=Math.max(0,balance-prin);}
return out+'</tbody></table><p class="tasa-note">* La última cuota absorbe el ajuste numérico de cierre. Sin seguros, comisiones ni períodos de gracia.</p>';}
function tasaFormulaInfo(k,t){
 const all={
  1:{manual:'I = P × i × n\nS = P + I',defs:[['I','Interés simple acumulado (S/).'],['P','Principal o capital inicial (S/).'],['i','Tasa mensual en decimal: 3 % = 0.03.'],['n','Número de períodos mensuales.'],['S','Monto final, capital más intereses (S/).']],excel:'=ENTRADAS!B5*ENTRADAS!B6*ENTRADAS!B7',steps:['En ENTRADAS, identifica B5 (capital), B6 (tasa mensual) y B7 (meses).','Escribe = y haz clic en B5; introduce *; haz clic en B6; introduce *; haz clic en B7.','Pulsa Intro. Si cambias una celda amarilla, el interés se actualiza automáticamente.'],extra:'Para un monto con función financiera, puedes usar =VF(ENTRADAS!B6;ENTRADAS!B7;0;-ENTRADAS!B5).',expression:`${t.P}×${t.i}×${t.n}`,calcStep:'MODE → 1 (COMP). Teclea P × i × n =. Ejemplo: 5000 × 0.03 × 6 =.'},
  2:{manual:'S = P × (1 + i)^n\nI = S − P',defs:[['S','Monto final capitalizado (S/).'],['P','Principal o capital inicial (S/).'],['i','Tasa por período, expresada en decimal.'],['n','Número de capitalizaciones.'],['I','Interés compuesto total (S/).']],excel:'=VF(ENTRADAS!B6;ENTRADAS!B7;0;-ENTRADAS!B5)',steps:['Busca ENTRADAS B6 (tasa), B7 (períodos), B5 (capital).','Escribe =VF( y señala B6; escribe ; señala B7; escribe ;0; y finalmente -B5.','Cierra ) y pulsa Intro. El signo negativo del capital permite devolver un monto positivo.'],extra:'Fórmula algebraica equivalente: =ENTRADAS!B5*(1+ENTRADAS!B6)^ENTRADAS!B7.',expression:`${t.P}×(1+${t.i})^${t.n}`,calcStep:'MODE → 1 (COMP). Teclea P × ( 1 + i ) x^□ n =.'},
  3:{manual:'i = TNA / m\nTEA = (1 + TNA/m)^m − 1\ni(d) = (1 + TEA)^(d/360) − 1',defs:[['TNA','Tasa nominal anual expresada en decimal.'],['m','Número de capitalizaciones por año (12 si es mensual).'],['i','Tasa equivalente por período.'],['TEA','Tasa efectiva anual bajo esa capitalización.'],['d','Días del período; año comercial = 360 días.']],excel:'=(1+CONVERSION!B5/CONVERSION!B6)^CONVERSION!B6-1',steps:['En CONVERSION ubica B5 (TNA, decimal) y B6 (capitalizaciones por año).','Escribe =(1+; selecciona B5; escribe /; selecciona B6; cierra ); escribe ^; selecciona B6.','Agrega -1, pulsa Intro y aplica formato porcentaje a la celda.'],extra:'Función TASA para recuperar la tasa mensual de cuotas: =TASA(\'FUNCIONES EXCEL\'!B7;-\'FUNCIONES EXCEL\'!B8;\'FUNCIONES EXCEL\'!B5).',expression:`(1+${t.TNA}÷${t.m})^${t.m}−1`,calcStep:'MODE → 1 (COMP). Teclea ( 1 + TNA ÷ m ) x^□ m − 1 =.'},
  4:{manual:'I(comp.) = P × [(1 + i)^n − 1]\nΔI = I(alternativo) − I(base)',defs:[['P','Principal común de comparación (S/).'],['i','Tasa mensual en decimal para cada escenario.'],['n','Plazo mensual para cada escenario.'],['I','Interés compuesto de un escenario (S/).'],['ΔI','Variación de intereses: alternativo menos base (S/).']],excel:'=ESCENARIOS!F6-ESCENARIOS!E6',steps:['Abre ESCENARIOS: B = capital, C = tasa, D = meses, E = interés simple, F = compuesto.','En E5 escribe =B5*C5*D5 y en F5 escribe =B5*((1+C5)^D5-1).','Copia las fórmulas hacia abajo; en G5 escribe =F5-E5 para comparar.'],extra:'Para dos escenarios compuestos usa =F6-F5 con las filas que quieras comparar.',expression:`${t.P}×((1+${t.iAlt})^${t.nAlt}−1)−${t.P}×((1+${t.i})^${t.n}−1)`,calcStep:'MODE → 1 (COMP). Calcula ambos montos por separado con x^□, y luego réstalos.'},
  5:{manual:'C = P × i / [1 − (1+i)^(−n)]\nInterés por cuota = saldo anterior × i\nAmortización = C − interés',defs:[['C','Cuota periódica (S/); incluye interés y amortización.'],['P','Capital inicial financiado (S/).'],['i','Tasa efectiva por período de pago (decimal).'],['n','Número de cuotas periódicas.'],['saldo','Capital pendiente, base del siguiente interés.']],excel:'=PAGO(CRONOGRAMA!B5;CRONOGRAMA!B6;-CRONOGRAMA!B4)',steps:['En CRONOGRAMA identifica B5 (tasa mensual), B6 (número de cuotas) y B4 (principal).','Escribe =PAGO(, haz clic en B5, escribe ;, haz clic en B6, escribe ;, añade -B4.','Cierra ) y pulsa Intro. En CRONOGRAMA B7 está la misma operación formulada.'],extra:'Para recuperar la tasa a partir de la cuota: =TASA(\'FUNCIONES EXCEL\'!B7;-\'FUNCIONES EXCEL\'!B8;\'FUNCIONES EXCEL\'!B5).',expression:t.amorti===0?`${t.amortP}÷${t.amortn}`:`${t.amortP}×${t.amorti}÷(1−(1+${t.amorti})^(−${t.amortn}))`,calcStep:'MODE → 1 (COMP). Teclea P × i ÷ ( 1 − ( 1 + i ) x^□ ( (−) n ) ) =.'}
 };
 return all[k];
}
function tasaEvalExpression(input){
 const x=String(input).replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replace(/\s/g,'');
 const toks=x.match(/(?:\d+(?:\.\d*)?|\.\d+)|[+\-*/^()]/g)||[];
 if(toks.join('')!==x||toks.length>160)throw Error('Símbolos no admitidos');let pos=0;
 function atom(){const v=toks[pos++];if(v==='('){const n=sum();if(toks[pos++]!==')')throw Error('Cierra paréntesis');return n;}if(!v||!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(v))throw Error('Expresión incompleta');return Number(v);}
 function power(){let v=atom();if(toks[pos]==='^'){pos++;v=Math.pow(v,unary());}return v;}
 function unary(){if(toks[pos]==='-'){pos++;return -unary();}if(toks[pos]==='+'){pos++;return unary();}return power();}
 function mul(){let v=unary();while(toks[pos]==='*'||toks[pos]==='/'){const op=toks[pos++],r=unary();v=op==='*'?v*r:v/r;}return v;}
 function sum(){let v=mul();while(toks[pos]==='+'||toks[pos]==='-'){const op=toks[pos++],r=mul();v=op==='+'?v+r:v-r;}return v;}
 const res=sum();if(pos!==toks.length||!Number.isFinite(res))throw Error('Revisa la operación');return res;
}
function tasaCalcKeypad(){const keys=['MODE','AC','DEL','(',')','7','8','9','÷','xʸ','4','5','6','×','−','1','2','3','+','.','0','(-)','=', 'Cargar ejercicio'];return keys.map(label=>`<button type="button" class="tasa-calc-key ${label==='='?'calc-equals':''} ${label==='Cargar ejercicio'?'calc-load':''}" data-calc-key="${esc(label)}">${esc(label)}</button>`).join('');}
function tasaCalculatorPanel(k,f){return `<div class="tasa-calc-sim"><div class="tasa-calc-top"><strong>Calculadora de práctica</strong><span>Referencia de teclas: Casio fx-991ES PLUS · MODE → 1 (COMP)</span></div><label class="tasa-calc-label" for="tasaCalcDisplay">Expresión</label><input id="tasaCalcDisplay" class="tasa-calc-display" type="text" spellcheck="false" aria-label="Expresión de calculadora" value="" placeholder="Pulsa las teclas o carga el ejercicio"/><div id="tasaCalcAnswer" class="tasa-calc-answer" aria-live="polite">Resultado: —</div><div class="tasa-calc-keys">${tasaCalcKeypad()}</div><p><strong>Teclas orientativas:</strong> ${esc(f.calcStep)}</p><p class="tasa-disclaimer">Simulación educativa, no emulación oficial ni réplica exacta de Casio. Las teclas, menús y secuencias pueden variar según marca, modelo y versión de la calculadora.</p></div>`;}
function tasaBindCalculator(panel,f){let expression='';const display=panel.querySelector('#tasaCalcDisplay'),out=panel.querySelector('#tasaCalcAnswer');const sync=()=>{display.value=expression;out.textContent='Resultado: —';};
 panel.querySelectorAll('[data-calc-key]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.calcKey;if(key==='MODE'){out.textContent='Modo COMP seleccionado (representación didáctica).';return;}if(key==='Cargar ejercicio'){expression=f.expression;sync();return;}if(key==='AC'){expression='';sync();return;}if(key==='DEL'){expression=expression.slice(0,-1);sync();return;}if(key==='='){try{const v=tasaEvalExpression(expression);out.textContent='Resultado: '+new Intl.NumberFormat('es-PE',{maximumFractionDigits:10}).format(v)+(Math.abs(v)<1&&v>=0?' (en decimal, si representa una tasa)':'');}catch(err){out.textContent='Revisa la expresión: '+err.message;}return;}const chunk=key==='xʸ'?'^':key==='(-)'?'−':key;expression+=chunk;sync();}));
 display.addEventListener('input',()=>{expression=display.value;out.textContent='Resultado: —';});
}
function tasaFormulaPanelHTML(mode,k,f){if(mode==='manual')return `<strong>Fórmula matemática y nomenclatura</strong><code>${esc(f.manual.replaceAll('\\n','\n'))}</code><p>Significado de símbolos y unidades:</p><dl class="tasa-variables">${f.defs.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p>La tasa debe estar en el mismo período que el tiempo; la tasa porcentual se convierte a decimal antes de operar.</p>`;
 if(mode==='excel')return `<strong>Construcción de fórmula en Excel (celda por celda)</strong><code>${esc(f.excel)}</code><button type="button" class="btn secondary" data-copy-formula="${esc(f.excel)}">Copiar fórmula algebraica o función Excel</button><ol class="tasa-step-list">${f.steps.map(st=>`<li>${esc(st)}</li>`).join('')}</ol><p class="tasa-excel-extra"><strong>Otra función aplicable:</strong> <code>${esc(f.extra)}</code></p><p>En Excel en español, las funciones financieras habituales incluyen <strong>TASA, PAGO, VF y VA</strong>. Si el programa está en inglés, pueden aparecer como RATE, PMT, FV y PV. El separador de argumentos puede ser ; o , según configuración regional. Más ejemplos en la hoja «FUNCIONES EXCEL».</p>`;
 return `<strong>Calculadora científica interactiva</strong>${tasaCalculatorPanel(k,f)}`;
}
function tasaMetricHTML(k){const t=tasaCompute();let rows='',extra='';
if(k===1){rows=`<div><small>Interés simple acumulado</small><strong>S/ ${tasaMoney(t.I)}</strong></div><div><small>Monto final simple</small><strong>S/ ${tasaMoney(t.S)}</strong></div><div><small>Interés por mes</small><strong>S/ ${tasaMoney(t.P*t.i)}</strong></div>`;extra=tasaTableSimple(t);}
if(k===2){rows=`<div><small>Interés compuesto</small><strong>S/ ${tasaMoney(t.Ic)}</strong></div><div><small>Monto compuesto</small><strong>S/ ${tasaMoney(t.Mc)}</strong></div><div><small>Exceso sobre simple</small><strong>S/ ${tasaMoney(t.Ic-t.I)}</strong></div>`;extra=tasaTableSimple(t);}
if(k===3){rows=`<div><small>Tasa por capitalización</small><strong>${tasaPercent(t.monthly)}</strong></div><div><small>Tasa efectiva anual</small><strong>${tasaPercent(t.tea)}</strong></div><div><small>Monto final del depósito</small><strong>S/ ${tasaMoney(t.dep)}</strong></div>`;extra=`<div class="tasa-insight">Tasa efectiva a ${t.d} días comerciales: <strong>${tasaPercent(t.day)}</strong>. La base de cálculo es 360 días.</div>`;}
if(k===4){const i1=t.P*(Math.pow(1+t.i,t.n)-1),i2=t.P*(Math.pow(1+t.iAlt,t.nAlt)-1);rows=`<div><small>Interés compuesto · escenario base</small><strong>S/ ${tasaMoney(i1)}</strong></div><div><small>Interés compuesto · alternativo</small><strong>S/ ${tasaMoney(i2)}</strong></div><div><small>Variación entre escenarios</small><strong>S/ ${tasaMoney(i2-i1)}</strong></div>`;extra=`<div class="tasa-insight">Base: ${tasaPercent(t.i)} durante ${t.n} meses. Alternativa: ${tasaPercent(t.iAlt)} durante ${t.nAlt} meses. Interpreta qué cambió y por qué: <strong>no confundas este diferencial con una comisión.</strong></div>`;}
if(k===5){rows=`<div><small>Cuota mensual teórica</small><strong>S/ ${tasaMoney(t.A)}</strong></div><div><small>Total estimado de cuotas</small><strong>S/ ${tasaMoney(t.A*t.amortn)}</strong></div><div><small>Interés total aproximado</small><strong>S/ ${tasaMoney(t.A*t.amortn-t.amortP)}</strong></div>`;extra=`<div class="tasa-insight"><strong>Extensión didáctica.</strong> La PPT original NO incorpora un sistema de amortización. Se supone sistema francés con cuota fija mensual.</div>${tasaTableAmort(t)}`;}
return `<div class="tasa-results">${rows}</div>${extra}`;}
function renderTasaMetrics(){const host=$('#tasaLiveResults');if(host)host.innerHTML=tasaMetricHTML(state.sim.current+1);}
function renderTasaMission(k){const m=TASA_MISSION_DEFS[k-1],t=tasaInputs(),ms=mstate('m'+k),f=tasaFormulaInfo(k,tasaCompute());
 const fields=m.keys.map(([id,label])=>{const isPeriod=['n','nAlt','m','amortn','d'].includes(id);return `<label>${esc(label)}<input data-tasa-input="${id}" type="number" min="${isPeriod?1:0}" ${isPeriod?'max="360" step="1"':'step="0.01"'} inputmode="decimal" value="${esc(t[id])}"></label>`;}).join('');
 let explanation=k===1?'El interés simple utiliza la misma base para cada período.':k===2?'En el compuesto, el saldo de cierre pasa a ser base del siguiente período.':k===3?'Convierte períodos antes de comparar; en días se aplica la equivalencia efectiva con 360.':k===4?'Separa los efectos de tasa y plazo; no atribuyas una diferencia a costos no informados.':'Una amortización reduce el saldo pendiente; el interés capitalizado sin pago hace lo contrario.';
 $('#missionPanel').innerHTML=`<article class="mission-card"><p class="eyebrow">Misión ${k} · cálculo e interpretación</p><h2>${esc(m.title)}</h2><p class="mission-context">${esc(m.desc)}</p>${missionSlide(m.slide,m.title)}${m.video?shortMediaCue(m.video):''}${m.audio?audioCue(m.audio):''}<div class="tasa-lab">
  <div class="tasa-form-title"><h3>Calculadora interactiva</h3><button class="btn secondary" type="button" data-tasa-autofill>✦ Autorrellenar ejemplo</button></div><div class="tasa-inputs">${fields}</div>
  <div id="tasaLiveResults" aria-live="polite">${tasaMetricHTML(k)}</div>
  <div class="tasa-formula-controls"><button type="button" class="btn secondary" data-tasa-formula="manual">ƒx Fórmula manual</button><button type="button" class="btn secondary" data-tasa-formula="excel">▦ Fórmula para Excel</button><button type="button" class="btn secondary" data-tasa-formula="calculator">⌗ Calculadora científica</button></div>
  <div class="tasa-formula-panel" id="tasaFormulaPanel" hidden></div>
  <div class="tasa-excel-cta"><a href="recursos/documentos/EXCEL_LABORATORIO_TESORERIA_SESION_2.xlsx" download class="btn secondary">↓ Descargar Excel con fórmulas</a><span>Los valores de esta calculadora no alteran automáticamente el archivo descargable; puedes introducir allí los mismos datos.</span></div>
 </div><div class="tasa-decision" id="tasaDecision">${renderSingleDecision('m'+k,'Interpretación razonada','Analiza los resultados obtenidos y elige la conclusión financieramente correcta.',m.options,ms)}</div>${hintButtons(ms)}${hintBox(ms,[explanation,'Verifica capital, unidad temporal, régimen de cálculo y significado del resultado.','Distingue interés, monto acumulado y cuota pagada antes de elegir.'])}${missionNav()}</article>`;
 const host=$('#missionPanel');host.querySelectorAll('[data-tasa-input]').forEach(e=>e.addEventListener('input',()=>{const id=e.dataset.tasaInput,value=e.value;const n=parseFloat(value);if(value==='')return;if(Number.isFinite(n)&&n>=0){t[id]=n;save();renderTasaMetrics();renderAuditSide();renderExecutive();}}));
 host.querySelector('[data-tasa-autofill]')?.addEventListener('click',()=>{for(const [id] of m.keys)t[id]=TASA_BASE[id];save();renderTasaMission(k);playCue('confirm');});
 host.querySelectorAll('[data-tasa-formula]').forEach(btn=>btn.addEventListener('click',()=>{const mode=btn.dataset.tasaFormula,p=host.querySelector('#tasaFormulaPanel'),f=tasaFormulaInfo(k,tasaCompute());p.hidden=false;p.innerHTML=tasaFormulaPanelHTML(mode,k,f);if(mode==='calculator')tasaBindCalculator(p,f);p.querySelector('[data-copy-formula]')?.addEventListener('click',async b=>{const content=b.dataset.copyFormula;try{await navigator.clipboard.writeText(content);b.textContent='✓ Fórmula copiada';}catch(err){const a=document.createElement('textarea');a.value=content;document.body.append(a);a.select();document.execCommand('copy');a.remove();b.textContent='✓ Fórmula copiada';}});p.scrollIntoView({block:'nearest',behavior:'smooth'}); }));
 bindSingle('m'+k,m.options);bindSessionMedia(host);
}

function renderM1(){renderTasaMission(1);}
function renderCashFields(){const l=ledger();return `<section class="treasury-ledger"><h3>Simulador de cinco días · datos de práctica</h3><div class="treasury-autofill-row"><button class="btn secondary treasury-autofill-btn" type="button" data-autofill-ledger>✦ Autorrellenar ejemplo</button><p>Datos ficticios y editables; puedes revisar cada cifra.</p></div><p>Introduce importes de entrenamiento. <strong>No proceden de la PPT ni describen a una empresa real.</strong> Puedes modificar los valores y observar el cambio inmediatamente.</p><div class="treasury-entry-grid">${[['bank','Saldo bancario'],['reserved','Fondos comprometidos'],['todayIn','Cobros de hoy'],['todayOut','Pagos de hoy']].map(([key,label])=>`<label>${label}<input type="number" min="0" step="0.01" inputmode="decimal" data-ledger="${key}" value="${esc(l[key])}" placeholder="Importe en S/"></label>`).join('')}</div><div class="treasury-ledger-scroll"><table><thead><tr><th>Jornada</th>${['Lun','Mar','Mié','Jue','Vie'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${[['inputs','Cobros previstos'],['outputs','Pagos previstos']].map(([key,label])=>`<tr><th>${label}</th>${l[key].map((val,i)=>`<td><input type="number" min="0" step="0.01" inputmode="decimal" data-flow-key="${key}" data-flow-index="${i}" value="${esc(val)}" aria-label="${label} día ${i+1}" placeholder="S/"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div id="cashLiveMetrics" aria-live="polite"></div></section>`;}
function renderSingleDecision(id,title,prompt,options,ms){const locked=ms.correct||ms.route||ms.attempts>=2;if(!ms.order)ms.order=variedOrder(options,Number(id.slice(1))-1,'lab');const labels=ms.order.map((orig,pos)=>{const x=options[orig];return `<button class="option-button ${ms.selected===orig?'selected':''} ${ms.attempts>=2&&!ms.correct&&x[1]?'correct-reveal':''}" data-lab-choice="${orig}" ${locked?'disabled':''}><strong>${'ABCD'[pos]}.</strong><span>${esc(x[0])}</span></button>`;}).join('');let fb='';if(ms.correct){fb=`<div class="feedback success"><strong>Respuesta correcta y fundamentada.</strong> ${esc(options[ms.selected][2])}</div>${feedbackCards([{label:'Cálculo e interpretación',text:'Contrasta el resultado del simulador con la fórmula utilizada; expresa su unidad y qué representa: interés, monto, TEA o cuota.'},{label:'Condiciones del ejercicio',text:'Año comercial de 360 días. Los ejercicios no incluyen gastos ni contratos reales.'}])}${optionRationale(options)}`;}else if(ms.attempts===1){fb=`<div class="feedback error"><strong>Primer intento: revisa la lógica, no solo el resultado.</strong> ${esc(options[ms.selected][2])}</div>${feedbackCards([{label:'Pista conceptual',text:'Comprueba si el saldo se mantiene constante, se capitaliza o disminuye por amortización.'},{label:'Antes del segundo intento',text:'Identifica el período de tasa, la fórmula y el significado financiero del dato que estás calculando.'}])}`;}else if(ms.attempts>=2&&!ms.route){const co=options.find(x=>x[1]);fb=`<div class="feedback error"><strong>Segundo intento: se activa Ruta correcta.</strong> ${esc(options[ms.selected][2])}</div><div class="route-b"><h3>🧭 Ruta correcta</h3><ol><li>Identifica capital, tasa y unidad temporal del ejercicio.</li><li>Selecciona la fórmula adecuada al método de interés o cronograma.</li><li>Valida el número obtenido y explica qué representa.</li></ol><p><strong>Decisión fundamentada:</strong> ${esc(co[0])}. ${esc(co[2])}</p>${optionRationale(options)}<button class="btn primary" data-lab-route>Completar Ruta correcta</button></div>`;}else if(ms.route){fb=`<div class="feedback success"><strong>Ruta correcta revisada.</strong> ${esc(options[ms.selected][2])}</div>${optionRationale(options)}`;}return `<h3>${esc(title)}</h3><p>${esc(prompt)}</p><div class="question-options">${labels}</div>${!locked?`<button class="btn primary" data-lab-check ${ms.selected===null?'disabled':''}>Comprobar interpretación</button>`:''}${fb}`;} 
function bindSingle(id,options){const ms=mstate(id),host=$('#missionPanel');host.querySelectorAll('[data-lab-choice]').forEach(b=>b.addEventListener('click',()=>{ms.selected=Number(b.dataset.labChoice);save();playCue('select');renderSimulator();}));host.querySelector('[data-lab-check]')?.addEventListener('click',()=>{ms.attempts=Math.min(2,ms.attempts+1);ms.correct=!!options[ms.selected][1];if(ms.correct)state.sim.completed[id]=true;save();playCue(ms.correct?'confirm':'soft');renderSimulator();});host.querySelector('[data-lab-route]')?.addEventListener('click',()=>{ms.selected=options.findIndex(x=>x[1]);ms.route=true;state.sim.completed[id]=true;save();playCue('confirm');renderSimulator();});bindMissionNav(host);}
function renderM2(){renderTasaMission(2);}
function renderM3(){renderTasaMission(3);}
function editorText(){const initial=DATA.simulator.editorSections,b=state.sim.builder.plan||(state.sim.builder.plan={});return initial.map((x,i)=>({heading:x.heading,paragraph:typeof b[i]==='string'?b[i]:x.paragraph}));}
function renderTreasuryEditor(){const sections=editorText();return `<section id="informeMision4" class="mission-card treasury-editor"><p class="eyebrow">Documento profesional · editable</p><h2>Plan operativo de tesorería</h2><p>Elabora y descarga un plan con seis apartados. Los textos modelo son formativos; incorpora exclusivamente datos verificados o explícitamente hipotéticos.</p><div class="audit-document-list">${sections.map((s,i)=>`<div class="interpretation-question audit-document-field"><label for="treasury-plan-${i}"><strong>${esc(s.heading)}</strong></label><textarea data-doc-section="${i}" id="treasury-plan-${i}" rows="5">${esc(s.paragraph)}</textarea></div>`).join('')}</div><div class="report-actions"><button class="btn primary" data-preview-editor>▤ Vista previa completa</button><button class="btn secondary" data-export-docx>↓ Descargar Word editable</button><button class="btn secondary" data-export-csv>↓ Descargar CSV</button><button class="btn secondary" data-print-editor>⎙ Imprimir / PDF</button></div><div class="detail-box" data-report-preview hidden></div></section>`;}
function bindEditor(){const host=$('#informeMision4');if(!host)return;const b=state.sim.builder.plan||(state.sim.builder.plan={});host.querySelectorAll('[data-doc-section]').forEach(el=>el.addEventListener('input',()=>{b[Number(el.dataset.docSection)]=el.value;save();}));const entries=()=>editorText();host.querySelector('[data-preview-editor]')?.addEventListener('click',()=>{const p=host.querySelector('[data-report-preview]');p.innerHTML=entries().map(x=>`<h4>${esc(x.heading)}</h4><p style="white-space:pre-wrap">${esc(x.paragraph)}</p>`).join('');p.hidden=false;});host.querySelector('[data-export-docx]')?.addEventListener('click',()=>window.AUD14_EXPORT?.exportDocx(entries(),'Plan_Operativo_Tesoreria_Sesion_2.docx'));host.querySelector('[data-export-csv]')?.addEventListener('click',()=>window.AUD14_EXPORT?.exportCSV([['Apartado','Desarrollo'],...entries().map(x=>[x.heading,x.paragraph])],'Plan_Operativo_Tesoreria_Sesion_2.csv'));host.querySelector('[data-print-editor]')?.addEventListener('click',()=>{const w=window.open('','_blank');if(!w)return;w.document.write(`<html><head><meta charset="utf-8"><title>Plan de Tesorería</title><style>body{font:12pt/1.5 Arial;margin:18mm;color:#17324c}h1,h2{color:#073b90}h2{font-size:14pt;margin-top:22pt}p{white-space:pre-wrap}@page{size:A4;margin:16mm}</style></head><body><h1>Plan operativo de tesorería · Sesión 2</h1>${entries().map(x=>`<h2>${esc(x.heading)}</h2><p>${esc(x.paragraph)}</p>`).join('')}<p>Material educativo, no reporte de empresa real.</p></body></html>`);w.document.close();w.print();});}
function renderM4(){renderTasaMission(4);}
function renderM5(){renderTasaMission(5);}
function renderMission(){const id=MISSION_META[state.sim.current].id;if(id==='m1')renderM1();else if(id==='m2')renderM2();else if(id==='m3')renderM3();else if(id==='m4')renderM4();else renderM5();}
function renderAuditSide(){const host=$('#auditSidePanel');if(!host)return;const t=tasaCompute(),done=MISSION_META.filter(x=>state.sim.completed[x.id]).length;host.innerHTML=`<p class="eyebrow">Panel de cálculos · IPN</p><div class="solidity ${done>=5?'green':done>=2?'amber':'red'}"><span></span><div><strong>${done>=5?'Cálculos revisados':done>=2?'En desarrollo':'Por iniciar'}</strong><small>${done}/5 misiones</small></div></div><div class="treasury-aside-metric"><small>Interés simple</small><strong>S/ ${tasaMoney(t.I)}</strong></div><div class="treasury-aside-metric"><small>Interés compuesto</small><strong>S/ ${tasaMoney(t.Ic)}</strong></div><div class="treasury-aside-metric"><small>TEA nominal capitalizada</small><strong>${tasaPercent(t.tea)}</strong></div><p class="solidity-note">Datos base PPT; escenarios adicionales son didácticos y editables. Año comercial: 360 días.</p><div class="side-steps">${MISSION_META.map((m,i)=>`<button data-jump-side="${i}" class="${i===state.sim.current?'active':''} ${state.sim.completed[m.id]?'done':''}"><span>${i+1}</span><div><strong>${esc(m.short)}</strong><small>${state.sim.completed[m.id]?'Revisada':i===state.sim.current?'Actual':'Pendiente'}</small></div></button>`).join('')}</div>`;host.querySelectorAll('[data-jump-side]').forEach(b=>b.addEventListener('click',()=>{state.sim.current=Number(b.dataset.jumpSide);save();renderSimulator();scrollToTarget('#missionPanel');}));} 
function renderTrace(){const a=[['Capital','Monto y moneda'],['Régimen','Simple o compuesto'],['Conversión','TNA, TEA y 360 días'],['Decisión','Sensibilidad'],['Cronograma','Cuotas y amortización']];$('#traceChain').innerHTML=a.map((x,i)=>`<button class="trace-node trace-done"><span>✓</span><strong>${x[0]}</strong><small>${x[1]}</small></button>${i<a.length-1?'<i>→</i>':''}`).join('');} 
function renderExecutive(){const done=MISSION_META.filter(x=>state.sim.completed[x.id]).length,t=tasaCompute();$('#simExecutiveReport').innerHTML=`<div class="report-placeholder"><strong>${done>=5?'Laboratorio completado':'Resumen de decisiones en formación'}</strong><span>${done}/5 misiones. Interés simple: S/ ${tasaMoney(t.I)} · compuesto: S/ ${tasaMoney(t.Ic)} · TEA: ${tasaPercent(t.tea)}. Los ejemplos de amortización francesa son una extensión didáctica del artículo.</span></div>`;} 
function renderCase(){const host=$('#caseBody');host.innerHTML=`<div class="case-summary"><button class="case-ppt-cue" data-case-slide="assets/ppt/slide-05.jpg"><img src="assets/ppt/slide-05.jpg" alt="Interés simple"><span><strong>PPT · Interés simple</strong><small>Ampliar</small></span></button><p>${esc(DATA.simulator.caseText)}</p><h3>Supuestos de la sesión</h3><ul>${DATA.simulator.facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="micro-warning">Los escenarios distintos de los ejemplos de la PPT son simulaciones didácticas. El cronograma francés no figura en la presentación original.</p></div>`;host.querySelector('[data-case-slide]')?.addEventListener('click',()=>openImage('assets/ppt/slide-05.jpg','Interés simple'));} 
function quizAns(qid){if(!state.quiz.answers[qid]){const seq=Math.max(0,state.quiz.questionIds.indexOf(qid));state.quiz.answers[qid]={selected:null,attempts:0,correct:false,route:false,order:variedOrder(DATA.quiz[qid].o,seq,'quiz')};}return state.quiz.answers[qid];}
function renderQuiz(){if(!state.quiz.questionIds?.length){state.quiz.questionIds=shuffle(DATA.quiz.length).slice(0,6);state.quiz.current=0;}const ids=state.quiz.questionIds,idx=state.quiz.current,qid=ids[idx],q=DATA.quiz[qid],a=quizAns(qid),locked=a.correct||a.route||a.attempts>=2,reveal=a.attempts>=2&&!a.correct;const opts=a.order.map((orig,pos)=>{const it=q.o[orig],sel=a.selected===orig,ok=!!it[1],cls=['option-button',sel?'selected':'',reveal&&ok?'correct-reveal':'',reveal&&sel&&!ok?'wrong-reveal':''].filter(Boolean).join(' ');return `<button class="${cls}" data-quiz-opt="${orig}" ${locked?'disabled':''}><strong>${String.fromCharCode(65+pos)}.</strong><span>${esc(it[0])}</span></button>`;}).join('');let fb='';if(a.correct){fb=`<div class="feedback success"><strong>Correcto: ahora profundicemos.</strong> ${esc(q.correct)}</div>${feedbackCards([{label:'Aplicación a la tesorería',text:q.apply},{label:'Límite del estudio',text:q.limit},{label:'Por qué importa',text:'Una comparación financiera sustentada exige tasa y períodos compatibles, régimen definido y lectura correcta del resultado.'},{label:'Regla transferible',text:q.route[q.route.length-1]}])}${optionRationale(q.o)}`;}else if(a.attempts===1){fb=`<div class="feedback error"><strong>Primer intento: revisa el régimen, la periodicidad y el significado financiero del resultado.</strong> ${esc(q.o[a.selected]?.[2]||q.wrong)}</div>${feedbackCards([{label:'Pista',text:q.route[0]},{label:'Qué revisar',text:q.route[1]||q.apply},{label:'Consecuencia de equivocarse',text:q.limit},{label:'Antes del segundo intento',text:'Identifica principal, tasa, plazo, capitalización y si el número corresponde a interés, monto o cuota.'}])}`;}else if(a.attempts>=2&&!a.route){const correct=q.o.find(x=>x[1]);fb=`<div class="feedback error"><strong>Segundo intento: activamos Ruta correcta.</strong> ${esc(q.o[a.selected]?.[2]||q.wrong)} La alternativa correcta queda resaltada.</div>${feedbackCards([{label:'Criterio',text:q.correct},{label:'Aplicación',text:q.apply},{label:'Límite',text:q.limit},{label:'Qué debes evitar',text:'Comparar tasas o saldos sin conocer sus períodos y métodos de cálculo.'}])}<div class="route-b"><h3>🧭 Ruta correcta guiada</h3><ol>${q.route.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><strong>Respuesta sustentada:</strong> ${esc(correct[0])}</p><div class="classification-feedback">${q.o.filter(o=>!o[1]).map(o=>`<div class="answer-bad"><strong>Por qué esta alternativa no corresponde</strong><p>${esc(o[2])}</p></div>`).join('')}</div><button class="btn primary" data-quiz-route>Finalizar Ruta B</button></div>`;}else if(a.route){const correct=q.o.find(x=>x[1]);fb=`<div class="feedback success"><strong>Ruta correcta revisada.</strong> La opción resaltada aplica el régimen de interés y la periodicidad del caso.</div>${feedbackCards([{label:'Respuesta',text:correct[0]},{label:'Por qué',text:q.correct},{label:'Aplicación',text:q.apply},{label:'Límite',text:q.limit}])}${optionRationale(q.o)}`;}const resolved=a.correct||a.route;$('#quizShell').innerHTML=`<div class="quiz-meta"><span>Pregunta ${idx+1} de 6</span><span>Intentos: ${Math.min(a.attempts,2)}/2</span></div><h2>${esc(q.q)}</h2><div class="question-options">${opts}</div>${!locked?`<button class="btn primary" data-check-quiz ${a.selected===null?'disabled':''}>Comprobar</button>`:''}${fb}<div class="quiz-nav"><button class="btn secondary" data-quiz-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><button class="btn primary" data-quiz-nav="1" ${(!resolved||idx===5)?'disabled':''}>Siguiente →</button></div>`;const host=$('#quizShell');host.querySelectorAll('[data-quiz-opt]').forEach(b=>b.addEventListener('click',()=>{a.selected=Number(b.dataset.quizOpt);save();playCue('select');renderQuiz();}));host.querySelector('[data-check-quiz]')?.addEventListener('click',()=>{a.attempts=Math.min(2,a.attempts+1);a.correct=!!q.o[a.selected][1];save();playCue(a.correct?'confirm':'soft');renderQuiz();});host.querySelector('[data-quiz-route]')?.addEventListener('click',()=>{a.selected=q.o.findIndex(x=>x[1]);a.route=true;save();playCue('confirm');renderQuiz();});host.querySelectorAll('[data-quiz-nav]').forEach(b=>b.addEventListener('click',()=>{state.quiz.current=Math.max(0,Math.min(5,state.quiz.current+Number(b.dataset.quizNav)));save();playCue('nav');renderQuiz();setTimeout(()=>scrollToTarget('#quizShell'),30);}));const done=ids.filter(id=>{const x=quizAns(id);return x.correct||x.route;}).length;$('#quizProgress').textContent=`${done}/6`;}

// Recursos

// Controles comunes de lectura de recursos.
function speechControls(){return `<div class="speech-controls"><button data-resource-speech="read">▶ Leer</button><button data-resource-speech="explain">💡 Explicar</button><button data-speech="pause">Ⅱ Pausar</button><button data-speech="resume">↻ Continuar</button><button data-speech="stop">■ Detener</button></div>`;}
function renderResources(){
  const host=$('#resourceGrid');if(!host)return;
  host.innerHTML=DATA.resources.map(r=>`<article class="resource-card">
    <button class="resource-thumb" type="button" data-resource="${esc(r.id)}" aria-label="${esc(r.action||'Abrir recurso')}: ${esc(r.title)}"><img src="${esc(r.thumb)}" alt=""></button>
    <p class="eyebrow">${esc(r.type)}</p><h2>${esc(r.title)}</h2><p>${esc(r.desc)}</p>
    <button class="btn secondary" type="button" data-resource="${esc(r.id)}">${esc(r.action||'Abrir recurso')}</button>
  </article>`).join('');
  host.querySelectorAll('[data-resource]').forEach(b=>b.addEventListener('click',()=>{playCue('nav');openResource(b.dataset.resource);}));
}
const VIDEO_MAP={
 'video-main':{src:'recursos/media/video_principal.mp4',title:'Conversión de Tasas y Cronogramas · Video principal'},
 'video-risk':{src:'recursos/media/video_corto_1.mp4',title:'Interés simple y compuesto'},
 'video-oac':{src:'recursos/media/video_corto_2.mp4',title:'Tasa nominal y efectiva'},
 'video-crono':{src:'recursos/media/video_corto_3.mp4',title:'Interpretación de cronogramas'}
};
function openResource(id){const r=DATA.resources.find(x=>x.id===id);if(!r)return;if(VIDEO_MAP[id]){openFloatingVideo(id);return;}if(id==='excel'){const a=document.createElement('a');a.href='recursos/documentos/EXCEL_LABORATORIO_TESORERIA_SESION_2.xlsx';a.download='EXCEL_LABORATORIO_TESORERIA_SESION_2.xlsx';a.click();return;}$('#resourceModal')?.classList.toggle('ppt-viewer-mode',id==='ppt');resourceContext={id,index:0,infoIndex:0};$('#resourceType').textContent=r.type;$('#resourceTitle').textContent=r.title;renderResourceContent();openDialog('resourceModal');if(id==='ppt'){/* El diálogo ocupa todo el viewport incluso si el navegador deniega Fullscreen API. */const panel=$('#resourceShell');if(document.fullscreenEnabled&&panel?.requestFullscreen){panel.requestFullscreen({navigationUI:'hide'}).catch(()=>{/* Respaldo visual CSS sin bandas */});}}}
function renderResourceContent(){const c=resourceContext,r=DATA.resources.find(x=>x.id===c.id),body=$('#resourceBody'),foot=$('#resourceFooter');body.className='resource-body';const vmap=Object.fromEntries(Object.entries(VIDEO_MAP).map(([k,v])=>[k,v.src]));if(vmap[r.id]){body.classList.add('video-body');body.innerHTML=`<div class="media-stage landscape"><video controls preload="auto" playsinline><source src="${vmap[r.id]}" type="video/mp4"></video></div>`;foot.innerHTML=`<a class="btn secondary" href="${vmap[r.id]}" target="_blank">↗ Abrir video completo</a>`;return;}if(r.id==='audio'){const src='recursos/media/podcast.m4a';body.classList.add('audio-body');body.innerHTML=`<div class="audio-resource"><div class="audio-art"><img src="assets/thumbs/audio.jpg" alt="Podcast de Gestión de Tesorería"></div><audio id="mainAudioResource" controls preload="metadata"><source src="${src}" type="audio/mp4"></audio><p>Podcast completo original: duración aproximada de 22 minutos. En las tarjetas hay fragmentos de estudio de 36 segundos.</p></div>`;foot.innerHTML=`<div class="speech-controls"><button data-audio-act="play">▶ Reproducir</button><button data-audio-act="pause">Ⅱ Pausar</button><button data-audio-act="resume">↻ Continuar</button><button data-audio-act="stop">■ Detener</button><button data-audio-act="explain">💡 Explicar</button></div><a class="btn ghost" href="${src}" target="_blank">↗ Abrir audio completo</a>`;bindAudio();return;}if(r.id==='infographic'){const src='recursos/imagenes/infografia.png';body.classList.add('fit-body');body.innerHTML=`<div class="fit-stage"><img src="${src}" alt="${esc(r.title)}"></div>`;foot.innerHTML=`${speechControls()}<a class="btn ghost" href="${src}" target="_blank">↗ Abrir archivo completo</a>`;bindResourceSpeech();return;}if(r.id==='ppt'){const total=9,idx=c.index;body.className='resource-body ppt-body';body.innerHTML=`<div class="ppt-stage"><img src="assets/ppt/slide-${String(idx+1).padStart(2,'0')}.jpg" alt="Diapositiva ${idx+1} de ${total}"></div>`;foot.innerHTML=`<div class="resource-nav"><button data-res-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><strong>Diapositiva ${idx+1} / ${total}</strong><button data-res-nav="1" ${idx===total-1?'disabled':''}>Siguiente →</button></div>${speechControls()}<a class="btn ghost" href="recursos/documentos/SESION_2_ASISTENTE_DE_TESORERIA.pptx" target="_blank">↗ Abrir archivo completo</a>`;bindResourceNav(total);bindResourceSpeech();return;}if(r.id==='pdf'){const total=9,idx=c.index;body.className='resource-body pdf-scroll-body';body.innerHTML=`<div class="pdf-scroller" tabindex="0"><div class="pdf-stack"><div class="pdf-page"><img src="assets/pdf/page-${String(idx+1).padStart(2,'0')}.png" alt="Página ${idx+1} de ${total}"></div></div></div>`;foot.innerHTML=`<div class="resource-nav"><button data-res-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><strong>Página ${idx+1} / ${total}</strong><button data-res-nav="1" ${idx===total-1?'disabled':''}>Siguiente →</button></div>${speechControls()}<a class="btn ghost" href="recursos/documentos/Articulo_Sesion_2_Tesoreria.pdf" target="_blank">↗ Abrir artículo completo</a>`;bindResourceNav(total);bindResourceSpeech();return;}}
function bindAudio(){const a=$('#mainAudioResource');$$('[data-audio-act]').forEach(b=>b.addEventListener('click',()=>{const x=b.dataset.audioAct;if(x==='play'||x==='resume')a?.play();else if(x==='pause')a?.pause();else if(x==='stop'&&a){a.pause();a.currentTime=0;}else if(x==='explain')speak('Este podcast desarrolla las diferencias entre interés simple, compuesto y tasas de interés. Escucha y compara los resultados.');}));}
function bindResourceNav(total){$$('[data-res-nav]').forEach(b=>b.addEventListener('click',()=>{resourceContext.index=Math.max(0,Math.min(total-1,resourceContext.index+Number(b.dataset.resNav)));stopSpeech();renderResourceContent();}));}
function resourceText(mode){const c=resourceContext;if(!c)return'';if(c.id==='ppt')return RT.ppt[c.index]?.[mode]||'';if(c.id==='pdf')return RT.pdf[c.index]?.[mode]||'';if(c.id==='infographic')return RT.infographic[0]?.[mode]||'';return'';}
function bindResourceSpeech(){$$('[data-resource-speech]').forEach(b=>b.addEventListener('click',()=>speak(resourceText(b.dataset.resourceSpeech))));bindSpeechButtons();}
let _pptProjectionOwnFullscreen = false;
function openImage(src,alt){
  const img=$('#imageModalImg'),d=$('#imageModal');img.src=src;img.alt=alt||'';
  // El visor de diapositivas de las tarjetas y la portada es imageModal,
  // no resourceModal. Se preserva el motor openImage de la plantilla IBP.
  const isPptSlide = /^assets\/ppt\/slide-\d+\.(jpg|jpeg|png|webp)$/i.test(src);
  d.classList.toggle('ppt-slide-projection',isPptSlide);
  const concept=$('#conceptModal'),area=$('#conceptReadArea'),body=$('#conceptModalBody');
  imageReturnContext=concept?.open?{dialog:'conceptModal',areaTop:area?.scrollTop||0,bodyTop:body?.scrollTop||0}:null;
  if(imageReturnContext){
    try{if(!d.open)d.showModal();document.body.classList.add('dialog-open');d.style.pointerEvents='auto';d.querySelector('.image-shell').style.pointerEvents='auto';}
    catch(e){d.setAttribute('open','');d.style.display='grid';}
  }else openDialog('imageModal');
  // Una pulsación real del estudiante permite pedir pantalla completa
  // de Chromium aun al abrir index.html mediante file://.
  // Sin permiso, la proyección visual ocupa igualmente toda la ventana.
  if(isPptSlide && !document.fullscreenElement && document.fullscreenEnabled){
    try{
      const result=d.requestFullscreen({navigationUI:'hide'});
      if(result && typeof result.then==='function')result.then(()=>{
        _pptProjectionOwnFullscreen=true;
      }).catch(()=>{_pptProjectionOwnFullscreen=false;});
    }catch(e){_pptProjectionOwnFullscreen=false;}
  }
}
function restoreAfterImage(){
  if(!imageReturnContext)return;const ctx=imageReturnContext;imageReturnContext=null;
  requestAnimationFrame(()=>{const area=$('#conceptReadArea'),body=$('#conceptModalBody');if(area)area.scrollTop=ctx.areaTop;if(body)body.scrollTop=ctx.bodyTop;$('#conceptModal')?.focus?.();});
}
function openShort(which){openResource(which==='local'?'video-crono':'video-risk');}
function renderReport(){renderClosingIntro();const cDone=DATA.concepts.filter(c=>{const s=conceptState(c);return s.correct||s.route;}).length,sDone=MISSION_META.filter(m=>state.sim.completed[m.id]).length,qDone=state.quiz.questionIds.filter(id=>{const a=quizAns(id);return a.correct||a.route;}).length;$('#reportStats').innerHTML=`<div class="stat-grid"><div><span>Tarjetas</span><strong>${cDone}/6</strong></div><div><span>Laboratorio</span><strong>${sDone}/5</strong></div><div><span>Excel formulado</span><strong>Disponible</strong></div><div><span>Comprobación</span><strong>${qDone}/6</strong></div></div>`;$('#reflection').value=state.reflection||'';} 
function reportText(){const t=tasaCompute();return `Instituto Peruano de Negocios · Asistente de Tesorería · Sesión 2
Conversión de Tasas y Cronogramas de Pagos (laboratorio didáctico)
Conceptos: ${DATA.concepts.filter(c=>{const s=conceptState(c);return s.correct||s.route;}).length}/6
Misiones: ${MISSION_META.filter(m=>state.sim.completed[m.id]).length}/5
Comprobación: ${state.quiz.questionIds.filter(id=>{const a=quizAns(id);return a.correct||a.route;}).length}/6
Interés simple: S/ ${tasaMoney(t.I)}
Interés compuesto: S/ ${tasaMoney(t.Ic)}
TEA: ${tasaPercent(t.tea)}
Convención del curso: año comercial 360 días.
Cronograma francés: extensión didáctica, no contenido de la PPT.
Reflexión: ${state.reflection||'(pendiente)'}`;} 
function ensureFloatingHost(){
  const box=$('#floatingPlayer');
  if(!box)return null;
  const dialogs=$$('dialog[open]').filter(d=>d.id==='conceptModal'||d.id==='caseModal');
  const topDialog=dialogs.length?dialogs[dialogs.length-1]:null;
  const host=topDialog||document.fullscreenElement||$('.app-shell')||document.body;
  if(host&&box.parentElement!==host)host.appendChild(box);
  return box;
}
function clampFloatingPosition(){
  const box=$('#floatingPlayer');if(!box||box.hidden)return;
  const r=box.getBoundingClientRect();
  let left=r.left,top=r.top,changed=false;
  if(r.right>window.innerWidth-8){left=Math.max(8,window.innerWidth-r.width-8);changed=true;}
  if(r.left<8){left=8;changed=true;}
  if(r.bottom>window.innerHeight-8){top=Math.max(8,window.innerHeight-r.height-8);changed=true;}
  if(r.top<8){top=8;changed=true;}
  if(changed){box.style.left=left+'px';box.style.top=top+'px';box.style.right='auto';box.style.bottom='auto';state.floating.left=left;state.floating.top=top;save();}
}
function openFloatingVideo(id){
  const v=VIDEO_MAP[id];if(!v)return;
  stopSpeech();
  const box=ensureFloatingHost(),video=$('#floatVideo');
  if(!box||!video)return;
  pauseProgramMedia(video);
  const fs=state.floating||{mode:'compact',minimized:false,left:null,top:null};
  state.floating=fs;

  /* Reinicia de forma limpia al cambiar de video: evita audio sin imagen al reutilizar el elemento. */
  if(video.dataset.videoId!==id||video.getAttribute('src')!==v.src){
    try{video.pause();}catch(e){}
    video.removeAttribute('src');
    video.load();
    video.src=v.src;
    video.dataset.videoId=id;
    video.load();
  }
  $('#floatTitle').textContent=v.title;
  box.hidden=false;
  box.removeAttribute('hidden');
  box.classList.toggle('compact',fs.mode==='compact');
  box.classList.toggle('minimized',!!fs.minimized);

  if(fs.left!==null&&fs.top!==null){
    box.style.left=Number(fs.left)+'px';box.style.top=Number(fs.top)+'px';box.style.right='auto';box.style.bottom='auto';
  }else{
    box.style.left='auto';box.style.top='auto';box.style.right='18px';box.style.bottom='18px';
  }
  requestAnimationFrame(()=>{clampFloatingPosition();video.play().catch(()=>{});});
}
function closeFloating(){const box=$('#floatingPlayer'),v=$('#floatVideo');if(v)v.pause();if(box)box.hidden=true;}
function bindFloating(){
  const box=$('#floatingPlayer');
  if(box&&$('.app-shell')&&box.parentElement!==$('.app-shell'))$('.app-shell').appendChild(box);
  $('#floatClose')?.addEventListener('click',closeFloating);
  $('#floatSize')?.addEventListener('click',()=>{
    state.floating=state.floating||{mode:'compact',minimized:false,left:null,top:null};
    state.floating.mode=state.floating.mode==='wide'?'compact':'wide';
    $('#floatingPlayer').classList.toggle('compact',state.floating.mode==='compact');
    save();requestAnimationFrame(clampFloatingPosition);
  });
  $('#floatMin')?.addEventListener('click',()=>{
    state.floating=state.floating||{mode:'compact',minimized:false,left:null,top:null};
    state.floating.minimized=!state.floating.minimized;
    $('#floatingPlayer').classList.toggle('minimized',state.floating.minimized);
    save();requestAnimationFrame(clampFloatingPosition);
  });
  const handle=$('#floatHandle');let drag=null;
  if(handle&&box){
    handle.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=box.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top};handle.setPointerCapture(e.pointerId);});
    handle.addEventListener('pointermove',e=>{if(!drag)return;const x=Math.max(8,Math.min(window.innerWidth-box.offsetWidth-8,e.clientX-drag.dx)),y=Math.max(8,Math.min(window.innerHeight-box.offsetHeight-8,e.clientY-drag.dy));box.style.left=x+'px';box.style.top=y+'px';box.style.right='auto';box.style.bottom='auto';state.floating.left=x;state.floating.top=y;});
    handle.addEventListener('pointerup',e=>{drag=null;save();try{handle.releasePointerCapture(e.pointerId);}catch(_){};});
  }
  document.addEventListener('fullscreenchange',()=>{
    const player=$('#floatingPlayer');
    if(!player)return;
    ensureFloatingHost();
    if(!player.hidden)requestAnimationFrame(clampFloatingPosition);
  });
}

function bindSpeechButtons(){$$('[data-speech="pause"]').forEach(b=>{b.onclick=pauseSpeech});$$('[data-speech="resume"]').forEach(b=>{b.onclick=resumeSpeech});$$('[data-speech="stop"]').forEach(b=>{b.onclick=stopSpeech});}

function bindGlobal(){
  bindFloating();
  document.addEventListener('play',e=>{
    if(e.target?.matches?.('video,audio')){pauseProgramMedia(e.target);stopSpeech();}
  },true);
  $$('[data-go]').forEach(b=>b.addEventListener('click',()=>{playCue('nav');go(b.dataset.go);}));
  $$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeDialog(b.dataset.close)));bindSpeechButtons();
  $$('[data-modal-speech]').forEach(b=>b.addEventListener('click',()=>speak(conceptSpeech(b.dataset.modalSpeech))));
  $('#prevConcept').addEventListener('click',()=>{if(conceptIndex>0){conceptIndex--;conceptState(DATA.concepts[conceptIndex]);save();playCue('nav');renderConceptModal();setTimeout(resetConceptViewport,25);}});
  $('#nextConcept').addEventListener('click',()=>{if(conceptIndex<DATA.concepts.length-1){conceptIndex++;conceptState(DATA.concepts[conceptIndex]);save();playCue('nav');renderConceptModal();setTimeout(resetConceptViewport,25);}});
  $('[data-home-ppt]').addEventListener('click',()=>{playCue('nav');openImage('assets/ppt/slide-02.jpg','Conversión de Tasas y Cronogramas');});
  $$('[data-home-slide-speech]').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.homeSlideSpeech==='read'?RT.ppt[1].read:RT.ppt[1].explain)));
  $$('[data-section-slide]').forEach(b=>b.addEventListener('click',()=>openImage(b.dataset.sectionSlide,b.querySelector('img')?.alt||'Diapositiva')));
  $$('[data-section-slide-speech]').forEach(b=>b.addEventListener('click',()=>{
    const i=Number(b.dataset.pptIndex),mode=b.dataset.sectionSlideSpeech;
    speak(RT.ppt[i]?.[mode]||'');
  }));
  $$('[data-open-resource]').forEach(b=>b.addEventListener('click',()=>{playCue('nav');openResource(b.dataset.openResource);}));
  $('#showCaseBtn').addEventListener('click',()=>{renderCase();playCue('nav');openDialog('caseModal');});
   $('#openReportBtn').addEventListener('click',()=>{state.sim.current=3;save();renderSimulator();playCue('nav');setTimeout(()=>scrollToTarget('#missionPanel'),60);});
  
  $('#resetSimBtn').addEventListener('click',()=>{state.sim={current:0,missions:{},completed:{},builder:{},ledger:null,whatIfState:null,signature:null};save();renderSimulator();playCue('reset');setTimeout(()=>scrollToTarget('#simulador'),40);});
  $('#openShortVideo')?.addEventListener('click',()=>openShort('bottleneck'));$('#openShortVideoFull')?.addEventListener('click',()=>openShort('local'));
  $('#themeBtn').addEventListener('click',()=>{state.theme=state.theme==='light'?'dark':'light';save();playCue('select');initTheme();});
  $('#fontMinus').addEventListener('click',()=>{state.font=Math.max(.88,(state.font||1)-.08);save();playCue('select');initTheme();});
  $('#fontPlus').addEventListener('click',()=>{state.font=Math.min(1.24,(state.font||1)+.08);save();playCue('select');initTheme();});
  $('#soundBtn').addEventListener('click',()=>{state.sound=!state.sound;save();initTheme();if(state.sound)playCue('confirm');});
  $('#fullBtn').addEventListener('click',()=>toggleFullscreen($('.app-shell')));$('#menuBtn').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));$('#resourceFull').addEventListener('click',()=>toggleFullscreen($('#resourceShell')));
  $('#saveReflection').addEventListener('click',()=>{state.reflection=$('#reflection').value;save();playCue('confirm');$('#reflectionSaved').hidden=false;});
  $('#downloadReport').addEventListener('click',()=>{const blob=new Blob([reportText()],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Resumen_Tesoreria_Sesion_2.txt';a.click();URL.revokeObjectURL(a.href);playCue('confirm');});
  $('#printReport').addEventListener('click',()=>window.print());$('#layoutSelect').addEventListener('change',e=>{applyLayout(e.target.value);playCue('select');});$$('[data-layout-choice]').forEach(b=>b.addEventListener('click',()=>{applyLayout(b.dataset.layoutChoice);playCue('select');}));
  document.addEventListener('fullscreenchange',()=>{document.body.classList.toggle('is-fullscreen',!!document.fullscreenElement);document.body.style.pointerEvents='auto';$$('dialog[open]').forEach(d=>d.style.pointerEvents='auto');setTimeout(()=>applyLayout(state.layout),50);});
  document.addEventListener('fullscreenerror',()=>{document.body.classList.add('presentation-mode');repairInteractiveLayer();playCue('soft');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){stopSpeech();repairInteractiveLayer();}});
  window.addEventListener('focus',repairInteractiveLayer);document.addEventListener('visibilitychange',()=>{if(!document.hidden)repairInteractiveLayer();});document.addEventListener('pointerdown',()=>{if(document.fullscreenElement||document.body.classList.contains('presentation-mode'))repairInteractiveLayer();},{capture:true,passive:true});
  $$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d)closeDialog(d.id);});d.addEventListener('cancel',()=>setTimeout(repairInteractiveLayer,0));d.addEventListener('close',()=>{if(d.id==='imageModal')restoreAfterImage();if(!$$('dialog[open]').length)document.body.classList.remove('dialog-open');repairInteractiveLayer();});});
}

document.addEventListener('DOMContentLoaded',()=>{initTheme();bindGlobal();renderIntro();renderConceptCards();go(state.section||'inicio');});
})();

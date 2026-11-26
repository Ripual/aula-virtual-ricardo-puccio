(() => {
'use strict';
const DATA=window.PROGRAM_DATA, RT=window.RESOURCE_TEXTS;
const KEY='ipn_tesoreria_sesion4_v5_control_financiero_2026';
const LEGACY_KEYS=[];
try{LEGACY_KEYS.forEach(k=>localStorage.removeItem(k));}catch(e){}
const SECTIONS=['inicio','conceptos','simulador','comprobacion','recursos','cierre'];
let conceptIndex=0, resourceContext=null, teamTimer=null, currentUtter=null, toneCtx=null, imageReturnContext=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const shuffle=n=>{const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const freshState=()=>({section:'inicio',theme:'light',font:1,sound:true,layout:'auto',intro:null,concepts:{},random:{intro:Math.floor(Math.random()*4),concept:Math.floor(Math.random()*4),lab:Math.floor(Math.random()*4),team:Math.floor(Math.random()*4),quiz:Math.floor(Math.random()*4)},sim:{current:0,missions:{},completed:{},evidenceSelected:[],evidenceOrder:null,builder:{},builderOrders:{},whatIfState:null,signature:null},teams:{mode:'regular',round:0,tbIndex:0,tbCycle:0,rounds:{},scoreA:0,scoreB:0,finished:false,tieDeclared:false,winner:null,pendingWinner:null},quiz:{questionIds:shuffle(DATA.quiz.length).slice(0,8),current:0,answers:{}},reflection:'',floating:{mode:'compact',minimized:false,left:null,top:null}});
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

function introMeta(){return {correct:'La utilidad contable, la disponibilidad bancaria y los vencimientos deben revisarse en conjunto antes de aprobar pagos.',wrong:'Un reporte aislado no permite determinar la liquidez real de la empresa.',apply:'El caso de S/ 1.200.000 en ventas muestra utilidades, pero tesorería requiere además cobros, pagos y conciliación.',limit:'El resultado económico no equivale al saldo bancario disponible.'};}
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
  if(st.closingChecked){const ok=!!DATA.intro.options[st.selected][1];fb=ok?`<div class="feedback success"><strong>Tu respuesta inicial era defendible.</strong> ${esc(meta.correct)}</div>${feedbackCards([{label:'Aplicación al caso',text:meta.apply},{label:'Criterio final',text:'Una decisión de tesorería debe relacionar rentabilidad, flujo de efectivo, disponibilidad y vencimientos.'},{label:'Límite del estudio',text:meta.limit}])}`:`<div class="feedback error"><strong>Tu respuesta inicial necesitaba ser revisada.</strong> ${esc(meta.wrong)}</div>${feedbackCards([{label:'Respuesta defendible',text:DATA.intro.options[correctIndex][0]},{label:'Por qué',text:meta.correct},{label:'Aplicación al caso',text:meta.apply},{label:'Qué cambió después de la sesión',text:'Ahora distingues rentabilidad contable, disponibilidad bancaria y flujo libre.'}])}`;}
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

const AUDIO_CUES={c1:{file:'podcast_fragmento_01.m4a',number:1},c2:{file:'podcast_fragmento_02.m4a',number:2},c5:{file:'podcast_fragmento_03.m4a',number:3},m4:{file:'podcast_fragmento_04.m4a',number:4}};
function audioCue(key){const c=AUDIO_CUES[key];if(!c)return '';return `<div class="session-audio-cue"><strong>🎧 Podcast · Extracto ${c.number} (35 segundos)</strong><p>Escucha esta intervención del podcast y relaciona sus ideas con la situación analizada. Audio íntegro disponible en Recursos.</p><audio controls preload="none" aria-label="Podcast, extracto ${c.number}"><source src="recursos/media/${c.file}" type="audio/mp4"></audio></div>`;}
const SHORT_MEDIA={"video-risk":{title:'Balance y liquidez: más activos no siempre significan efectivo',thumb:'assets/thumbs/video-riesgo.jpg'},"video-oac":{title:'Del ingreso por ventas a la utilidad neta',thumb:'assets/thumbs/video-oac.jpg'},"video-crono":{title:'Empresa rentable sin efectivo suficiente',thumb:'assets/thumbs/video-crono.jpg'}};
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
{id:'m1',title:'Misión 1 · Balance general',short:'Liquidez y patrimonio'},
{id:'m2',title:'Misión 2 · Estado de resultados',short:'Márgenes y escenarios'},
{id:'m3',title:'Misión 3 · Flujos y FCF',short:'Operación e inversión'},
{id:'m4',title:'Misión 4 · Bancos y pagos',short:'Conciliación y alertas'},
{id:'m5',title:'Misión 5 · Informe a gerencia',short:'Recomendación final'}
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
function renderM1(){const items=DATA.simulator.fields;$('#missionPanel').innerHTML=classification('m1',items,x=>x.correct,'Misión 1 · Expediente operativo','¿Qué información debe contrastar tesorería?','03','Comprobar clasificación de información');bindClass('m1',items);}
function renderCashFields(){const l=ledger();return `<section class="treasury-ledger"><h3>Simulador de cinco días · datos de práctica</h3><div class="treasury-autofill-row"><button class="btn secondary treasury-autofill-btn" type="button" data-autofill-ledger>✦ Autorrellenar ejemplo</button><p>Datos ficticios y editables; puedes revisar cada cifra.</p></div><p>Introduce importes de entrenamiento. <strong>No proceden de la PPT ni describen a una empresa real.</strong> Puedes modificar los valores y observar el cambio inmediatamente.</p><div class="treasury-entry-grid">${[['bank','Saldo bancario'],['reserved','Fondos comprometidos'],['todayIn','Cobros de hoy'],['todayOut','Pagos de hoy']].map(([key,label])=>`<label>${label}<input type="number" min="0" step="0.01" inputmode="decimal" data-ledger="${key}" value="${esc(l[key])}" placeholder="Importe en S/"></label>`).join('')}</div><div class="treasury-ledger-scroll"><table><thead><tr><th>Jornada</th>${['Lun','Mar','Mié','Jue','Vie'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${[['inputs','Cobros previstos'],['outputs','Pagos previstos']].map(([key,label])=>`<tr><th>${label}</th>${l[key].map((val,i)=>`<td><input type="number" min="0" step="0.01" inputmode="decimal" data-flow-key="${key}" data-flow-index="${i}" value="${esc(val)}" aria-label="${label} día ${i+1}" placeholder="S/"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div id="cashLiveMetrics" aria-live="polite"></div></section>`;}
function renderSingleDecision(id,title,prompt,options,ms){const locked=ms.correct||ms.route||ms.attempts>=2;if(!ms.order)ms.order=variedOrder(options,0,'lab');const labels=ms.order.map((orig,pos)=>{const x=options[orig];return `<button class="option-button ${ms.selected===orig?'selected':''} ${ms.attempts>=2&&!ms.correct&&x[1]?'correct-reveal':''}" data-lab-choice="${orig}" ${locked?'disabled':''}><strong>${'ABCD'[pos]}.</strong><span>${esc(x[0])}</span></button>`;}).join('');let fb='';if(ms.correct){fb=`<div class="feedback success"><strong>Decisión sustentada.</strong> ${esc(options[ms.selected][2])}</div>${feedbackCards([{label:'Aplicación',text:'Consulta los datos reales del flujo proyectado y ajusta las fechas de entrada o salida.'},{label:'Criterio',text:'Una proyección requiere revisar saldos disponibles y vencimientos.'}])}${optionRationale(options)}`;}else if(ms.attempts===1){fb=`<div class="feedback error"><strong>Primer intento.</strong> ${esc(options[ms.selected][2])}</div>${feedbackCards([{label:'Pista',text:'Una entrada futura no paga por sí sola una obligación exigible hoy.'},{label:'Revisa',text:'La disponibilidad efectiva, las fechas y los compromisos registrados.'}])}`;}else if(ms.attempts>=2&&!ms.route){const correct=options.find(x=>x[1]);fb=`<div class="feedback error"><strong>Segundo intento.</strong> ${esc(options[ms.selected][2])}</div><div class="route-b"><h3>🧭 Ruta correcta</h3><ol><li>Ubica el momento real del ingreso y el pago.</li><li>Resta fondos comprometidos y revisa vencimientos.</li><li>Justifica la decisión con el flujo proyectado.</li></ol><strong>Respuesta sustentada: ${esc(correct[0])}</strong><p>${esc(correct[2])}</p><button class="btn primary" data-lab-route>Completar Ruta correcta</button></div>`;}else if(ms.route){fb=`<div class="feedback success"><strong>Ruta correcta aplicada.</strong> ${esc(options[ms.selected][2])}</div>`;}return `<h3>${esc(title)}</h3><p>${esc(prompt)}</p><div class="question-options">${labels}</div>${!locked?`<button class="btn primary" data-lab-check ${ms.selected===null?'disabled':''}>Comprobar decisión</button>`:''}${fb}`;}
function bindSingle(id,options){const ms=mstate(id),host=$('#missionPanel');host.querySelectorAll('[data-lab-choice]').forEach(b=>b.addEventListener('click',()=>{ms.selected=Number(b.dataset.labChoice);save();playCue('select');renderSimulator();}));host.querySelector('[data-lab-check]')?.addEventListener('click',()=>{ms.attempts=Math.min(2,ms.attempts+1);ms.correct=!!options[ms.selected][1];if(ms.correct)state.sim.completed[id]=true;save();playCue(ms.correct?'confirm':'soft');renderSimulator();});host.querySelector('[data-lab-route]')?.addEventListener('click',()=>{ms.selected=options.findIndex(x=>x[1]);ms.route=true;state.sim.completed[id]=true;save();playCue('confirm');renderSimulator();});bindMissionNav(host);}
function renderM2(){const ms=mstate('m2'),q={prompt:'Si una venta se registra hoy, pero el cliente pagará el jueves, ¿cómo corresponde tratarla en el flujo de caja?',options:[['Registrar el ingreso en la fecha probable de cobro y revisar los pagos previos.',true,'La previsión debe mostrar cuándo estará disponible el efectivo, no cuándo se registró la venta.'],['Anticipar el importe al día de la venta porque ya consta en los registros.',false,'El registro contable no asegura que los fondos ingresen hoy a la cuenta.'],['Distribuir el ingreso por igual durante los días aunque no haya calendario.',false,'No hay soporte para repartir artificialmente un cobro con fecha comunicada.'],['Usar el saldo bancario como sustituto del control de cobros y pagos.',false,'Un saldo aislado no permite reconocer fechas ni compromisos próximos.']]};$('#missionPanel').innerHTML=`<article class="mission-card"><p class="eyebrow">Misión 2 · Previsión de liquidez</p><h2>Construye el flujo de caja, modifica cifras y observa las alertas</h2><p class="mission-context">El cálculo es editable. Primero practica la proyección; después comprueba el criterio para registrar cobros.</p>${missionSlide('06','Planificación de tesorería')}${shortMediaCue('video-risk')}${audioCue('m2')}${renderCashFields()}${renderSingleDecision('m2','Interpretación de la proyección',q.prompt,q.options,ms)}${hintButtons(ms)}${hintBox(ms,['El efectivo disponible cambia con la fecha de cobro, no solo con la venta.','Las obligaciones exigen fondos en su vencimiento.','Verifica primero saldo libre, entradas, salidas y fecha de cada movimiento.'])}${missionNav()}</article>`;$('#missionPanel').querySelectorAll('[data-ledger]').forEach(b=>b.addEventListener('input',()=>{ledger()[b.dataset.ledger]=b.value;save();renderCashMetrics();renderAuditSide();}));$('#missionPanel').querySelectorAll('[data-flow-key]').forEach(b=>b.addEventListener('input',()=>{ledger()[b.dataset.flowKey][Number(b.dataset.flowIndex)]=b.value;save();renderCashMetrics();renderAuditSide();}));$('#missionPanel').querySelector('[data-autofill-ledger]')?.addEventListener('click',()=>{
 const l=ledger();Object.assign(l,{bank:'12000',reserved:'2800',todayIn:'800',todayOut:'3200',inputs:['1200','1800','5800','4100','1500'],outputs:['7100','4800','2500','3300','4400']});
 $('#missionPanel').querySelectorAll('[data-ledger]').forEach(x=>x.value=l[x.dataset.ledger]);
 $('#missionPanel').querySelectorAll('[data-flow-key]').forEach(x=>x.value=l[x.dataset.flowKey][Number(x.dataset.flowIndex)]);
 save();renderCashMetrics();renderAuditSide();renderExecutive();playCue('confirm');
 });renderCashMetrics();bindSingle('m2',q.options);bindSessionMedia($('#missionPanel'));}
function renderM3(){const items=DATA.simulator.claims;$('#missionPanel').innerHTML=classification('m3',items,x=>x.correct,'Misión 3 · Gestión de cobros y pagos','¿Qué información puedes mantener en la previsión?','08','Comprobar las cinco revisiones').replace('<div class="risk-class-grid">',shortMediaCue('video-oac')+'<div class="risk-class-grid">');bindClass('m3',items);bindSessionMedia($('#missionPanel'));}
function editorText(){const initial=DATA.simulator.editorSections,b=state.sim.builder.plan||(state.sim.builder.plan={});return initial.map((x,i)=>({heading:x.heading,paragraph:typeof b[i]==='string'?b[i]:x.paragraph}));}
function renderTreasuryEditor(){const sections=editorText();return `<section id="informeMision4" class="mission-card treasury-editor"><p class="eyebrow">Documento profesional · editable</p><h2>Plan operativo de tesorería</h2><p>Elabora y descarga un plan con seis apartados. Los textos modelo son formativos; incorpora exclusivamente datos verificados o explícitamente hipotéticos.</p><div class="audit-document-list">${sections.map((s,i)=>`<div class="interpretation-question audit-document-field"><label for="treasury-plan-${i}"><strong>${esc(s.heading)}</strong></label><textarea data-doc-section="${i}" id="treasury-plan-${i}" rows="5">${esc(s.paragraph)}</textarea></div>`).join('')}</div><div class="report-actions"><button class="btn primary" data-preview-editor>▤ Vista previa completa</button><button class="btn secondary" data-export-docx>↓ Descargar Word editable</button><button class="btn secondary" data-export-csv>↓ Descargar CSV</button><button class="btn secondary" data-print-editor>⎙ Imprimir / PDF</button></div><div class="detail-box" data-report-preview hidden></div></section>`;}
function bindEditor(){const host=$('#informeMision4');if(!host)return;const b=state.sim.builder.plan||(state.sim.builder.plan={});host.querySelectorAll('[data-doc-section]').forEach(el=>el.addEventListener('input',()=>{b[Number(el.dataset.docSection)]=el.value;save();}));const entries=()=>editorText();host.querySelector('[data-preview-editor]')?.addEventListener('click',()=>{const p=host.querySelector('[data-report-preview]');p.innerHTML=entries().map(x=>`<h4>${esc(x.heading)}</h4><p style="white-space:pre-wrap">${esc(x.paragraph)}</p>`).join('');p.hidden=false;});host.querySelector('[data-export-docx]')?.addEventListener('click',()=>window.AUD14_EXPORT?.exportDocx(entries(),'Plan_Operativo_Tesoreria_Sesion_1.docx'));host.querySelector('[data-export-csv]')?.addEventListener('click',()=>window.AUD14_EXPORT?.exportCSV([['Apartado','Desarrollo'],...entries().map(x=>[x.heading,x.paragraph])],'Plan_Operativo_Tesoreria_Sesion_1.csv'));host.querySelector('[data-print-editor]')?.addEventListener('click',()=>{const w=window.open('','_blank');if(!w)return;w.document.write(`<html><head><meta charset="utf-8"><title>Plan de Tesorería</title><style>body{font:12pt/1.5 Arial;margin:18mm;color:#17324c}h1,h2{color:#073b90}h2{font-size:14pt;margin-top:22pt}p{white-space:pre-wrap}@page{size:A4;margin:16mm}</style></head><body><h1>Plan operativo de tesorería · Sesión 1</h1>${entries().map(x=>`<h2>${esc(x.heading)}</h2><p>${esc(x.paragraph)}</p>`).join('')}<p>Material educativo, no reporte de empresa real.</p></body></html>`);w.document.close();w.print();});}
function renderM4(){const ms=mstate('m4'),options=[['Comprobar cobros y pagos previstos antes de aprobar nuevos desembolsos.',true,'La decisión necesita conciliación y revisión de fechas.'],['Aprobar pagos con base únicamente en las ventas del día.',false,'Las ventas no aseguran dinero libre ni una fecha cierta de cobro.'],['Usar el saldo bancario sin identificar fondos comprometidos.',false,'Un saldo aislado no contempla obligaciones ya asumidas.'],['Mantener las mismas previsiones pese a nuevos vencimientos.',false,'La proyección debe actualizarse cuando cambian los compromisos.']];$('#missionPanel').innerHTML=`<article class="mission-card"><p class="eyebrow">Misión 4 · Plan de acción editable</p><h2>Transforma la información en un plan de tesorería</h2><p class="mission-context">Utiliza un documento completo, editable y descargable. Conserva los criterios de control y evita atribuir cifras inexistentes a la PPT.</p>${missionSlide('09','Control de saldos y previsión')}${renderSingleDecision('m4','Antes de autorizar nuevos pagos','La gerencia solicita una decisión sustentada. ¿Qué debe verificarse primero?',options,ms)}${hintButtons(ms)}${hintBox(ms,['Identifica obligaciones que ya existen, aunque el banco aún no las haya debitado.','Coteja fechas previstas con movimientos y compromisos.','Una decisión se justifica con liquidez disponible y actualización del flujo.'])}${missionNav()}</article>${renderTreasuryEditor()}`;bindSingle('m4',options);bindEditor();}
function renderM5(){const items=DATA.simulator.scenarios,ms=mstate('m5'),locked=ms.correct||ms.route||ms.attempts>=2;if(!ms.order)ms.order=variedOrder(items.map(o=>[o.label,o.good,o.why]),1,'lab');const opts=ms.order.map((ix,i)=>{const o=items[ix];return `<button class="redesign-option ${ms.selected===ix?'selected':''}" data-scenario="${ix}" ${locked?'disabled':''}><strong>${'ABCD'[i]}. ${esc(o.label)}</strong><span>${esc(o.why)}</span></button>`;}).join('');let consequence='';if(ms.reviewed&&ms.selected!==null){const o=items[ms.selected];consequence=`<div class="line-simulation ${o.good?'possible':'warning'}"><div class="line-head"><strong>Consecuencia de la decisión</strong><span>${o.good?'Escenario sostenible':'Requiere revisión'}</span></div><p>${esc(o.result)}</p><div class="strategic-light-grid"><div class="strategic-light ${o.good?'verde':'rojo'}"><strong>Previsión</strong><span>${o.good?'Coherente':'Incompleta'}</span></div><div class="strategic-light ${o.good?'verde':'amarillo'}"><strong>Liquidez</strong><span>${o.good?'Vigilada':'Expuesta'}</span></div><div class="strategic-light ${o.good?'verde':'rojo'}"><strong>Controles</strong><span>${o.good?'Aplicados':'Pendientes'}</span></div></div></div>`;}let fb='';if(ms.correct||ms.route){const o=items[ms.selected];fb=`<div class="feedback success"><strong>Decisión fundamentada.</strong> ${esc(o.why)}</div>${feedbackCards([{label:'Consecuencia',text:o.result},{label:'Límite',text:'Sin los importes y condiciones reales solo es posible un análisis cualitativo.'}])}`;}else if(ms.attempts===1){fb=`<div class="feedback error"><strong>Primer intento.</strong> ${esc(items[ms.selected].why)}</div>`;}else if(ms.attempts>=2&&!ms.route){fb=`<div class="feedback error"><strong>Segundo intento.</strong> ${esc(items[ms.selected].why)}</div><div class="route-b"><h3>🧭 Ruta correcta</h3><ol><li>Revisa la fecha realmente comunicada para cobrar.</li><li>Contrasta pagos exigibles con fondos libres.</li><li>Actualiza el flujo antes de decidir.</li></ol><button class="btn primary" data-scenario-route>Aplicar decisión sustentada</button></div>`;}
$('#missionPanel').innerHTML=`<article class="mission-card"><p class="eyebrow">Misión 5 · Escenarios y riesgos</p><h2>¿Qué cambiarías cuando un cobro se retrasa?</h2><p class="mission-context">Un cliente comunica que pagará después de la fecha prevista. Evalúa alternativas y revisa sus consecuencias antes de decidir.</p>${missionSlide('11','Financiamiento y riesgos')}${shortMediaCue('video-crono')}<div class="redesign-grid">${opts}</div>${!locked&&ms.selected!==null?'<button class="btn primary" data-evaluate-scenario>▶ Evaluar escenario</button>':''}${consequence}${fb}${hintButtons(ms)}${hintBox(ms,['Considera cuándo habrá efectivo y qué pagos vencen.','La nueva fecha exige revisar la previsión, no ocultarla.','Analiza riesgos y financiamiento solo con información validada.'])}${missionNav()}</article>`;
const host=$('#missionPanel');host.querySelectorAll('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{ms.selected=Number(b.dataset.scenario);ms.reviewed=false;save();playCue('select');renderMission();}));host.querySelector('[data-evaluate-scenario]')?.addEventListener('click',()=>{if(ms.selected===null)return;ms.reviewed=true;ms.attempts=Math.min(2,ms.attempts+1);ms.correct=!!items[ms.selected].good;if(ms.correct)state.sim.completed.m5=true;save();playCue(ms.correct?'confirm':'soft');renderSimulator();});host.querySelector('[data-scenario-route]')?.addEventListener('click',()=>{ms.selected=items.findIndex(x=>x.good);ms.route=true;ms.reviewed=true;state.sim.completed.m5=true;save();playCue('confirm');renderSimulator();});bindSessionMedia(host);bindMissionNav(host);}
function renderMission(){const id=MISSION_META[state.sim.current].id;if(id==='m1')renderM1();else if(id==='m2')renderM2();else if(id==='m3')renderM3();else if(id==='m4')renderM4();else renderM5();}
function renderAuditSide(){const host=$('#auditSidePanel'),done=MISSION_META.filter(x=>state.sim.completed[x.id]).length,v=cashCalc();host.innerHTML=`<p class="eyebrow">Panel operativo · Tesorería</p><div class="solidity ${done>=5?'green':done>=2?'amber':'red'}"><span></span><div><strong>${done>=5?'Recorrido completo':done>=2?'En desarrollo':'Por iniciar'}</strong><small>${done}/5 misiones revisadas</small></div></div><div class="treasury-aside-metric"><small>Efectivo libre</small><strong>${soles(v.free)}</strong></div><div class="treasury-aside-metric"><small>Cierre del viernes</small><strong>${soles(v.closing[4])}</strong></div><p class="solidity-note">Datos del simulador introducidos por el usuario; no son importes verificados de la PPT.</p><h3>Misiones</h3><div class="side-steps">${MISSION_META.map((m,i)=>`<button data-jump-side="${i}" class="${i===state.sim.current?'active':''} ${state.sim.completed[m.id]?'done':''}"><span>${i+1}</span><div><strong>${esc(m.short)}</strong><small>${state.sim.completed[m.id]?'Revisada':i===state.sim.current?'Actual':'Pendiente'}</small></div></button>`).join('')}</div>`;host.querySelectorAll('[data-jump-side]').forEach(b=>b.addEventListener('click',()=>{state.sim.current=Number(b.dataset.jumpSide);save();renderSimulator();scrollToTarget('#missionPanel');}));}
function renderTrace(){const items=[['Información','Cobros, pagos y saldos'],['Disponibilidad','Fondos comprometidos'],['Proyección','Cinco jornadas'],['Acciones','Plan editable'],['Escenario','Riesgos y decisiones']];$('#traceChain').innerHTML=items.map((x,i)=>`<button class="trace-node trace-done"><span>✓</span><strong>${esc(x[0])}</strong><small>${esc(x[1])}</small></button>${i<items.length-1?'<i>→</i>':''}`).join('');}
function renderExecutive(){const host=$('#simExecutiveReport'),done=MISSION_META.filter(x=>state.sim.completed[x.id]).length,v=cashCalc();host.innerHTML=`<div class="report-placeholder"><strong>${done>=5?'Laboratorio completo · Plan y evidencia de decisión':'Resumen ejecutivo en formación'}</strong><span>${done}/5 misiones. ${v.valid?`Efectivo libre: ${soles(v.free)} · cierre viernes: ${soles(v.closing[4])}.`:'Introduce importes de práctica para proyectar saldos.'} El plan operativo editable se encuentra en la misión 4.</span></div>`;}
function renderCase(){const facts=DATA.simulator.facts;$('#caseBody').innerHTML=`<div class="case-summary"><button class="case-ppt-cue" data-case-slide="assets/ppt/slide-03.jpg"><img src="assets/ppt/slide-03.jpg" alt="Gestión de tesorería"><span><strong>PPT · Funciones de tesorería</strong><small>Toca para ampliar</small></span></button><p>${esc(DATA.simulator.caseText)}</p><h3>Datos de partida</h3><ul>${facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="micro-warning">El expediente no contiene importes comprobados. Los valores que se ingresen en el simulador son para una práctica formativa.</p></div>`;$('#caseBody').querySelector('[data-case-slide]')?.addEventListener('click',()=>openImage('assets/ppt/slide-03.jpg','Tesorería'));}

function quizAns(qid){if(!state.quiz.answers[qid]){const seq=Math.max(0,state.quiz.questionIds.indexOf(qid));state.quiz.answers[qid]={selected:null,attempts:0,correct:false,route:false,order:variedOrder(DATA.quiz[qid].o,seq,'quiz')};}return state.quiz.answers[qid];}
function renderQuiz(){if(!state.quiz.questionIds?.length){state.quiz.questionIds=shuffle(DATA.quiz.length).slice(0,8);state.quiz.current=0;}const ids=state.quiz.questionIds,idx=state.quiz.current,qid=ids[idx],q=DATA.quiz[qid],a=quizAns(qid),locked=a.correct||a.route||a.attempts>=2,reveal=a.attempts>=2&&!a.correct;const opts=a.order.map((orig,pos)=>{const it=q.o[orig],sel=a.selected===orig,ok=!!it[1],cls=['option-button',sel?'selected':'',reveal&&ok?'correct-reveal':'',reveal&&sel&&!ok?'wrong-reveal':''].filter(Boolean).join(' ');return `<button class="${cls}" data-quiz-opt="${orig}" ${locked?'disabled':''}><strong>${String.fromCharCode(65+pos)}.</strong><span>${esc(it[0])}</span></button>`;}).join('');let fb='';if(a.correct){fb=`<div class="feedback success"><strong>Correcto: ahora profundicemos.</strong> ${esc(q.correct)}</div>${feedbackCards([{label:'Aplicación a la tesorería',text:q.apply},{label:'Límite del estudio',text:q.limit},{label:'Por qué importa',text:'Una decisión de caja defendible exige coherencia entre fechas, importes confirmados y vencimientos.'},{label:'Regla transferible',text:q.route[q.route.length-1]}])}${optionRationale(q.o)}`;}else if(a.attempts===1){fb=`<div class="feedback error"><strong>Primer intento: analiza tu alternativa y las fechas del flujo de efectivo.</strong> ${esc(q.o[a.selected]?.[2]||q.wrong)}</div>${feedbackCards([{label:'Pista',text:q.route[0]},{label:'Qué revisar',text:q.route[1]||q.apply},{label:'Consecuencia de equivocarse',text:q.limit},{label:'Antes del segundo intento',text:'Identifica primero qué dato del escenario está confirmado, qué desembolso tiene vencimiento y qué riesgo cambia al elegir esta alternativa.'}])}`;}else if(a.attempts>=2&&!a.route){const correct=q.o.find(x=>x[1]);fb=`<div class="feedback error"><strong>Segundo intento: activamos Ruta correcta.</strong> ${esc(q.o[a.selected]?.[2]||q.wrong)} La alternativa correcta queda resaltada.</div>${feedbackCards([{label:'Criterio',text:q.correct},{label:'Aplicación',text:q.apply},{label:'Límite',text:q.limit},{label:'Qué debes evitar',text:'Autorizar desembolsos antes de conocer disponibilidad y compromisos.'}])}<div class="route-b"><h3>🧭 Ruta correcta guiada</h3><ol>${q.route.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><strong>Respuesta sustentada:</strong> ${esc(correct[0])}</p><div class="classification-feedback">${q.o.filter(o=>!o[1]).map(o=>`<div class="answer-bad"><strong>Por qué esta alternativa no corresponde</strong><p>${esc(o[2])}</p></div>`).join('')}</div><button class="btn primary" data-quiz-route>Finalizar Ruta B</button></div>`;}else if(a.route){const correct=q.o.find(x=>x[1]);fb=`<div class="feedback success"><strong>Ruta correcta revisada.</strong> La opción resaltada respeta las fechas y la disponibilidad descritas en el caso.</div>${feedbackCards([{label:'Respuesta',text:correct[0]},{label:'Por qué',text:q.correct},{label:'Aplicación',text:q.apply},{label:'Límite',text:q.limit}])}${optionRationale(q.o)}`;}const resolved=a.correct||a.route;$('#quizShell').innerHTML=`<div class="quiz-meta"><span>Pregunta ${idx+1} de 8</span><span>Intentos: ${Math.min(a.attempts,2)}/2</span></div><h2>${esc(q.q)}</h2><div class="question-options">${opts}</div>${!locked?`<button class="btn primary" data-check-quiz ${a.selected===null?'disabled':''}>Comprobar</button>`:''}${fb}<div class="quiz-nav"><button class="btn secondary" data-quiz-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><button class="btn primary" data-quiz-nav="1" ${(!resolved||idx===7)?'disabled':''}>Siguiente →</button></div>`;const host=$('#quizShell');host.querySelectorAll('[data-quiz-opt]').forEach(b=>b.addEventListener('click',()=>{a.selected=Number(b.dataset.quizOpt);save();playCue('select');renderQuiz();}));host.querySelector('[data-check-quiz]')?.addEventListener('click',()=>{a.attempts=Math.min(2,a.attempts+1);a.correct=!!q.o[a.selected][1];save();playCue(a.correct?'confirm':'soft');renderQuiz();});host.querySelector('[data-quiz-route]')?.addEventListener('click',()=>{a.selected=q.o.findIndex(x=>x[1]);a.route=true;save();playCue('confirm');renderQuiz();});host.querySelectorAll('[data-quiz-nav]').forEach(b=>b.addEventListener('click',()=>{state.quiz.current=Math.max(0,Math.min(7,state.quiz.current+Number(b.dataset.quizNav)));save();playCue('nav');renderQuiz();setTimeout(()=>scrollToTarget('#quizShell'),30);}));const done=ids.filter(id=>{const x=quizAns(id);return x.correct||x.route;}).length;$('#quizProgress').textContent=`${done}/8`;}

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
 'video-main':{src:'recursos/media/video_principal.mp4',title:'Gestión de Tesorería · Video principal'},
 'video-risk':{src:'recursos/media/video_corto_1.mp4',title:'¿Una empresa con muchos activos siempre tiene liquidez?'},
 'video-oac':{src:'recursos/media/video_corto_2.mp4',title:'De S/ 1.200.000 en ventas a S/ 36.409 de utilidad'},
 'video-crono':{src:'recursos/media/video_corto_3.mp4',title:'¿Por qué una empresa rentable puede quedarse sin dinero?'}
};
function openResource(id){const r=DATA.resources.find(x=>x.id===id);if(!r)return;if(id==='excel'){const a=document.createElement('a');a.href='recursos/documentos/EXCEL_TESORERIA_SESION_4.xlsx';a.download='EXCEL_TESORERIA_SESION_4.xlsx';document.body.appendChild(a);a.click();a.remove();return;}if(VIDEO_MAP[id]){openFloatingVideo(id);return;}$('#resourceModal')?.classList.toggle('ppt-viewer-mode',id==='ppt');resourceContext={id,index:0,infoIndex:0};$('#resourceType').textContent=r.type;$('#resourceTitle').textContent=r.title;renderResourceContent();openDialog('resourceModal');if(id==='ppt'){/* El diálogo ocupa todo el viewport incluso si el navegador deniega Fullscreen API. */const panel=$('#resourceShell');if(document.fullscreenEnabled&&panel?.requestFullscreen){panel.requestFullscreen({navigationUI:'hide'}).catch(()=>{/* Respaldo visual CSS sin bandas */});}}}
function renderResourceContent(){const c=resourceContext,r=DATA.resources.find(x=>x.id===c.id),body=$('#resourceBody'),foot=$('#resourceFooter');body.className='resource-body';const vmap=Object.fromEntries(Object.entries(VIDEO_MAP).map(([k,v])=>[k,v.src]));if(vmap[r.id]){body.classList.add('video-body');body.innerHTML=`<div class="media-stage landscape"><video controls preload="auto" playsinline><source src="${vmap[r.id]}" type="video/mp4"></video></div>`;foot.innerHTML=`<a class="btn secondary" href="${vmap[r.id]}" target="_blank">↗ Abrir video completo</a>`;return;}if(r.id==='audio'){const src='recursos/media/podcast.m4a';body.classList.add('audio-body');body.innerHTML=`<div class="audio-resource"><div class="audio-art"><img src="assets/thumbs/audio.jpg" alt="Podcast sobre resultados, liquidez y tesorería"></div><audio id="mainAudioResource" controls preload="metadata"><source src="${src}" type="audio/mp4"></audio><p>Podcast completo sobre rentabilidad, flujo de efectivo y decisiones de tesorería.</p></div>`;foot.innerHTML=`<div class="speech-controls"><button data-audio-act="play">▶ Reproducir</button><button data-audio-act="pause">Ⅱ Pausar</button><button data-audio-act="resume">↻ Continuar</button><button data-audio-act="stop">■ Detener</button><button data-audio-act="explain">💡 Explicar</button></div><a class="btn ghost" href="${src}" target="_blank">↗ Abrir audio completo</a>`;bindAudio();return;}if(r.id==='infographic'){const src='recursos/imagenes/infografia.png';body.classList.add('fit-body');body.innerHTML=`<div class="fit-stage"><img src="${src}" alt="${esc(r.title)}"></div>`;foot.innerHTML=`${speechControls()}<a class="btn ghost" href="${src}" target="_blank">↗ Abrir archivo completo</a>`;bindResourceSpeech();return;}if(r.id==='ppt'){const total=19,idx=c.index;body.className='resource-body ppt-body';body.innerHTML=`<div class="ppt-stage"><img src="assets/ppt/slide-${String(idx+1).padStart(2,'0')}.jpg" alt="Diapositiva ${idx+1} de ${total}"></div>`;foot.innerHTML=`<div class="resource-nav"><button data-res-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><strong>Diapositiva ${idx+1} / ${total}</strong><button data-res-nav="1" ${idx===total-1?'disabled':''}>Siguiente →</button></div>${speechControls()}<a class="btn ghost" href="recursos/documentos/SESION_4_ASISTENTE_DE_TESORERIA.pptx" target="_blank">↗ Abrir archivo completo</a>`;bindResourceNav(total);bindResourceSpeech();return;}if(r.id==='pdf'){const total=8,idx=c.index;body.className='resource-body pdf-scroll-body';body.innerHTML=`<div class="pdf-scroller" tabindex="0"><div class="pdf-stack"><div class="pdf-page"><img src="assets/pdf/page-${String(idx+1).padStart(2,'0')}.png" alt="Página ${idx+1} de ${total}"></div></div></div>`;foot.innerHTML=`<div class="resource-nav"><button data-res-nav="-1" ${idx===0?'disabled':''}>← Anterior</button><strong>Página ${idx+1} / ${total}</strong><button data-res-nav="1" ${idx===total-1?'disabled':''}>Siguiente →</button></div>${speechControls()}<a class="btn ghost" href="recursos/documentos/Articulo_Sesion_4_Tesoreria.pdf" target="_blank">↗ Abrir artículo completo</a>`;bindResourceNav(total);bindResourceSpeech();return;}}
function bindAudio(){const a=$('#mainAudioResource');$$('[data-audio-act]').forEach(b=>b.addEventListener('click',()=>{const x=b.dataset.audioAct;if(x==='play'||x==='resume')a?.play();else if(x==='pause')a?.pause();else if(x==='stop'&&a){a.pause();a.currentTime=0;}else if(x==='explain')speak('Este podcast analiza la relación entre rentabilidad contable, flujo de efectivo y disponibilidad de caja.');}));}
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
function renderReport(){renderClosingIntro();const cDone=DATA.concepts.filter(c=>{const s=conceptState(c);return s.correct||s.route;}).length,sDone=MISSION_META.filter(m=>state.sim.completed[m.id]).length,qDone=state.quiz.questionIds.filter(id=>{const a=quizAns(id);return a.correct||a.route;}).length;$('#reportStats').innerHTML=`<div class="stat-grid"><div><span>Tarjetas</span><strong>${cDone}/6</strong></div><div><span>Laboratorio</span><strong>${sDone}/5</strong></div><div><span>Plan operativo</span><strong>Editable</strong></div><div><span>Comprobación</span><strong>${qDone}/8</strong></div></div>`;$('#reflection').value=state.reflection||'';}
function reportText(){const v=cashCalc();return `Instituto Peruano de Negocios · Asistente de Tesorería · Sesión 1
Gestión Financiera y Tesorería · Distribuidora Horizonte (caso formativo)
Conceptos: ${DATA.concepts.filter(c=>{const s=conceptState(c);return s.correct||s.route;}).length}/6
Misiones: ${MISSION_META.filter(m=>state.sim.completed[m.id]).length}/5
Comprobación: ${state.quiz.questionIds.filter(id=>{const a=quizAns(id);return a.correct||a.route;}).length}/8
Efectivo libre: ${soles(v.free)}
Cierre de viernes: ${soles(v.closing[4])}
Los importes del simulador fueron introducidos por el usuario y no pertenecen a la PPT.
Plan operativo editable: misión 4.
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
  $('[data-home-ppt]').addEventListener('click',()=>{playCue('nav');openImage('assets/ppt/slide-02.jpg','Reportes y Flujo de Caja de Tesorería');});
  $$('[data-home-slide-speech]').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.homeSlideSpeech==='read'?RT.ppt[1].read:RT.ppt[1].explain)));
  $$('[data-section-slide]').forEach(b=>b.addEventListener('click',()=>openImage(b.dataset.sectionSlide,b.querySelector('img')?.alt||'Diapositiva')));
  $$('[data-section-slide-speech]').forEach(b=>b.addEventListener('click',()=>{
    const i=Number(b.dataset.pptIndex),mode=b.dataset.sectionSlideSpeech;
    speak(RT.ppt[i]?.[mode]||'');
  }));
  $$('[data-open-resource]').forEach(b=>b.addEventListener('click',()=>{playCue('nav');openResource(b.dataset.openResource);}));
  $('#showCaseBtn').addEventListener('click',()=>{renderCase();playCue('nav');openDialog('caseModal');});
   $('#openReportBtn').addEventListener('click',()=>{state.sim.current=4;save();renderSimulator();playCue('nav');setTimeout(()=>scrollToTarget('#informeS4'),60);});
  
  $('#resetSimBtn').addEventListener('click',()=>{state.sim={current:0,missions:{},completed:{},builder:{},s4Inputs:{},ledger:null,whatIfState:null,signature:null};save();renderSimulator();playCue('reset');setTimeout(()=>scrollToTarget('#simulador'),40);});
  $('#openShortVideo')?.addEventListener('click',()=>openShort('bottleneck'));$('#openShortVideoFull')?.addEventListener('click',()=>openShort('local'));
  $('#themeBtn').addEventListener('click',()=>{state.theme=state.theme==='light'?'dark':'light';save();playCue('select');initTheme();});
  $('#fontMinus').addEventListener('click',()=>{state.font=Math.max(.88,(state.font||1)-.08);save();playCue('select');initTheme();});
  $('#fontPlus').addEventListener('click',()=>{state.font=Math.min(1.24,(state.font||1)+.08);save();playCue('select');initTheme();});
  $('#soundBtn').addEventListener('click',()=>{state.sound=!state.sound;save();initTheme();if(state.sound)playCue('confirm');});
  $('#fullBtn').addEventListener('click',()=>toggleFullscreen($('.app-shell')));$('#menuBtn').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));$('#resourceFull').addEventListener('click',()=>toggleFullscreen($('#resourceShell')));
  $('#saveReflection').addEventListener('click',()=>{state.reflection=$('#reflection').value;save();playCue('confirm');$('#reflectionSaved').hidden=false;});
  $('#downloadReport').addEventListener('click',()=>{const blob=new Blob([reportText()],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Resumen_Tesoreria_Sesion_4.txt';a.click();URL.revokeObjectURL(a.href);playCue('confirm');});
  $('#printReport').addEventListener('click',()=>window.print());$('#layoutSelect').addEventListener('change',e=>{applyLayout(e.target.value);playCue('select');});$$('[data-layout-choice]').forEach(b=>b.addEventListener('click',()=>{applyLayout(b.dataset.layoutChoice);playCue('select');}));
  document.addEventListener('fullscreenchange',()=>{document.body.classList.toggle('is-fullscreen',!!document.fullscreenElement);document.body.style.pointerEvents='auto';$$('dialog[open]').forEach(d=>d.style.pointerEvents='auto');setTimeout(()=>applyLayout(state.layout),50);});
  document.addEventListener('fullscreenerror',()=>{document.body.classList.add('presentation-mode');repairInteractiveLayer();playCue('soft');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){stopSpeech();repairInteractiveLayer();}});
  window.addEventListener('focus',repairInteractiveLayer);document.addEventListener('visibilitychange',()=>{if(!document.hidden)repairInteractiveLayer();});document.addEventListener('pointerdown',()=>{if(document.fullscreenElement||document.body.classList.contains('presentation-mode'))repairInteractiveLayer();},{capture:true,passive:true});
  $$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d)closeDialog(d.id);});d.addEventListener('cancel',()=>setTimeout(repairInteractiveLayer,0));d.addEventListener('close',()=>{if(d.id==='imageModal')restoreAfterImage();if(!$$('dialog[open]').length)document.body.classList.remove('dialog-open');repairInteractiveLayer();});});
}

/* SESIÓN 4 · Laboratorio conectado de estados financieros y tesorería.
   Las funciones de visor IBP V5, tarjetas, dos intentos, aleatoriedad y navegación permanecen en el motor original. */
const S4_MODELS={
 m1:{title:'Diagnóstico del balance general',subtitle:'Clasifica los recursos, contrasta compromisos y calcula liquidez corriente e inmediata.',slide:'04',video:'video-risk',audio:'m1',fields:[
 ['bank','Caja y bancos (S/)',85000],['ar','Cuentas por cobrar (S/)',160000],['stock','Inventarios (S/)',95000],['otherCurrent','Otros activos corrientes (S/)',20000],['fixed','Activos no corrientes (S/)',420000],['ap','Cuentas por pagar (S/)',115000],['shortDebt','Deuda financiera de corto plazo (S/)',90000],['longDebt','Pasivos no corrientes (S/)',210000]],
 scenarios:[['Se cobran S/ 40.000 de facturas',{bank:125000,ar:120000}],['Caen los cobros: bancos S/ 35.000',{bank:35000,ar:210000}],['Aumentan deudas de corto plazo',{shortDebt:145000}]],
 question:'Tras analizar el balance, ¿qué criterio debe priorizar el asistente para evaluar pagos inmediatos?',
 options:[['Comparar caja disponible, cobranza prevista y pasivos exigibles, no solo activos totales.',true,'Los activos no monetarios y las cuentas por cobrar no equivalen al saldo bancario.'],['Autorizar todos los pagos si el activo total es mayor que el pasivo total.',false,'La solvencia contable no garantiza liquidez a la fecha del vencimiento.'],['Considerar inventarios y maquinaria como efectivo disponible para cubrir cuotas.',false,'Esos activos requieren venta, utilización o realización para convertirse en dinero.'],['Basarse solo en el patrimonio total y prescindir de fechas de las obligaciones.',false,'El patrimonio no revela los vencimientos ni la disponibilidad bancaria.']],
 route:['Clasifica activo corriente, pasivo corriente y recursos inmediatamente líquidos.','Calcula la razón corriente y compara caja con vencimientos.','Elige una decisión que priorice disponibilidad real y fechas.']},
 m2:{title:'Estado de resultados y sensibilidad de márgenes',subtitle:'Reproduce el caso de la PPT y observa cómo cada costo o gasto modifica las utilidades.',slide:'16',video:'video-oac',audio:'m2',fields:[
 ['sales','Ventas (S/)',1200000],['cogs','Costo de ventas (S/)',850000],['selling','Gastos de ventas (S/)',95000],['admin','Gastos de administración (S/)',182000],['finIncome','Ingresos financieros (S/)',10000],['finCost','Gastos financieros (S/)',18000],['other','Otros gastos (S/)',7618],['participation','Participaciones (S/)',5738],['tax','Impuesto a la renta (S/)',15234.98]],
 scenarios:[['Administración +S/ 15.000',{admin:197000}],['Costo de ventas −S/ 20.000',{cogs:830000}],['Ventas +S/ 50.000',{sales:1250000}]],
 question:'El margen bruto es estable y el operativo desciende. ¿Dónde debe concentrar tesorería su análisis?',
 options:[['En los gastos comerciales y administrativos y su efecto sobre los flujos previstos.',true,'Esos gastos explican la diferencia y deben contrastarse con el calendario de pagos.'],['En el saldo de los activos fijos, porque determina directamente el margen bruto.',false,'El margen operativo se obtiene del resultado tras gastos de operación.'],['En un aumento automático de liquidez equivalente a las ventas registradas.',false,'Las ventas pueden realizarse a crédito y no representar cobros simultáneos.'],['En el saldo del banco como reemplazo del estado de resultados completo.',false,'La caja es relevante, pero no permite explicar por sí sola los márgenes.']],
 route:['Calcula utilidad bruta, operativa y neta.','Conserva ventas y costos si solo cambian los gastos administrativos.','Vincula el margen con la decisión, sin confundir utilidad y caja.']},
 m3:{title:'Simulador de flujo de efectivo y flujo libre',subtitle:'Clasifica entradas y salidas operativas, inversión y financiación; comprueba el FCF.',slide:'11',video:'video-crono',audio:'m3',fields:[
 ['receipts','Cobros operativos (S/)',480000],['suppliers','Pagos a proveedores (S/)',320000],['payroll','Pagos de planilla (S/)',89000],['taxes','Impuestos pagados (S/)',38000],['capex','CAPEX / inversiones (S/)',40000],['assetSale','Venta de activos cobrada (S/)',0],['loans','Financiamiento recibido (S/)',60000],['loanPay','Amortización de préstamos (S/)',35000],['opening','Saldo inicial de caja (S/)',90000]],
 scenarios:[['CAPEX +S/ 25.000',{capex:65000}],['Cobranza operativa +S/ 30.000',{receipts:510000}],['Sin nuevo préstamo',{loans:0}]],
 question:'Si el flujo operativo es S/ 33.000 y el CAPEX S/ 40.000, ¿qué debería comunicar tesorería?',
 options:[['El FCF es −S/ 7.000 y conviene evaluar su cobertura y el calendario de inversiones.',true,'El flujo libre resta CAPEX del efectivo que generaron las operaciones.'],['El FCF es S/ 73.000 porque se deben sumar los flujos de operación e inversión.',false,'Una inversión de capital constituye una salida para calcular el flujo libre.'],['La utilidad contable necesariamente debe reducirse exactamente S/ 7.000.',false,'Utilidad y flujo libre difieren en criterios y cronología.'],['El préstamo recibido demuestra que la operación genera efectivo suficiente.',false,'Un ingreso de financiación no equivale a efectivo operativo.']],
 route:['Identifica los cobros y pagos de las actividades ordinarias.','Resta CAPEX del flujo operativo para obtener el FCF.','Evalúa la necesidad de financiación sin confundirla con rentabilidad.']},
 m4:{title:'Estados bancarios y programación de pagos',subtitle:'Concilia banco y libro, proyecta cinco jornadas e identifica la primera brecha de liquidez.',slide:'14',audio:'m4',fields:[
 ['opening','Saldo de inicio en bancos (S/)',92000],['bankReported','Saldo bancario al cierre (S/)',61500],['minReserve','Saldo operativo mínimo (S/)',60000],
 ['in1','Lunes · cobros (S/)',22000],['out1','Lunes · pagos (S/)',35000],['in2','Martes · cobros (S/)',15000],['out2','Martes · pagos (S/)',21000],['in3','Miércoles · cobros (S/)',7000],['out3','Miércoles · pagos (S/)',25000],['in4','Jueves · cobros (S/)',19000],['out4','Jueves · pagos (S/)',17500],['in5','Viernes · cobros (S/)',18000],['out5','Viernes · pagos (S/)',16000]],
 scenarios:[['Cobranza del miércoles +S/ 12.000',{in3:19000}],['Pago adicional lunes S/ 18.000',{out1:53000}],['Se eleva el saldo mínimo',{minReserve:75000}]],
 question:'Se detecta una diferencia bancaria y una jornada con saldo inferior a la reserva mínima. ¿Qué procede?',
 options:[['Conciliar movimientos y replantear pagos o cobranzas antes de autorizar desembolsos.',true,'Las fechas y diferencias bancarias deben resolverse para conocer disponibilidad.'],['Usar el importe más elevado de los dos saldos y liberar todos los pagos.',false,'No se debe escoger un saldo sin explicar la diferencia entre registros.'],['Omitir los vencimientos de la semana porque la utilidad neta es positiva.',false,'La utilidad del ejercicio no garantiza caja para cada jornada.'],['Registrar automáticamente la diferencia bancaria como ingreso de operación.',false,'Primero deben identificarse movimientos y partidas pendientes.']],
 route:['Compara los saldos internos y los registrados por el banco.','Calcula el cierre de cada jornada y compáralo con el mínimo.','Investiga diferencias y propone una decisión con fechas y respaldos.']},
 m5:{title:'Comité de Tesorería: recomendación a gerencia',subtitle:'Integra balance, rentabilidad, flujo libre y conciliación en una conclusión profesional.',slide:'19',fields:[],scenarios:[],
 question:'La empresa genera utilidades, presenta un flujo libre negativo y tiene compromisos próximos. ¿Qué recomendación resulta defendible?',
 options:[['Revisar cobros, programar obligaciones y ajustar inversiones según liquidez conciliada.',true,'La decisión considera simultáneamente rentabilidad, flujo, vencimientos y banco.'],['Autorizar la totalidad de las inversiones porque el margen neto es positivo.',false,'La rentabilidad no reemplaza la evaluación de flujo libre y calendario de pagos.'],['Suspender todos los cobros a clientes hasta completar el período financiero.',false,'Demorar ingresos agravaría la disponibilidad de efectivo para las obligaciones.'],['Reemplazar el informe de tesorería por el estado de resultados sin conciliación.',false,'El resultado no explica el movimiento bancario ni la caja disponible.']],
 route:['Sintetiza los resultados de las primeras cuatro misiones.','Compara rentabilidad, liquidez, FCF y saldos bancarios conciliados.','Presenta una decisión fundamentada y registra un informe editable.']}
};
const S4_REPORT_SECTIONS=[
 ['Diagnóstico del balance','Analiza activos, pasivos, capital de trabajo y capacidad de pago inmediata.'],
 ['Rentabilidad y sensibilidad','Compara márgenes bruto, operativo y neto; identifica gastos relevantes.'],
 ['Flujo operativo y CAPEX','Interpreta flujos operativos, inversiones, financiación y FCF.'],
 ['Conciliación y calendario','Identifica diferencias banco-libro y primera alerta de liquidez.'],
 ['Recomendación ejecutiva','Sustenta pagos, cobranzas, reducción de gastos o refinanciamiento.']
];
function s4Inputs(id){state.sim.s4Inputs??={};if(!state.sim.s4Inputs[id])state.sim.s4Inputs[id]=Object.fromEntries(S4_MODELS[id].fields.map(f=>[f[0],f[2]]));return state.sim.s4Inputs[id];}
const s4n=x=>Number.isFinite(Number(x))?Math.max(0,Number(x)):0;
const s4Money=x=>Number.isFinite(Number(x))?new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN',minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(x)):'—';
const s4Pct=x=>Number.isFinite(Number(x))?Number(x).toFixed(2).replace('.',',')+' %':'—';
function s4Calc(id){const p=s4Inputs(id),n=k=>s4n(p[k]);
 if(id==='m1'){
  const current=n('bank')+n('ar')+n('stock')+n('otherCurrent'),assets=current+n('fixed'),short=n('ap')+n('shortDebt'),liab=short+n('longDebt'),equity=assets-liab,working=current-short,ratio=short?current/short:0,cashRatio=short?n('bank')/short:0;
  return {rows:[['Activo corriente',s4Money(current)],['Activo total',s4Money(assets)],['Pasivo corriente',s4Money(short)],['Pasivo total',s4Money(liab)],['Patrimonio (residual)',s4Money(equity)],['Capital de trabajo',s4Money(working)],['Razón corriente',ratio.toFixed(2)+' veces'],['Disponibilidad bancaria / pasivo corriente',s4Pct(cashRatio*100)]],bars:[['Caja y bancos',n('bank')],['Cuentas por cobrar',n('ar')],['Pasivo corriente',short]],summary:`Activo ${s4Money(assets)} = pasivos ${s4Money(liab)} + patrimonio ${s4Money(equity)}. La caja cubre ${s4Pct(cashRatio*100)} del pasivo corriente; evalúa además vencimientos y cobranzas.`,values:{assets,current,liab,short,equity,working,ratio,cashRatio,bank:n('bank')}};
 }
 if(id==='m2'){
  const sales=n('sales'),gross=sales-n('cogs'),operating=gross-n('selling')-n('admin'),pre=operating+n('finIncome')-n('finCost')-n('other'),net=pre-n('participation')-n('tax'),margin=k=>sales?k/sales*100:0;
  return {rows:[['Ventas',s4Money(sales)],['Utilidad bruta',s4Money(gross)],['Utilidad operativa',s4Money(operating)],['Utilidad antes de participación e impuesto',s4Money(pre)],['Utilidad neta',s4Money(net)],['Margen bruto',s4Pct(margin(gross))],['Margen operativo',s4Pct(margin(operating))],['Margen neto',s4Pct(margin(net))]],bars:[['Margen bruto',Math.max(0,margin(gross))],['Margen operativo',Math.max(0,margin(operating))],['Margen neto',Math.max(0,margin(net))]],barType:'percent',summary:`El margen operativo es ${s4Pct(margin(operating))} y la utilidad neta ${s4Money(net)}. Un resultado positivo no prueba disponibilidad de efectivo en bancos.`,values:{sales,gross,operating,pre,net,marginGross:margin(gross),marginOperating:margin(operating),marginNet:margin(net)}};
 }
 if(id==='m3'){
  const operating=n('receipts')-n('suppliers')-n('payroll')-n('taxes'),investment=n('assetSale')-n('capex'),finance=n('loans')-n('loanPay'),fcf=operating-n('capex'),netMovement=operating+investment+finance,end=n('opening')+netMovement;
  return {rows:[['Flujo de operación',s4Money(operating)],['Flujo de inversión',s4Money(investment)],['Flujo de financiación',s4Money(finance)],['CAPEX',s4Money(n('capex'))],['Flujo libre (FCF)',s4Money(fcf)],['Variación neta de efectivo',s4Money(netMovement)],['Caja de cierre',s4Money(end)]],bars:[['Cobros operativos',n('receipts')],['Pagos operativos',n('suppliers')+n('payroll')+n('taxes')],['CAPEX',n('capex')]],summary:`El flujo operativo es ${s4Money(operating)}; tras CAPEX, el flujo libre es ${s4Money(fcf)}. La financiación aporta ${s4Money(finance)} netos, sin formar parte del flujo operativo.`,values:{operating,investment,finance,fcf,netMovement,end,capex:n('capex')}};
 }
 if(id==='m4'){
  let sum=n('opening'),daily=[],totalIn=0,totalOut=0,firstShort=-1;
  for(let i=1;i<=5;i++){const incoming=n('in'+i),outgoing=n('out'+i);sum+=incoming-outgoing;totalIn+=incoming;totalOut+=outgoing;daily.push(sum);if(sum<n('minReserve')&&firstShort<0)firstShort=i-1;}
  const diff=n('bankReported')-sum,dayNames=['lunes','martes','miércoles','jueves','viernes'];
  return {rows:[['Saldo inicial',s4Money(n('opening'))],['Total de cobros',s4Money(totalIn)],['Total de pagos',s4Money(totalOut)],['Saldo según control interno',s4Money(sum)],['Saldo según estado bancario',s4Money(n('bankReported'))],['Diferencia por conciliar',s4Money(diff)],['Reserva mínima',s4Money(n('minReserve'))],['Primera alerta',firstShort<0?'Sin déficit en la semana':dayNames[firstShort]]],bars:[],daily,minReserve:n('minReserve'),summary:`El libro proyecta ${s4Money(sum)} y el banco muestra ${s4Money(n('bankReported'))}: diferencia ${s4Money(diff)}. ${firstShort<0?'No hay cierres inferiores a la reserva mínima.':'La primera insuficiencia frente a la reserva ocurre el '+dayNames[firstShort]+'.'}`,values:{closing:sum,bankReported:n('bankReported'),diff,firstShort,minReserve:n('minReserve'),daily,totalIn,totalOut}};
 }
 const a=s4Calc('m1').values,b=s4Calc('m2').values,c=s4Calc('m3').values,d=s4Calc('m4').values;
 return {rows:[['Liquidez corriente',a.ratio.toFixed(2)+' veces'],['Utilidad neta',s4Money(b.net)],['Margen operativo',s4Pct(b.marginOperating)],['Flujo operativo',s4Money(c.operating)],['Flujo libre (FCF)',s4Money(c.fcf)],['Saldo final conciliable',s4Money(d.closing)],['Diferencia banco-libro',s4Money(d.diff)]],bars:[],summary:`Rentabilidad neta ${s4Money(b.net)}; FCF ${s4Money(c.fcf)} y diferencia por conciliar ${s4Money(d.diff)}. La recomendación debe relacionar esos tres indicadores con los vencimientos.`,values:{a,b,c,d}};
}
function s4LineChart(daily,minReserve){const ymin=Math.min(minReserve,0,...daily)*.95, ymax=Math.max(minReserve,...daily)*1.05,span=Math.max(1,ymax-ymin),ys=x=>138-(x-ymin)/span*108,pts=daily.map((x,i)=>[46+i*96,ys(x)]),line=pts.map(x=>x.join(',')).join(' ');
 return `<div class="s4-forecast"><h4>Proyección de cierre diario · S/</h4><svg viewBox="0 0 500 180" role="img" aria-label="Gráfico de cinco cierres diarios y reserva mínima"><line x1="28" x2="472" y1="${ys(minReserve)}" y2="${ys(minReserve)}" stroke="#dc8038" stroke-width="2" stroke-dasharray="5 5"/><polyline points="${line}" fill="none" stroke="#007b95" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${daily[i]<minReserve?'#d75b42':'#008b9c'}"/><text x="${x}" y="164" text-anchor="middle" font-size="12" fill="currentColor">${['Lun','Mar','Mié','Jue','Vie'][i]}</text>`).join('')}</svg><p>Reserva mínima: <strong>${s4Money(minReserve)}</strong></p><div class="s4-daily">${daily.map((v,i)=>`<div class="${v<minReserve?'s4-alert':''}"><small>${['Lunes','Martes','Miércoles','Jueves','Viernes'][i]}</small><strong>${s4Money(v)}</strong></div>`).join('')}</div></div>`;}
function s4Metrics(id){const c=s4Calc(id),max=Math.max(1,...c.bars.map(x=>Math.abs(x[1])));
 return `<div class="s3-calc-panel s4-metric-panel" id="s4Computed"><h3>Tablero financiero · Resultados actualizados</h3><div class="s3-metric-grid">${c.rows.map(([k,v])=>`<div><small>${esc(k)}</small><strong>${esc(v)}</strong></div>`).join('')}</div>${c.bars.length?`<div class="s3-bars">${c.bars.map(([label,v])=>`<div class="s3-bar-row"><span>${esc(label)}</span><div class="s3-bar-track"><i style="width:${Math.max(0,100*Math.abs(v)/max).toFixed(2)}%"></i></div><strong>${c.barType==='percent'?s4Pct(v):s4Money(v)}</strong></div>`).join('')}</div>`:''}${c.daily?s4LineChart(c.daily,c.minReserve):''}<p class="s3-result-interpretation">${esc(c.summary)}</p></div>`;
}
function s4Fields(id){const d=S4_MODELS[id],p=s4Inputs(id);if(!d.fields.length)return s4Metrics(id);return `<section class="s3-input-panel"><div class="s3-lab-toolbar"><h3>Variables del escenario</h3><button class="btn secondary" data-s4-autofill>✦ Restablecer datos del caso</button></div><div class="s3-entry-grid">${d.fields.map(([k,l])=>`<label>${esc(l)}<input type="number" min="0" step="any" inputmode="decimal" data-s4-field="${k}" value="${esc(p[k])}"/></label>`).join('')}</div><div class="s3-scenarios"><strong>¿Qué pasaría si…?</strong>${d.scenarios.map(([l],i)=>`<button class="mini-tab" data-s4-scenario="${i}">${esc(l)}</button>`).join('')}</div></section>${s4Metrics(id)}`;}
function s4Decision(id){const d=S4_MODELS[id],ms=mstate(id),locked=ms.correct||ms.route||ms.attempts>=2;
 if(!ms.order)ms.order=variedOrder(d.options,Math.max(0,Number(id[1])-1),'lab');
 const buttons=ms.order.map((idx,pos)=>{const x=d.options[idx];return `<button class="option-button ${ms.selected===idx?'selected':''} ${ms.attempts>=2&&!ms.correct&&x[1]?'correct-reveal':''}" data-s4-opt="${idx}" ${locked?'disabled':''}><strong>${'ABCD'[pos]}.</strong><span>${esc(x[0])}</span></button>`;}).join('');let fb='';
 if(ms.correct||ms.route){fb=`<div class="feedback success"><strong>${ms.route?'Ruta correcta revisada.':'Decisión correcta.'}</strong> ${esc(d.options.find(x=>x[1])[2])}</div>${feedbackCards([{label:'Fundamento financiero',text:d.options.find(x=>x[1])[2]},{label:'Aplicación al escenario',text:s4Calc(id).summary},{label:'Criterio de decisión',text:'Relaciona la cifra con el reporte, los vencimientos y la liquidez.'}])}${optionRationale(d.options)}`;}
 else if(ms.attempts===1){fb=`<div class="feedback error"><strong>Primer intento: revisa tu respuesta.</strong> ${esc(d.options[ms.selected][2])}</div>${feedbackCards([{label:'Pista 1',text:d.route[0]},{label:'Pista 2',text:d.route[1]},{label:'Revisa las cifras',text:'Modifica una variable y contrasta el indicador calculado con la decisión propuesta.'}])}`;}
 else if(ms.attempts>=2){fb=`<div class="feedback error"><strong>Segundo intento: analiza la alternativa seleccionada.</strong> ${esc(d.options[ms.selected][2])}</div><div class="route-b"><h3>🧭 Ruta correcta</h3><ol>${d.route.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><strong>Respuesta fundamentada:</strong> ${esc(d.options.find(x=>x[1])[0])}</p>${optionRationale(d.options)}<button class="btn primary" data-s4-route>Completar Ruta correcta</button></div>`;}
 return `<section class="s3-decision"><h3>Decisión sustentada</h3><p>${esc(d.question)}</p><div class="question-options">${buttons}</div>${!locked?`<button class="btn primary" data-s4-check ${ms.selected===null?'disabled':''}>Comprobar decisión · intento ${ms.attempts+1}/2</button>`:''}${fb}</section>`;}
function s4DefaultReport(){const a=s4Calc('m1'),b=s4Calc('m2'),c=s4Calc('m3'),d=s4Calc('m4');return {
 0:`${a.summary} Analizar vencimientos de pasivos corrientes y recuperación de cuentas por cobrar.`,
 1:`${b.summary} Comparar el caso original con un aumento de gastos administrativos de S/ 15.000 y una reducción del costo de ventas de S/ 20.000.`,
 2:`${c.summary} Vincular inversiones con la capacidad de generar recursos propios.`,
 3:`${d.summary} Investigar partidas de conciliación y reprogramar pagos que reduzcan el saldo por debajo de la reserva mínima.`,
 4:'Recomendación a gerencia: gestionar oportunamente las cuentas por cobrar, revisar gastos, programar pagos conforme a disponibilidades conciliadas y evaluar el CAPEX antes de asumir nuevas obligaciones.'};}
function s4Editor(){const b=state.sim.builder||(state.sim.builder={});b.s4Report??=s4DefaultReport();return `<section class="mission-card s3-editor" id="informeS4"><h3>Informe ejecutivo de tesorería · editable</h3><p>Integra los resultados de las cuatro misiones y prepara la recomendación para la gerencia.</p><div class="s3-editor-grid">${S4_REPORT_SECTIONS.map(([heading],i)=>`<label><strong>${esc(heading)}</strong><textarea rows="4" data-s4-report="${i}">${esc(b.s4Report[i]||'')}</textarea></label>`).join('')}</div><div class="report-actions"><button class="btn primary" data-s4-export>↓ Descargar Word editable</button><button class="btn secondary" data-s4-refresh-report>↻ Actualizar propuesta con cifras</button><button class="btn secondary" data-s4-preview>▤ Vista previa</button><a class="btn secondary" href="recursos/documentos/EXCEL_TESORERIA_SESION_4.xlsx" download>↓ Descargar Excel de cinco hojas</a></div><div id="s4ReportPreview" hidden></div></section>`;}
function s4Bind(id){const host=$('#missionPanel'),d=S4_MODELS[id],p=s4Inputs(id),ms=mstate(id);
 host.querySelectorAll('[data-s4-field]').forEach(el=>el.addEventListener('input',()=>{p[el.dataset.s4Field]=el.value;save();const pane=host.querySelector('#s4Computed');if(pane){const tmp=document.createElement('div');tmp.innerHTML=s4Metrics(id);pane.replaceWith(tmp.firstElementChild);}renderAuditSide();renderExecutive();}));
 host.querySelector('[data-s4-autofill]')?.addEventListener('click',()=>{state.sim.s4Inputs[id]=Object.fromEntries(d.fields.map(x=>[x[0],x[2]]));save();renderSimulator();});
 host.querySelectorAll('[data-s4-scenario]').forEach(b=>b.addEventListener('click',()=>{Object.assign(p,d.scenarios[Number(b.dataset.s4Scenario)][1]);save();renderSimulator();}));
 host.querySelectorAll('[data-s4-opt]').forEach(b=>b.addEventListener('click',()=>{ms.selected=Number(b.dataset.s4Opt);save();renderMission();}));
 host.querySelector('[data-s4-check]')?.addEventListener('click',()=>{if(ms.selected===null)return;ms.attempts=Math.min(2,ms.attempts+1);ms.correct=!!d.options[ms.selected][1];if(ms.correct)state.sim.completed[id]=true;save();playCue(ms.correct?'confirm':'soft');renderSimulator();});
 host.querySelector('[data-s4-route]')?.addEventListener('click',()=>{ms.route=true;ms.selected=d.options.findIndex(x=>x[1]);state.sim.completed[id]=true;save();playCue('confirm');renderSimulator();});
 host.querySelectorAll('[data-s4-report]').forEach(el=>el.addEventListener('input',()=>{state.sim.builder.s4Report[el.dataset.s4Report]=el.value;save();}));
 host.querySelector('[data-s4-export]')?.addEventListener('click',()=>{const sections=S4_REPORT_SECTIONS.map(([heading],i)=>({heading,paragraph:state.sim.builder.s4Report[i]||''}));window.AUD14_EXPORT?.exportDocx(sections,'Informe_Ejecutivo_Tesoreria_Sesion_4.docx','4');});
 host.querySelector('[data-s4-refresh-report]')?.addEventListener('click',()=>{state.sim.builder.s4Report=s4DefaultReport();save();renderSimulator();});
 host.querySelector('[data-s4-preview]')?.addEventListener('click',()=>{const el=host.querySelector('#s4ReportPreview');el.innerHTML=S4_REPORT_SECTIONS.map(([heading],i)=>`<h4>${esc(heading)}</h4><p>${esc(state.sim.builder.s4Report[i]||'')}</p>`).join('');el.hidden=false;});
 bindSessionMedia(host);bindMissionNav(host);
}
function s4RenderMission(id){const d=S4_MODELS[id];$('#missionPanel').innerHTML=`<article class="mission-card s3-mission"><p class="eyebrow">${esc(MISSION_META[state.sim.current].title)}</p><h2>${esc(d.title)}</h2><p class="mission-context">${esc(d.subtitle)}</p>${missionSlide(d.slide,d.title)}${d.video?shortMediaCue(d.video):''}${d.audio?audioCue(d.audio):''}${s4Fields(id)}${s4Decision(id)}${id==='m5'?s4Editor():''}${missionNav()}</article>`;s4Bind(id);}
renderM1=function(){s4RenderMission('m1')};renderM2=function(){s4RenderMission('m2')};renderM3=function(){s4RenderMission('m3')};renderM4=function(){s4RenderMission('m4')};renderM5=function(){s4RenderMission('m5')};
renderAuditSide=function(){const host=$('#auditSidePanel'),id=MISSION_META[state.sim.current].id,done=MISSION_META.filter(x=>state.sim.completed[x.id]).length,c=s4Calc(id);
 host.innerHTML=`<p class="eyebrow">Centro de Control Financiero · IPN</p><div class="solidity ${done>=5?'green':done>=2?'amber':'red'}"><span></span><div><strong>${done>=5?'Recorrido completado':done>=2?'Análisis en desarrollo':'Iniciando análisis'}</strong><small>${done}/5 misiones</small></div></div><div class="s3-aside-summary"><h3>Lectura del escenario</h3><p>${esc(c.summary)}</p></div><h3>Misiones</h3><div class="side-steps">${MISSION_META.map((m,i)=>`<button data-jump-side="${i}" class="${state.sim.current===i?'active':''} ${state.sim.completed[m.id]?'done':''}"><span>${i+1}</span><div><strong>${esc(m.short)}</strong><small>${state.sim.completed[m.id]?'Resuelta':state.sim.current===i?'Actual':'Pendiente'}</small></div></button>`).join('')}</div><a class="s4-excel-link" href="recursos/documentos/EXCEL_TESORERIA_SESION_4.xlsx" download>↓ Excel complementario de cinco hojas</a>`;
 host.querySelectorAll('[data-jump-side]').forEach(b=>b.addEventListener('click',()=>{state.sim.current=Number(b.dataset.jumpSide);save();renderSimulator();scrollToTarget('#missionPanel');}));};
renderExecutive=function(){const done=MISSION_META.filter(m=>state.sim.completed[m.id]).length;const a=s4Calc('m1'),b=s4Calc('m2'),c=s4Calc('m3'),d=s4Calc('m4');$('#simExecutiveReport').innerHTML=`<div class="report-placeholder"><strong>Tablero ejecutivo · ${done} de 5 decisiones</strong><span><b>Balance:</b> ${esc(a.rows.find(x=>x[0]==='Razón corriente')[1])} de liquidez corriente · <b>Rentabilidad:</b> ${esc(b.rows.find(x=>x[0]==='Margen neto')[1])} de margen neto · <b>FCF:</b> ${esc(c.rows.find(x=>x[0]==='Flujo libre (FCF)')[1])} · <b>Banco:</b> diferencia ${esc(d.rows.find(x=>x[0]==='Diferencia por conciliar')[1])}. Los datos del tablero se actualizan cuando cambias las variables.</span></div>`;};
renderTrace=function(){const list=[['Balance','Recursos y obligaciones'],['Resultados','Márgenes y sensibilidad'],['Flujo','Operación, CAPEX y FCF'],['Bancos','Conciliación y pagos'],['Gerencia','Informe ejecutivo']];$('#traceChain').innerHTML=list.map((x,i)=>`<button class="trace-node trace-done"><span>✓</span><strong>${esc(x[0])}</strong><small>${esc(x[1])}</small></button>${i<list.length-1?'<i>→</i>':''}`).join('');};
renderCase=function(){const s=DATA.simulator;$('#caseBody').innerHTML=`<div class="case-summary"><button class="case-ppt-cue" data-case-slide="assets/ppt/slide-16.jpg"><img src="assets/ppt/slide-16.jpg" alt="Estado de resultados de la sesión 4"><span><strong>Presentación de la sesión 4</strong><small>Toca para ampliar</small></span></button><p>${esc(s.caseText)}</p><h3>Datos del caso</h3><ul>${s.facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;$('#caseBody').querySelector('[data-case-slide]')?.addEventListener('click',()=>openImage('assets/ppt/slide-16.jpg','Caso financiero'));};
renderReport=function(){renderClosingIntro();const concepts=DATA.concepts.filter(c=>{const a=conceptState(c);return a.correct||a.route;}).length,lab=MISSION_META.filter(m=>state.sim.completed[m.id]).length,quiz=state.quiz.questionIds.filter(i=>{const a=quizAns(i);return a.correct||a.route;}).length;$('#reportStats').innerHTML=`<div class="stat-grid"><div><span>Tarjetas</span><strong>${concepts}/6</strong></div><div><span>Laboratorio</span><strong>${lab}/5</strong></div><div><span>Informe</span><strong>Editable</strong></div><div><span>Comprobación</span><strong>${quiz}/8</strong></div></div>`;$('#reflection').value=state.reflection||'';};
reportText=function(){return `Instituto Peruano de Negocios · Asistente de Tesorería · Sesión 4\nReportes, Flujo de Caja, Estados de Cuenta y Reportes de Tesorería\n${MISSION_META.map(m=>m.title+': '+(state.sim.completed[m.id]?'Completada':'Pendiente')).join('\n')}\n\n${S4_REPORT_SECTIONS.map(([h],i)=>h+'\n'+(state.sim.builder?.s4Report?.[i]||'')).join('\n\n')}\n\nReflexión final: ${state.reflection||''}`;};

document.addEventListener('DOMContentLoaded',()=>{initTheme();bindGlobal();renderIntro();renderConceptCards();go(state.section||'inicio');});
})();

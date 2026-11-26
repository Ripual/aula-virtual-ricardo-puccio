/* Complemento didáctico autorizado. No altera el motor de navegación, preguntas ni visores. */
(()=>{'use strict';
const glossary=window.FINANCIAL_GLOSSARY||{};
const ALL=Object.keys(glossary);
const groups={concept:['Liquidez','Balance general'],m1:['Balance general','Liquidez'],m2:['Estado de resultados'],m3:['Flujo de efectivo','Flujo libre (FCF)'],m4:['Liquidez','Flujo de efectivo'],m5:['Liquidez','Estado de resultados','Flujo libre (FCF)']};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let panel,selected='Liquidez';
function build(){panel=document.createElement('aside');panel.id='financialGlossaryPanel';panel.className='financial-gloss-panel';panel.hidden=true;panel.setAttribute('aria-label','Glosario de Tesorería');panel.innerHTML='<div class="financial-gloss-head"><div><span>CONSULTA SIN SALIR DE LA ACTIVIDAD</span><strong>Glosario aplicado de tesorería</strong></div><button type="button" class="financial-gloss-close" aria-label="Cerrar glosario" data-glossary-close>×</button></div><div class="financial-gloss-nav" id="financialGlossaryTerms"></div><div id="financialGlossaryDetails" class="financial-gloss-details" tabindex="0"></div>';document.body.appendChild(panel);renderTerms();renderTerm('Liquidez');}
function renderTerms(){const nav=panel.querySelector('#financialGlossaryTerms');nav.innerHTML=ALL.map(k=>'<button type="button" class="financial-term-btn" data-glossary-term="'+esc(k)+'">'+esc(k)+'</button>').join('');}
function renderTerm(k){selected=glossary[k]?k:'Liquidez';const t=glossary[selected];if(!t)return;panel.querySelectorAll('.financial-term-btn').forEach(b=>b.classList.toggle('active',b.dataset.glossaryTerm===selected));panel.querySelector('#financialGlossaryDetails').innerHTML='<h3>'+esc(selected)+' — '+esc(t.name)+'</h3><div><strong>¿Qué significa realmente?</strong><p>'+esc(t.meaning)+'</p></div><div><strong>Ejemplo práctico</strong><p>'+esc(t.case)+'</p></div><div><strong>¿Cómo orienta una decisión?</strong><p>'+esc(t.decision)+'</p></div><div><strong>¿Qué pasa si se interpreta mal?</strong><p>'+esc(t.risk)+'</p></div>';
 panel.querySelector('#financialGlossaryDetails').scrollTop=0;
}
function glossaryHost(){
 const dialogs=Array.from(document.querySelectorAll('dialog[open]'));
 const active=dialogs.length?dialogs[dialogs.length-1]:null;
 if(active)return active.querySelector('.modal-shell')||active;
 return document.fullscreenElement||document.querySelector('body.presentation-mode .app-shell')||document.body;
}
function open(k){const host=glossaryHost();if(panel.parentElement!==host)host.appendChild(panel);panel.hidden=false;renderTerm(k||selected);} 
function close(){if(panel){panel.hidden=true;document.body.appendChild(panel);}}
function inlineStrip(keys){const wrap=document.createElement('div');wrap.className='glossary-context-strip';wrap.setAttribute('data-glossary-inline','');const strong=document.createElement('strong');strong.textContent='Consulta de términos:';wrap.appendChild(strong);keys.filter(k=>glossary[k]).forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.glossaryTerm=k;b.textContent=k;wrap.appendChild(b);});return wrap;}
function augment(){const c=document.getElementById('conceptReadArea');if(c&&!c.querySelector('[data-glossary-inline]')){let n=1;const text=document.querySelector('#conceptCounter')?.textContent||'1';const m=text.match(/\d+/);if(m)n=+m[0];const per=[['Liquidez','Balance general'],['Balance general','Liquidez'],['Estado de resultados'],['Estado de resultados'],['Flujo de efectivo','Flujo libre (FCF)'],['Liquidez','Flujo de efectivo']];c.prepend(inlineStrip(per[Math.max(0,Math.min(5,n-1))]));}
 const host=document.getElementById('missionPanel');if(host&&!host.querySelector('[data-glossary-inline]')){const node=host.querySelector('.mission-card');if(node){const match=node.textContent.match(/Misión\s+(\d)/i);const i=match?+match[1]:1;const strip=inlineStrip(groups['m'+i]||groups.concept);const p=node.querySelector('.mission-context');if(p)p.after(strip);else node.prepend(strip);}}}
function init(){build();document.addEventListener('click',e=>{const openButton=e.target.closest('[data-glossary-open]');if(openButton){e.preventDefault();open(openButton.dataset.glossaryOpen);return;}const termButton=e.target.closest('[data-glossary-term]');if(termButton){e.preventDefault();if(panel.hidden)open(termButton.dataset.glossaryTerm);else renderTerm(termButton.dataset.glossaryTerm);return;}if(e.target.closest('[data-glossary-close]')){e.preventDefault();close();}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();close();}},true);
 const c=document.getElementById('conceptModalBody'),m=document.getElementById('missionPanel');[c,m].filter(Boolean).forEach(el=>new MutationObserver(augment).observe(el,{childList:true,subtree:false}));const co=document.getElementById('conceptModal');co?.addEventListener('close',close);
 document.addEventListener('fullscreenchange',()=>{if(panel&&!panel.hidden){const host=glossaryHost();if(panel.parentElement!==host)host.appendChild(panel);}});
 augment();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

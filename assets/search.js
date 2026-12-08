'use strict';
const normalize=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const includesWords=(haystack,query)=>normalize(query).split(/\s+/).filter(Boolean).every(term=>normalize(haystack).includes(term));
if(typeof module!=='undefined')module.exports={normalize,includesWords};
if(typeof document!=='undefined'){
 const search=document.getElementById('search'),count=document.getElementById('count'),none=document.getElementById('empty'),reset=document.getElementById('reset');
 const groups=[...document.querySelectorAll('details[data-chapter]')], cards=groups.flatMap(g=>[...g.querySelectorAll('details[data-topic]')]);
 const entries=cards.flatMap(c=>[...c.querySelectorAll('details.tx-entry')]);
 const nav=document.getElementById('view-nav'),back=document.getElementById('view-back'),notice=document.getElementById('detail-notice');
 const audit=document.getElementById('pruefstand');
 const auditList=document.getElementById('audit-items');
 if(audit&&auditList){
  const missing=entries.filter(e=>e.dataset.audit==='missing'),partial=entries.filter(e=>e.dataset.audit==='partial');
  for(const entry of [...missing,...partial]){
   const li=document.createElement('li'),a=document.createElement('a');
   a.href='#'+entry.id;
   a.textContent=entry.querySelector('summary').textContent;
   li.append(a,entry.dataset.audit==='missing'?' · Empfehlung noch nicht übernommen':' · Textfragment, Abgleich offen');
   auditList.append(li);
  }
  document.getElementById('audit-count').textContent=`Prüfstand: ${missing.length} ohne übernommene Empfehlung, ${partial.length} mit Textfragment`;
  audit.hidden=false;
 }
 const body=document.body;
 const childMenu=document.getElementById('child-menu');
 const childTabs=document.getElementById('child-tabs');
 const childPages=[...document.querySelectorAll('[data-child-page]')];
 const childLinks=[...document.querySelectorAll('[data-child-nav] a')];
 const topicIndex=document.getElementById('leitlinien');
 childMenu.addEventListener('keydown',event=>{
  if(event.key==='Escape'){childMenu.open=false;childMenu.querySelector('summary').focus();}
 });
 document.addEventListener('click',event=>{
  if(!childMenu.contains(event.target)||event.target.closest('a'))childMenu.open=false;
 });
 let selection=null, overviewOpen=null, matchesOpen=null;
 function update(){
  if(selection)return;
  const filtering=Boolean(normalize(search.value));
  if(filtering&&!matchesOpen)matchesOpen=new Map(groups.map(x=>[x,x.open]));
  let visible=0;
  for(const g of groups){
   const nested=[...g.querySelectorAll('details[data-topic]')];let any=false;
   for(const c of nested){
    const show=!filtering||includesWords(c.textContent+' '+c.dataset.words+' '+c.dataset.topic,search.value);
    c.hidden=!show;any||=show;if(show)visible++;
   }
   g.hidden=!any;
   if(filtering)g.open=any;else if(matchesOpen)g.open=matchesOpen.get(g);
  }
  if(!filtering)matchesOpen=null;
  count.textContent=filtering?visible+' von '+cards.length+' Themen':cards.length+' Themen in '+groups.length+' Oberpunkten';
  none.hidden=visible!==0;
 }
 function navigate(id){if(location.hash.slice(1)===id)route();else location.hash=id;}
 function route(){
  let id;
  try{id=decodeURIComponent(location.hash.slice(1));}catch{id='';}
  const target=document.getElementById(id);
  const card=target?.closest('details[data-topic]')||null;
  const entry=target?.matches('details.tx-entry')?target:null;
  const page=target?.closest('[data-child-page]');
  const inChildChapter=card?.id==='neo'||card?.id==='paed';
  const activePage=page?.id||(inChildChapter?'kinder-leitlinien':'');
  childMenu.open=false;
  childMenu.classList.toggle('is-current',Boolean(activePage));
  childTabs.hidden=!activePage;
  for(const panel of childPages)panel.hidden=panel!==page;
  for(const link of childLinks){
   if(link.hash==='#'+activePage)link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
  }
  topicIndex.hidden=Boolean(page);
  if(page){
   body.dataset.view='child';
   if(target.matches('details'))target.open=true;
   const heading=page.querySelector('h2');
   heading?.focus({preventScroll:true});
   if(target.classList.contains('peds-anchor')||target===page)window.scrollTo({top:0,behavior:'instant'});
   else target.scrollIntoView({block:'start',behavior:'instant'});
   return;
  }
  if(card){
   if(!selection)overviewOpen=new Map(groups.map(g=>[g,g.open]));
   selection=card;
   const group=card.closest('details[data-chapter]');
   const local=[...card.querySelectorAll('details.tx-entry')];
   const shown=entry||(local.length===1?local[0]:null);
   body.dataset.view=shown?'entry':'topic';
   for(const g of groups){g.hidden=g!==group;if(g===group)g.open=true;}
   for(const c of cards){c.hidden=c!==card;if(c===card)c.open=true;}
   for(const item of entries){item.hidden=Boolean(shown&&item!==shown);item.open=item===shown;}
   nav.hidden=false;notice.hidden=false;
   if(inChildChapter){
    back.href=entry&&!entry.id.startsWith('paed-ambulant-')?'#'+card.id:'#kinder-leitlinien';
    back.textContent=back.hash==='#kinder-leitlinien'?'Zur Übersicht der Kinderleitlinien':'Zu den pädiatrischen Unterpunkten';
   }else{
    back.href=entry?'#'+card.id:'#leitlinien';back.textContent=entry?'Zurück zu den Unterpunkten':'Zurück zur Themenübersicht';
   }
   none.hidden=true;
   const focus=shown||card;
   focus.querySelector('summary')?.setAttribute('tabindex','-1');
   focus.querySelector('summary')?.focus({preventScroll:true});
   window.scrollTo?.(0,0);
   return;
  }
  const hadDetail=Boolean(selection)||body.dataset.view==='child';
  selection=null;delete body.dataset.view;
  nav.hidden=true;notice.hidden=true;
  for(const c of cards){c.open=false;c.hidden=false;}
  for(const item of entries){item.hidden=false;item.open=false;}
  if(overviewOpen){for(const [g,opened] of overviewOpen)g.open=opened;overviewOpen=null;}
  update();
  if(target?.matches('details[data-chapter]'))target.open=true;
  if(target?.matches('.credits'))target.open=true;
  if(hadDetail&&target) target.scrollIntoView?.({block:'start',behavior:'instant'});
 }
 for(const card of cards){
  const summary=card.querySelector('summary');
  summary.addEventListener('click',event=>{event.preventDefault();navigate(card.id);});
 }
 for(const entry of entries){
  entry.querySelector('summary').addEventListener('click',event=>{event.preventDefault();navigate(entry.id);});
 }
 search.addEventListener('input',update);
 reset.addEventListener('click',()=>{search.value='';update();search.focus();});
 for(const node of document.querySelectorAll('[data-js]'))node.hidden=false;
 window.addEventListener('hashchange',route);
 route();
}

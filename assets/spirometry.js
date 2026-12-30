'use strict';
(()=>{
 const num=(raw,max)=>{
  const s=String(raw??'').trim();
  if(!/^(?:[0-9]{1,3})(?:[.,][0-9]{1,3})?$/.test(s))return null;
  const n=Number(s.replace(',','.'));
  return n>0&&n<=max?n:null;
 };
 const blank=v=>String(v??'').trim()==='';
 const msg=(title,body,metrics=[])=>({title,body,metrics});
 function calculate(f){
  if(!['adult','school','young'].includes(f.age))return msg('Altersgruppe fehlt','Bitte Altersgruppe wählen.');
  if(f.age==='young')return msg('Keine automatisierte Auswertung unter sechs Jahren','Messverfahren, Referenz und Befund kinder­pneumologisch beurteilen.');
  if(!f.quality)return msg('Messqualität nicht bestätigt','Zuerst Messmanöver, Reproduzierbarkeit und die zum Befund passenden Referenzgrenzen prüfen.');
  const fev=num(f.fev,15),fvc=num(f.fvc,15),lln=num(f.ratio,100),fvcLln=num(f.fvcLln,15);
  if([fev,fvc,lln,fvcLln].includes(null))return msg('Werte fehlen oder sind ungültig','FEV₁, FVC und FVC-Normgrenze in Litern eingeben. Die untere Normgrenze FEV₁/FVC in Prozent eingeben, zum Beispiel 72 statt 0,72.');
  if(lln<1||fev>fvc)return msg('Einheiten oder Messwerte prüfen','Quotient-Normgrenze als Prozentwert eingeben. Ein FEV₁ über FVC in den eingegebenen Messwerten fachlich prüfen.');
  const metrics=[];
  const fmt=(n,d=1)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
  const ratio=100*fev/fvc;
  metrics.push('FEV₁/FVC: '+fmt(ratio,2)+' % · untere Normgrenze: '+fmt(lln,2)+' %');
  metrics.push('FVC: '+fmt(fvc,3)+' l · untere Normgrenze: '+fmt(fvcLln,3)+' l');
  const has2=(a,b)=>![a,b].some(blank),hasAny=(a,b)=>![a,b].every(blank);
  const postFev=num(f.fevPost,15),postFvc=num(f.fvcPost,15);
  if(!blank(f.fevPost)&&!blank(f.fvcPost)&&postFev!==null&&postFvc!==null&&postFev>postFvc)return msg('Nachwerte prüfen','FEV₁ nach Bronchodilatation darf für diese Auswertung FVC nach Bronchodilatation nicht überschreiten.');
  for(const [name,base,p,s] of [['FEV₁',fev,f.fevPost,f.fevPred],['FVC',fvc,f.fvcPost,f.fvcPred]]){
   if(!hasAny(p,s))continue;
   const post=num(p,15),pred=num(s,15);
   if(!has2(p,s)||post===null||pred===null){metrics.push(name+': keine ERS/ATS-Reaktionswertung; Nach- und Sollwert in l prüfen.');continue;}
   const change=post-base, percent=100*change/pred;
   const upper = percent > 10 + 1e-9;
   metrics.push(name+' nach Bronchodilatation: '+fmt(change*1000,0)+' ml · '+fmt(percent,2)+' % des Sollwerts · '+(upper?'ERS/ATS-Schwelle überschritten':'ERS/ATS-Schwelle nicht überschritten')+'. Das beweist oder widerlegt Asthma nicht.');
  }
  const obstruction=ratio<lln-1e-9,smallFvc=fvc<fvcLln-1e-9;
  if(obstruction&&smallFvc)return msg('Obstruktives Muster mit niedriger FVC','Eine zusätzliche Restriktion ist möglich, aber nicht bewiesen. Gesamtlungenkapazität (TLC) zur Abklärung erwägen und Messqualität prüfen.',metrics);
  if(obstruction)return msg('Obstruktives Muster','Klinisch einordnen; bei Asthmaverdacht Bronchodilatationsprüfung beziehungsweise Nachweis variabler Atemwegsobstruktion im NVL-Diagnostikpfad prüfen.',metrics);
  if(smallFvc)return msg('Niedrige FVC bei nicht erniedrigtem Quotienten','Keine gesicherte Restriktion. Messqualität überprüfen; bei klinischem Verdacht Gesamtlungenkapazität (TLC) bestimmen.',metrics);
  return msg('Quotient und FVC nicht unter den eingegebenen Normgrenzen','Ein unauffälliger Einzelbefund schließt Asthma nicht aus. Bei passender Anamnese weitere Diagnostik nach NVL prüfen, statt allein aus den Zahlen eine Therapiestufe festzulegen.',metrics);
 }
 if(typeof module!=='undefined')module.exports={calculate};
 if(typeof document==='undefined')return;
 const find=id=>document.getElementById('sp-'+id), form=find('form');
 if(!form)return;
 const result=find('result'),list=find('result-metrics');
 const clear=()=>{result.hidden=true;list.replaceChildren();find('result-title').textContent='';find('result-body').textContent='';};
 // Display only the state of the required inputs. Do not evaluate any result here.
 function inputProgress(){
   const panel=find('progress');
   if(!panel)return;
   const group=find('age').value;
   panel.hidden=group==='young';
   if(panel.hidden)return;
   const fev=num(find('fev').value,15), fvc=num(find('fvc').value,15);
   const fields=[['Altersgruppe wählen',['adult','school'].includes(group)],
     ['Messqualität prüfen',find('quality').checked],
     ['Messwerte prüfen',fev!==null && fvc!==null && fev<=fvc],
     ['Normgrenzen prüfen',num(find('ratio').value,100)>=1 && num(find('fvc-lln').value,15)!==null]];
   const pending=fields.filter(([,ok])=>!ok), label=panel.querySelector('strong');
   const text=pending.length?'Noch '+pending.length+(pending.length===1?' Abschnitt':' Abschnitte')+' · '+pending[0][0]:'Pflichtangaben ausgefüllt · Werte prüfen';
   if(label.textContent!==text)label.textContent=text;
   panel.querySelector('progress').value=fields.length-pending.length;
 }
 for (const event of ['input','change']) form.addEventListener(event,inputProgress);
 form.addEventListener('reset',()=>setTimeout(inputProgress,0));
 window.addEventListener('pageshow',inputProgress);
 inputProgress();
 form.addEventListener('reset',clear);
 form.addEventListener('input',clear);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const val=id=>find(id).value;
  const o=calculate({age:val('age'),quality:find('quality').checked,fev:val('fev'),fvc:val('fvc'),ratio:val('ratio'),fvcLln:val('fvc-lln'),fevPost:val('fev-post'),fevPred:val('fev-pred'),fvcPost:val('fvc-post'),fvcPred:val('fvc-pred')});
  find('result-title').textContent=o.title;
  find('result-body').textContent=o.body;
  list.replaceChildren(...o.metrics.map(v=>{const li=document.createElement('li');li.textContent=v;return li;}));
  result.hidden=false;
 });
})();

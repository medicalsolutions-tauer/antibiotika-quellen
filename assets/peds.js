'use strict';

(() => {
  const data = typeof module !== 'undefined' ? require('./peds-data.js') : PEDS_DATA;
  const {rows, conditions} = data;
  const fmt = (n, digits = 2) => new Intl.NumberFormat('de-DE', {maximumFractionDigits: digits}).format(n);
  const decimal = raw => /^\d+(?:[.,]\d{1,2})?$/.test(String(raw).trim()) ? Number(String(raw).trim().replace(',', '.')) : NaN;

  function compute(key, rawWeight, rawMonths, checked, drug, product, rawRate = '') {
    const row = Object.hasOwn(rows, key) ? rows[key] : null;
    if (!row || row.label !== drug) throw Error('Bitte Wirkstoff und Krankheitsbild auswählen.');
    const strength = row.products.find(([value]) => String(value) === product);
    if (!strength) throw Error('Die genaue Wirkstärke auf der Flasche auswählen.');
    const months = /^\d{1,3}$/.test(String(rawMonths)) ? Number(rawMonths) : NaN;
    const kg = decimal(rawWeight);
    if (!Number.isFinite(months)) throw Error('Bitte das tatsächliche Alter des fiktiven Kindes eingeben.');
    if (months < row.minAge || months >= row.maxAge) throw Error('Das Alter liegt außerhalb dieses Rechenschemas.');
    if (!Number.isFinite(kg) || kg < row.minKg || kg >= row.maxKg) throw Error('Das Gewicht liegt außerhalb dieses Rechenschemas.');
    const rate = row.rateRange ? decimal(rawRate) : row.rate;
    if (row.rateRange && !(rate >= row.rateRange[0] && rate <= row.rateRange[1])) {
      throw Error('Für den fiktiven Fall einen Dosisansatz innerhalb des angegebenen Bereichs wählen.');
    }
    if (!checked) throw Error('Für die Beispielrechnung bitte die Voraussetzungen prüfen und bestätigen.');
    let cap = row.max;
    let basis = fmt(rate) + ' ' + row.u + '/kg/Tag';
    let calculated = kg * rate;
    if (row.fixedAge && months >= row.fixedAge.months) {
      calculated = row.fixedAge.single * row.doses;
      cap = calculated;
      basis = 'Feste Altersstufe ab 6 Jahren laut Fachinformation';
    }
    if (row.weightCaps && kg <= 15) cap = null;
    if (row.weightCaps && kg > 15) {
      const band = row.weightCaps.find(([low, high]) => kg >= low && kg <= high);
      if (!band) throw Error('Dieses Dezimalgewicht liegt zwischen den veröffentlichten Gewichtsstufen. Bitte die Fachinformation prüfen.');
      cap = band[2];
    }
    if (row.stopAboveCap && calculated > cap) throw Error('Der Hochdosisansatz überschreitet die Tagesgrenze dieses Lernszenarios. Es wird keine abweichende Dosis vorgeschlagen.');
    const daily = cap == null ? calculated : Math.min(calculated, cap);
    const single = daily / row.doses;
    const ml = single * 5 / strength[0];
    return {daily, single, ml, doses:row.doses, unit:row.u, rate, max:cap, hit:cap != null && calculated >= cap,
      days:months < 24 && row.underTwoDays ? row.underTwoDays : row.days, basis,
      clavSingle:row.clavPer5 ? ml * row.clavPer5 / 5 : null};
  }
  if (typeof module !== 'undefined') module.exports = {compute, rows};
  if (typeof document === 'undefined') return;

  const get = name => document.getElementById('peds-' + name);
  const first = get('ind'), second = get('drug'), product = get('product');
  const kg = get('kg'), age = get('age'), ageUnit = get('age-unit'), rate = get('rate');
  const confirm = get('ok'), result = get('result');
  const choices = [...document.querySelectorAll('input[name="peds-mode"]')];
  const all = Object.entries(rows);
  let mode = 'disease';
  function emptySelect(select) {
    select.replaceChildren(new Option('Bitte auswählen', ''));
  }
  function line(parent, tag, value) {
    const el = document.createElement(tag);
    el.textContent = value;
    parent.append(el);
    return el;
  }
  function clearResult() {
    result.replaceChildren();
    delete result.dataset.error;
  }
  function reviewAgain() {
    confirm.checked = false;
    clearResult();
  }
  function selectedScheme() {
    return Object.hasOwn(rows, second.value) ? rows[second.value] : null;
  }
  function updateScheme() {
    const row = selectedScheme();
    emptySelect(product);
    product.disabled = !row;
    if (row) for (const [value, label] of row.products) product.add(new Option(label, String(value)));
    get('context').hidden = !row;
    get('rate-field').hidden = !row?.rateRange;
    rate.value = '';
    get('links').replaceChildren();
    get('note').textContent = row?.note || '';
    get('range').textContent = '';
    if (row) {
      if (row.rateRange) {
        get('rate-label').textContent = 'Dosisansatz (' + fmt(row.rateRange[0]) + '–' + fmt(row.rateRange[1]) + ' ' + row.u + '/kg/Tag' + (row.clavPer5 ? ' Amoxicillin' : '') + ')';
      }
      get('range').textContent = 'Rechenbereich dieses Lernfalls · ' + row.minAge + ' bis unter ' + row.maxAge + ' Monate, ' + fmt(row.minKg) + ' bis unter ' + fmt(row.maxKg) + ' kg.';
      get('back').href = '#paed-ambulant-' + second.value;
      get('table').href = '#castrop-' + row.column;
      get('table').textContent = 'Zum Wirkstoff in der Tabelle von 2023';
      for (const [label, url] of row.refs) {
        const a = line(get('links'), 'a', label);
        a.href = url; a.rel = 'noopener noreferrer'; a.target = '_blank';
      }
    }
    reviewAgain();
  }
  function updateFirst(wanted = '') {
    emptySelect(second);
    const related = all.filter(([,row]) => (mode === 'drug' ? row.label : row.condition) === first.value);
    for (const [key, row] of related) {
      const label = mode === 'drug' ? row.name : row.label + (row.column === 3 ? ' · dreimal täglich' : row.column === 4 ? ' · Hochdosis, zweimal täglich' : '');
      second.add(new Option(label, key));
    }
    second.disabled = related.length === 0;
    second.value = wanted || (related.length === 1 ? related[0][0] : '');
    updateScheme();
  }
  function switchMode(next, key = '') {
    mode = next;
    choices.forEach(input => {input.checked = input.value === mode;});
    get('first-label').textContent = mode === 'drug' ? 'Wirkstoff' : 'Krankheitsbild';
    get('second-label').textContent = mode === 'drug' ? 'Krankheitsbild und Schema' : 'Wirkstoff und Schema';
    emptySelect(first);
    const options = mode === 'drug'
      ? [...new Set(all.map(([,row]) => row.label))].sort((a,b) => a.localeCompare(b, 'de')).map(label => [label,label])
      : Object.entries(conditions);
    for (const [value, label] of options) first.add(new Option(label, value));
    if (key) first.value = mode === 'drug' ? rows[key].label : rows[key].condition;
    updateFirst(key);
  }
  function updateAddress() {
    const hash = second.value ? '#peds-test-' + second.value : '#kinder-dosierung';
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }
  const archiveWeight = document.getElementById('archive-weight');
  const archiveRows = [...document.querySelectorAll('.castrop-drug tr[data-weight-min]')];
  function markWeightRows() {
    const weight = decimal(archiveWeight.value);
    const matches = new Set();
    for (const tr of archiveRows) {
      const match = weight >= Number(tr.dataset.weightMin) && weight <= Number(tr.dataset.weightMax);
      tr.classList.toggle('weight-match', match);
      if (match) matches.add(tr.querySelector('th').textContent);
    }
    const message = matches.size === 1 ? 'Markierte Gewichtszeile: ' + [...matches][0] + ' kg.'
      : matches.size > 1 ? 'Gemeinsame Grenze der Vorlage. Markiert sind ' + [...matches].join(' und ') + ' kg.'
      : 'Für dieses Gewicht enthält die Vorlage keine Zeile.';
    document.getElementById('archive-match').textContent = archiveWeight.value.trim() ? message : '';
  }
  document.getElementById('archive-lookup').hidden = false;
  archiveWeight.addEventListener('input', markWeightRows);
  get('table').addEventListener('click', () => { archiveWeight.value=kg.value; markWeightRows(); });
  function enteredMonths() {
    const amount = decimal(age.value);
    return ageUnit.value === 'months' ? amount : Math.floor(amount * 12 + 1e-8);
  }
  function showAgeGroup() {
    const m=enteredMonths();
    const label = !Number.isInteger(m)||m<0||m>=216 ? '' : m<1 ? 'Unter 1 Monat' : m<12 ? 'Säuglingsalter' : m<72 ? 'Kleinkind- und Vorschulalter' : m<144 ? 'Schulalter' : 'Jugendalter';
    get('age-group').textContent = label;
  }
  age.addEventListener('input',showAgeGroup);
  ageUnit.addEventListener('change',showAgeGroup);
  function clearInputs() {
    age.value = ''; kg.value = ''; ageUnit.value = 'years'; showAgeGroup();
  }
  let wasCalculator = false;
  function route() {
    const hash = location.hash.slice(1);
    const key = hash.startsWith('peds-test-') ? hash.slice(10) : '';
    const linked = Object.hasOwn(rows, key);
    const inCalc = linked || hash === 'kinder-dosierung';
    if (inCalc || wasCalculator) {
      clearInputs();
      switchMode('disease', linked ? key : '');
    }
    wasCalculator = inCalc;
  }
  choices.forEach(input => input.addEventListener('change', () => {switchMode(input.value, second.value);updateAddress();}));
  first.addEventListener('change', () => {updateFirst();updateAddress();});
  second.addEventListener('change', () => {updateScheme();updateAddress();});
  for (const el of [kg,age,rate]) el.addEventListener('input',reviewAgain);
  for (const el of [ageUnit,product]) el.addEventListener('change',reviewAgain);
  confirm.addEventListener('change',clearResult);
  get('clear').addEventListener('click',() => {clearInputs();switchMode(mode);updateAddress();first.focus();});
  get('go').addEventListener('click',() => {
    clearResult();
    try {
      const row = selectedScheme();
      const months = enteredMonths();
      const x = compute(second.value,kg.value,months,confirm.checked,row?.label,product.value,rate.value);
      line(result,'p','Fiktives Rechenbeispiel · ' + row.name);
      const active = row.clavPer5 ? ' Amoxicillin' : '';
      line(result,'h3',x.doses + ' × täglich je ' + fmt(x.single) + ' ' + x.unit + active + ' · rechnerisch ' + fmt(x.ml,3) + ' ml je Gabe');
      line(result,'p','Tagesdosis ' + fmt(x.daily) + ' ' + x.unit + active + '. Ansatz ' + x.basis + '.');
      if (x.clavSingle !== null) line(result,'p','Clavulansäure zusätzlich ' + fmt(x.clavSingle) + ' mg je Gabe und ' + fmt(x.clavSingle * x.doses) + ' mg pro Tag.');
      if (x.max !== null) line(result,'p','Obergrenze in diesem Schema ' + fmt(x.max) + ' ' + x.unit + '/Tag' + (x.hit ? ' (erreicht).' : '.'));
      line(result,'p','Therapiedauer im Schema · ' + x.days);
      line(result,'p','Mathematisches Volumen. Messhilfe, Präparat und praktische Rundung separat prüfen.');
    } catch (e) {
      result.dataset.error='yes'; line(result,'p',e.message);
    }
    result.focus();
  });
  switchMode('disease');
  get('ui').hidden = false;
  route();
  window.addEventListener('hashchange', route);
  // Only count input sections. Never indicate therapeutic suitability or confirm for the reader.
  function showInputProgress(){
    const panel=get('progress');
    if(!panel)return;
    const row=selectedScheme(), months=enteredMonths(), mass=decimal(kg.value);
    const validCase=!!row && (mode==='drug'?row.label:row.condition)===first.value;
    const strength=validCase && row.products.some(([value])=>String(value)===product.value);
    const inRange=validCase && Number.isInteger(months) && months>=row.minAge && months<row.maxAge &&
      mass>=row.minKg && mass<row.maxKg && (!row.rateRange ||
      (decimal(rate.value)>=row.rateRange[0] && decimal(rate.value)<=row.rateRange[1]));
    const missing=[['Lernfall auswählen',validCase],['Wirkstärke auswählen',strength],
      ['Falldaten prüfen',inRange],['Voraussetzungen prüfen',confirm.checked]].filter(([,ok])=>!ok);
    const label=panel.querySelector('strong'),bar=panel.querySelector('progress');
    bar.value=4-missing.length;
    const text=missing.length?'Noch '+missing.length+(missing.length===1?' Abschnitt':' Abschnitte')+' · '+missing[0][0]:'Eingaben vollständig · Lernbeispiel';
    if(label.textContent!==text)label.textContent=text;
    panel.hidden=false;
  }
  for(const name of ['change','input'])get('ui').addEventListener(name,showInputProgress);
  for(const name of ['hashchange','pageshow'])window.addEventListener(name,showInputProgress);
  for(const name of ['clear','go'])get(name).addEventListener('click',showInputProgress);
  showInputProgress();
})();

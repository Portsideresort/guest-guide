(() => {
'use strict';
const $ = s => document.querySelector(s);
const media = name => 'assets/images/' + name + '.webp';
const icon = (name, size = 22) => `<svg class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
const codes = ['tr','en','de','ru'];
const languages = ['Türkçe','English','Deutsch','Русский'];
const params = new URLSearchParams(location.search);
let saved;
try { saved = localStorage.getItem('port-guest-lang'); } catch {}
let lang = [params.get('lang'), saved, 'tr'].find(l => codes.includes(l));
const t = v => Array.isArray(v) ? v[codes.indexOf(lang)] : v;
const txt = {
  title: ['Misafir Rehberi','Guest Guide','Gästeinformation','Путеводитель по отелю'],
  welcome: ['Hoş geldiniz','Welcome','Willkommen','Добро пожаловать'],
  language: ['Dil seçin','Select language','Sprache wählen','Выберите язык'],
  contact: ['Resepsiyon','Reception','Rezeption','Ресепшен'],
  prev: ['Önceki fotoğraf','Previous photo','Vorheriges Foto','Предыдущее фото'],
  next: ['Sonraki fotoğraf','Next photo','Nächstes Foto','Следующее фото'],
  feature: ['Öne çıkanlar','Highlights','Highlights','Рекомендуем'],
  all: ['Tümünü gör','View all','Alle anzeigen','Смотреть всё'],
  browse: ['Tüm hizmetler','All services','Alle Angebote','Все услуги'],
  search: ['Rehberde ara','Search the guide','Im Hotelguide suchen','Поиск по путеводителю'],
  empty: ['Sonuç bulunamadı.','No results found.','Keine Ergebnisse gefunden.','Ничего не найдено.'],
  directions: ['Yol tarifi al','Get directions','Route planen','Проложить маршрут'],
  viewMap: ['Haritayı büyüt','Enlarge map','Karte vergrößern','Увеличить карту'],
  address: ['Konum ve ulaşım','Location & transport','Lage und Anreise','Расположение и транспорт'],
  location: ['Evrenseki, Side · Antalya','Evrenseki, Side · Antalya','Evrenseki, Side · Antalya','Эвренсеки, Сиде · Анталья'],
  plan: ['Otel Planı','Resort Map','Hotelplan','План отеля'],
  back: ['Geri','Back','Zurück','Назад'],
  closed: ['Kapat','Close','Schließen','Закрыть'],
  open: ['Yeni sekmede aç','Open in new tab','In neuem Tab öffnen','Открыть в новой вкладке'],
  showProgram: ['Programı aç','View programme','Programm öffnen','Открыть программу'],
  showMenu: ['Menüyü aç','View menu','Karte öffnen','Открыть меню'],
  hours: ['Yaz programındaki saatler ve hizmetler hava koşullarına göre değişebilir.',
   'Summer hours and services may vary by season and weather.',
   'Die Sommeröffnungszeiten und Angebote können je nach Saison und Wetter variieren.',
   'Летнее расписание и перечень услуг могут меняться в зависимости от сезона и погоды.'],
  mapNote: ['Havadan çekilen fotoğraflara göre çizilmiş şematik plandır.','Schematic map based on aerial photos.','Schematischer Plan nach Luftaufnahmen.','Схема составлена по аэрофотоснимкам.'],
  taxi: ['24 saat taksi','24-hour taxi','Taxi rund um die Uhr','Такси круглосуточно'],
  airport: ['Antalya Havalimanı','Antalya Airport','Flughafen Antalya','Аэропорт Анталья'],
  gallery: ['Otel fotoğrafları','Hotel photos','Hotelfotos','Фото отеля'],
  find: ['Konumu göster','Show location','Auf Karte zeigen','Показать на карте'],
  house: ['Ana bina','Main building','Hauptgebäude','Главный корпус'],
  water: ['Ana havuz','Main pool','Hauptpool','Главный бассейн'],
  waterKids: ['Çocuk havuzu','Children’s pool','Kinderpool','Детский бассейн'],
  stage: ['Sahne','Stage','Bühne','Сцена'],
  slides: ['Su kaydırakları','Water slides','Wasserrutschen','Водные горки'],
  lobby: ['Lobi ve teras','Lobby & terrace','Lobby und Terrasse','Лобби и терраса'],
  viewHotel: ['Otele dön','Back to hotel','Zurück zum Hotel','Вернуться к отелю'],
  aerial: ['Kuşbakışı','Aerial view','Luftbilder','Вид сверху'],
  overview: ['Her Şey Dâhil · 208 oda · 545 yatak','All inclusive · 208 rooms · 545 beds','All-inclusive · 208 Zimmer · 545 Betten','Всё включено · 208 номеров · 545 мест'],
  poster: ['Afişi gör','View poster','Plakat ansehen','Афиша'],
  shows: ['Akşam','Evening','Abends','Вечер'],
  activities: ['Gündüz','Daytime','Tagsüber','Днём'],
  whole: ['Tümü','All','Alles','Всё'],
  expand: ['Tam ekran','Full screen','Vollbild','На весь экран'],
  shrink: ['Rehbere dön','Back to guide','Zurück zum Hotelguide','К путеводителю'],
  loading: ['Program yükleniyor…','Loading the programme…','Das Programm wird geladen…','Загрузка программы…'],
  relax: ['Hamam, spa ve fitness','Hammam, spa and fitness','Hamam, Spa und Fitness','Хаммам, спа и фитнес'],
};
const ui = key => t(txt[key]);
const tabs = {
  home: ['Compass',['Keşfet','Explore','Entdecken','Обзор']],
  fun: ['Drama',['Animasyon','Entertainment','Animation','Анимация']],
  food: ['Utensils',['Restoranlar','Restaurants','Restaurants','Рестораны'],['main','alacarte','zeytin','snack','pastry','wine']],
  bars: ['Martini',['Barlar','Bars','Bars','Бары'],['lobby','poolbar','beachbar','wine','pastry']],
  swim: ['Waves',['Plaj ve Havuz','Beach & Pool','Strand & Pool','Пляж и бассейн'],['beach','pools','beachbar','snack']],
  spa: ['Flower2',['Spa ve Fitness','Spa & Fitness','Spa & Fitness','Спа и фитнес'],['spa']],
  plan: ['Map',txt.plan],
  info: ['Info',['Otel Bilgileri','Hotel Info','Hotelinfos','Об отеле'],['stay','rooms','services','meeting']]
};
const highlights = ['zeytin','wine','program'];
const links = {
  zeytin: 'https://portsideresort.github.io/zeytin-menu/',
  wine: 'https://portsideresort.github.io/Port-Side-Wine-Menu/',
  program: 'https://portsideresort.github.io/Port-Side-Resort-/'
};
const mapsURL = 'https://www.google.com/maps/dir/?api=1&destination=36.8080896%2C31.3445881';
const address = 'Evren Mah. 29. Sokak No. 2, Evrenseki, Manavgat, Antalya, Türkiye';
const phone = '+90 242 763 06 33';
const slides = [
  ['evening',['Gün batımında Port Side Resort Hotel','The resort at sunset','Das Hotel bei Sonnenuntergang','Отель на закате']],
  ['resort',['Otelin havadan görünümü','Aerial view of the hotel','Luftbild der Anlage','Вид на отель с высоты']],
  ['garden',['Havuz ve bahçe','Pool and garden','Pool und Garten','Бассейн и сад']],
  ['sunset',['Gün batımında kum plaj','Sandy beach at sunset','Sandstrand bei Sonnenuntergang','Песчаный пляж на закате']],
  ['terrace',['Akşam havuz terası','Pool terrace at dusk','Poolterrasse am Abend','Терраса у бассейна вечером']]
];
const drawer = $('#drawer');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let active = 'home', slide = 0, selected = 0, startTouch = null;
const behavior = () => reduce.matches ? 'instant' : 'smooth';
const mapLink = () => `<a class="primary" href="${mapsURL}" target="_blank" rel="noopener">${icon('Navigation',17)}${ui('directions')}</a>`;
function carouselControls() {
  $('.slider').innerHTML = `<div class="dots" role="group" aria-label="${ui('gallery')}">${slides.map((s,i) => `<button data-slide="${i}" aria-label="${t(s[1])}" aria-pressed="${slide===i}"><i></i></button>`).join('')}</div>
    <div class="arrows"><button class="glass" aria-label="${ui('prev')}" data-slide="-">${icon('ChevronLeft',23)}</button><button class="glass" aria-label="${ui('next')}" data-slide="+">${icon('ChevronRight',23)}</button></div>`;
  $('.gallery img.shown').alt = t(slides[slide][1]);
}
function showPhoto(to) {
  const n = (to+slides.length) % slides.length;
  if (n===slide) return;
  slide=n;
  const [key,alt] = slides[n];
  const next = new Image();
  next.alt=t(alt);
  next.srcset = media(key+'-960')+' 960w, '+media(key+'-2160')+' 2160w';
  next.sizes='(max-width: 680px) 92vw, 100vw';
  next.src=media(key+'-2160');
  next.decode().then(()=>{
    if (slide!==n) return;
    const gallery=$('.gallery');
    gallery.append(next);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(slide!==n){next.remove(); return;}
      next.classList.add('shown');
      [...gallery.children].filter(el=>el!==next).forEach(el=>{
        el.classList.remove('shown');
        setTimeout(()=>el.remove(),630);
      });
    }));
  }).catch(()=>{});
  document.querySelectorAll('.dots button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
}
$('#hero').addEventListener('touchstart', e=> {startTouch=e.touches[0];},{passive:true});
$('#hero').addEventListener('touchend', e=>{
  if(!startTouch) return;
  const x=e.changedTouches[0].clientX-startTouch.clientX, y=e.changedTouches[0].clientY-startTouch.clientY;
  if(Math.abs(x)>42 && Math.abs(x)>1.6*Math.abs(y)) showPhoto(slide+(x<0?1:-1));
  startTouch=null;
},{passive:true});
function renderChrome(){
  document.documentElement.lang=lang;
  document.title='Port Side Resort Hotel · '+ui('title');
  $('.welcome h1').textContent=ui('welcome');
  $('.place').innerHTML=icon('MapPin',18)+'<span>'+ui('location')+'</span>';
  $('#top-tools').innerHTML=`<button class="glass lang" aria-label="${ui('language')}" data-open="lang" aria-haspopup="dialog">${icon('Globe',18)} ${lang.toUpperCase()} ${icon('ChevronDown',15)}</button>
    <button class="glass call" data-open="contact" aria-label="${ui('contact')}" aria-haspopup="dialog">${icon('Phone',17)}<span>${ui('contact')}</span></button>`;
  carouselControls();
  $('#nav').innerHTML=`<div role="tablist" aria-label="${ui('title')}">${Object.entries(tabs).map(([k,[ic,label]])=>`<button id="tab-${k}" data-tab="${k}" role="tab" aria-controls="content">${icon(ic,27)}<span>${t(label)}</span></button>`).join('')}</div>`;
  $('#foot').innerHTML=`<button class="signature" data-tab="home" aria-label="${ui('viewHotel')}"><img alt="Port Side Resort Hotel" src="${media('logo')}"></button>
    <div><b>Port Side Resort Hotel</b><a href="tel:+902427630633">${phone}</a><a href="mailto:info@sideporthotel.com">info@sideporthotel.com</a></div>
    <button data-open="lang">${icon('Globe',17)}${languages[codes.indexOf(lang)]}${icon('ChevronDown',16)}</button>`;
}
function renderAddress() {
  $('#address').innerHTML=`<section class="location">
    <button class="mini-map" data-open="location" aria-label="${ui('viewMap')}"><img loading="lazy" src="${media('location')}" alt="Port Side Resort Hotel · Side"></button>
    <div><h2>${ui('address')}</h2><p>${address}</p>
      <div class="distances"><span>Side · 7 km</span><span>Manavgat · 11 km</span><span>${ui('airport')} · ≈ 60 km</span></div>
    </div>
    <div class="loc-actions">${mapLink()}${active==='plan'?`<button data-open="contact">${icon('CarTaxiFront',19)}${ui('taxi')}</button>`:`<button data-tab="plan">${icon('Map',18)}${ui('plan')}</button>`}</div>
  </section>`;
}
function heading(title) {
  return `<div class="section-title"><h2>${title}</h2>${active==='plan'
    ? `<button class="see-all" data-open="aerial">${icon('Camera',18)} ${ui('aerial')}</button>`
    : `<button class="see-all" data-open="all">${active==='home'?ui('all')+' '+icon('ArrowRight',18):icon('Search',17)+' '+ui('search')}</button>`}</div>`;
}
function featured(key) {
  const entry=GUIDE[key];
  return `<button class="feature ${key}" data-live="${key}">
    <img alt="" src="${media(entry.image)}">
    <span class="symbol">${icon({zeytin:'Utensils',wine:'Wine',program:'Drama'}[key],22)}</span>
    <span class="feature-title">${t(entry.title)}</span>
    <span class="circle-arrow">${icon('ArrowUpRight',21)}</span></button>`;
}
const quickIcon = {stay:'ConciergeBell',main:'Utensils',pools:'Waves',kids:'Baby',beach:'TreePalm',services:'Hotel',rooms:'BedDouble',spa:'Flower2',meeting:'CalendarDays'};
function shortcut(key) {
  const entry=GUIDE[key];
  return `<button class="shortcut" data-entry="${key}">${icon(quickIcon[key],23)}<span>${t(key==='main'?['Yemek Saatleri','Meal times','Essenszeiten','Время питания']:entry.title)}</span>${icon('ChevronRight',17)}</button>`;
}
function home(){
  const gala=GUIDE.gala;
  return `<button class="gala-banner" data-entry="gala" aria-haspopup="dialog">
      <img alt="" src="${media(gala.image)}">
      <span class="invitation">
        <span class="gala-date">${icon('Sparkles',16)}<time datetime="2026-12-31">${t(gala.rows[0][1])}</time></span>
        <strong>${t(gala.title)}</strong>
        <span class="gala-copy">${t(gala.text)}</span>
      </span>
      <span class="poster-action">${ui('poster')}${icon('ArrowUpRight',16)}</span>
    </button>
    ${heading(ui('feature'))}<div class="features">${highlights.map(featured).join('')}</div>
    <div class="quick">${['main','stay','kids','services'].map(shortcut).join('')}</div>`;
}
function dataRows(rows){
  return rows?.length ? `<dl class="facts">${rows.map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>`:'';
}
const pins = [
  [35,20,'house','hotel','stay'], [68,27,'lobby','lobby','lobby'], [41,60,'water','pools','pools'],
  [12.5,36,'waterKids','child','pools'], [56,84,'Pool Bar','poolbar','poolbar'], [16,84,'stage','program','program'], [90,50,'slides','slides','pools']
];
const pinLabel = n => ui(pins[n][2]) || pins[n][2];
const pinFor = {stay:0,rooms:0,services:0,lobby:1,pools:2,poolbar:4,pastry:4,program:5};
function galaDetails(){
  const gala=GUIDE.gala;
  return `<div class="gala-details">
    <img src="${media('gala-poster')}" alt="${t(gala.text)}">
    <div class="details"><div class="gala-date">${icon('CalendarDays',18)} ${t(gala.rows[0][1])}</div>
    <p>${t(gala.text)}</p></div>
  </div>`;
}
function card(key,dialog=false) {
  if(key==='gala')return galaDetails();
  const d=GUIDE[key];
  const showLink=d.link?`<button data-live="${d.link}" class="primary">${key==='program'?ui('showProgram'):ui('showMenu')} ${icon('ArrowUpRight',18)}</button>`:'';
  const place = pinFor[key]!==undefined?`<button class="text-link" data-point="${pinFor[key]}">${icon('MapPin',17)}${ui('find')}</button>`:'';
  const photos=key==='spa'?['spa','fitness','indoor']:[d.image];
  return `<article class="venue ${key} ${dialog?'as-dialog':''}">
    <div class="thumb">${photos.map(key=>`<img loading="lazy" src="${media(key)}" alt="">`).join('')}</div>
    <div class="details">
      ${dialog?'':`<h3>${key==='spa'?ui('relax'):t(d.title)}</h3>`}
      <p>${t(d.text)}</p>
      ${dataRows(d.rows)}
      ${d.note?`<p class="note">${t(d.note)}</p>`:''}
      ${showLink||place?`<div class="actions">${showLink}${place}</div>`:''}
    </div>
  </article>`;
}
// Keep the QR application's own programme, announcements and language controls live.
function entertainment(){
  return `<section class="entertainment" aria-label="${t(GUIDE.program.title)}">
    <div class="programme-tools">
      <h2>${t(GUIDE.program.title)}</h2>
      <div class="programme-jumps">
        ${[['home','LayoutGrid','whole'],['activities','Sun','activities'],['shows','MoonStar','shows']].map(([id,ic,label])=>
          `<button data-jump="${id}" aria-controls="programme" aria-pressed="${id==='home'}">${icon(ic,16)}${ui(label)}</button>`).join('')}
        <button data-entry="kids">${icon('Baby',17)}${t(GUIDE.kids.title)}</button>
      </div>
      <div class="programme-size">
        <a href="${links.program}" target="_blank" rel="noopener" title="${ui('open')}" aria-label="${ui('open')}">${icon('ExternalLink',18)}</a>
        <button data-screen aria-label="${ui('expand')}" title="${ui('expand')}">${icon('Maximize2',18)}</button>
      </div>
    </div>
    <div class="programme-view">
      <div class="programme-wait" role="status">
        <img src="${media('program')}" alt="">
        <span>${icon('Drama',34)} ${ui('loading')}</span>
        <div class="loading"></div>
      </div>
      <iframe id="programme" title="${t(GUIDE.program.title)}" referrerpolicy="no-referrer" allowfullscreen></iframe>
    </div>
  </section>`;
}
function connectProgramme(){
  const frame=$('#programme');
  frame.dataset.section='home';
  frame.addEventListener('load',()=>{
    if(!frame.isConnected)return;
    // Only the published guide shares the programme's origin.
    const doc=frame.contentDocument;
    if(doc){
      doc.documentElement.style.overscrollBehaviorY='contain';
      doc.body.style.overscrollBehaviorY='contain';
      frame.contentWindow.scrollTo({top:0,behavior:'instant'});
    }
    frame.dataset.ready='true';
    // Honour a shortcut tapped while the programme was still loading.
    if(frame.dataset.section!=='home')jumpTo(frame.dataset.section);
    const cover=frame.previousElementSibling;
    setTimeout(()=>cover?.remove(),360);
  },{once:true});
  frame.src=links.program;
  // If a third-party asset is slow, still let guests access the loaded page.
  const cover=frame.previousElementSibling;
  setTimeout(()=>cover?.remove(),5500);
}
function jumpTo(section){
  const frame=$('#programme');
  if(!frame) return;
  frame.dataset.section=section;
  document.querySelectorAll('[data-jump]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.jump===section));
  if(frame.dataset.ready){
    if(section==='home' && frame.contentDocument){
      frame.contentWindow.scrollTo({top:0,behavior:'instant'});
      return;
    }
    const destination=links.program+'#'+section;
    try { frame.contentWindow.location.replace(destination); }
    catch { frame.src=destination; }
  }
}
function toggleProgramme(){
  const section=$('.entertainment');
  if(!section)return;
  const full=section.classList.toggle('expanded');
  const b=section.querySelector('[data-screen]');
  b.title=ui(full?'shrink':'expand');
  b.setAttribute('aria-label',b.title);
  b.innerHTML=icon(full?'Minimize2':'Maximize2',18);
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!drawer.open&&$('.entertainment.expanded'))toggleProgramme();
});

function section(){
  const [,label,keys]=tabs[active];
  const caption=active==='info'?icon('Hotel',17)+ui('overview'):icon('Sun',17)+ui('hours');
  return `${heading(t(label))}<p class="season">${caption}</p>
    <div class="venues ${active}">${keys.map(k=>card(k)).join('')}</div>`;
}
function plan() {
  return `${heading(ui('plan'))}<div class="plan-layout">
    <div>
      <div class="map-view"><img src="assets/plan.svg" alt="${ui('plan')}" width="1200" height="900">
      ${pins.map(([x,y],i)=>`<button class="pin" data-pin="${i}" style="left:${x}%;top:${y}%" aria-label="${pinLabel(i)}"><span>${i+1}</span></button>`).join('')}</div>
      <p class="map-caption">${ui('mapNote')}</p>
    </div>
    <div class="map-info">
      <div id="place-preview" aria-live="polite"></div>
      <div class="legend">${pins.map((_,i)=>`<button data-pin="${i}"><i>${i+1}</i> ${pinLabel(i)}</button>`).join('')}
      <button data-entry="beach">${icon('TreePalm',20)} ${t(GUIDE.beach.title)} · 160 m</button></div>
    </div>
  </div>`;
}
function selectPin(i) {
  selected = i;
  const [,,,img,key]=pins[i];
  const detail = [
    ui('contact')+' · '+t(GUIDE.rooms.title), 'Lobby Bar · 10:00–00:00',
    '515 m² · 140 cm', '10 m² · 40 cm', '10:00–00:00 · '+t(GUIDE.pastry.title),
    t(GUIDE.program.title), '10:30–11:30 · 14:30–15:30'
  ][i];
  $('#place-preview').innerHTML=`<button data-entry="${key}"><img alt="" src="${media(img)}"><span><strong>${pinLabel(i)}</strong><small>${detail}</small></span>${icon('ChevronRight',21)}</button>`;
  document.querySelectorAll('[data-pin]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.pin)===i));
}
function renderPanel(){
  document.querySelectorAll('[role=tab]').forEach(tab=>{
    tab.setAttribute('aria-selected',tab.dataset.tab===active);
    tab.tabIndex=tab.dataset.tab===active?0:-1;
  });
  $('#content').setAttribute('aria-labelledby','tab-'+active);
  document.body.dataset.panel=active;
  $('#content').innerHTML=active==='home'?home():active==='plan'?plan():active==='fun'?entertainment():section();
  if(active==='fun')connectProgramme();
  if(active==='plan')selectPin(selected);
  renderAddress();
}
function scrollPanel(){
  if(active==='fun'){
    window.scrollTo({top:0,behavior:'instant'});
    return;
  }
  const y=active==='home'?0:$('#hero').offsetHeight-parseInt(getComputedStyle($('#nav')).getPropertyValue('--overlap'))-4;
  window.scrollTo({top:y,behavior:behavior()});
}
function switchTab(key, scroll=true) {
  if(drawer.open) closeSheet(false);
  const changed=active!==key;
  if(changed) {
    active=key;
    renderPanel();
    history.pushState({tab:active},'',key==='home'?location.pathname+location.search:'#'+key);
  } else if(active==='plan')selectPin(selected);
  else if(active==='fun')jumpTo('home');
  if(scroll)scrollPanel();
}
function contact() {
  return `<div class="contact-body"><img src="${media('stay')}" alt=""><h3>Port Side Resort Hotel</h3>
    <p>${address}</p>
    <a class="contact-row" href="tel:+902427630633">${icon('Phone',20)}${phone}${icon('ArrowUpRight',18)}</a>
    <a class="contact-row" href="mailto:info@sideporthotel.com">${icon('Mail',20)}info@sideporthotel.com${icon('ArrowUpRight',18)}</a>
    <a class="contact-row" href="${mapsURL}" target="_blank" rel="noopener">${icon('Navigation',20)}${ui('directions')}${icon('ArrowUpRight',18)}</a></div>`;
}
let searchTerm='';
const fold = value=>value.toLocaleLowerCase(lang).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
function resultList(){
  const needle=fold(searchTerm.trim());
  const keys=Object.keys(GUIDE).filter(k=>{
    const d=GUIDE[k];
    return fold([t(d.title),t(d.text),...d.rows.flatMap(row=>row.map(t)),t(d.note)].join(' ')).includes(needle);
  });
  return keys.map(k=>`<button data-entry="${k}"><img loading="lazy" src="${media(GUIDE[k].image)}" alt=""><span>${t(GUIDE[k].title)}</span>${icon('ChevronRight',17)}</button>`).join('') || `<p class="no-results">${ui('empty')}</p>`;
}
const sheets=[];
function present(type,id,push=true) {
  if(!drawer.open){
    sheets.length=0;
    history.pushState({tab:active,modal:true},'',location.href);
    searchTerm='';
  }
  if(push) sheets.push([type,id]);
  let title='',body='',toolbar='';
  if(type==='live'){
    const url=links[id]+(id==='zeytin'?'?lang='+lang:'');
    title=t(GUIDE[id].title);
    toolbar=`<a href="${url}" target="_blank" rel="noopener" aria-label="${ui('open')}">${icon('ExternalLink',18)}<span>${ui('open')}</span></a>`;
    body=`<div class="loading" aria-hidden="true"></div><iframe title="${title}" src="${url}" referrerpolicy="no-referrer" allow="fullscreen" allowfullscreen></iframe>`;
  } else if(type==='entry'){
    title=t(GUIDE[id].title);body=card(id,true);
  } else if(type==='contact'){
    title=ui('contact');body=contact();
  } else if(type==='aerial'){
    title=ui('aerial');
    body=`<div class="aerial-photos"><img src="${media('resort-960')}" alt="${t(slides[1][1])}"><img src="${media('aerial')}" alt="${ui('water')}"></div>`;
  } else if(type==='location'){
    title=ui('address');
    body=`<div class="region"><img alt="Port Side Resort Hotel · Side" src="${media('location')}"><p>${address}</p>${mapLink()}</div>`;
  } else if(type==='lang'){
    title=ui('language');
    body=`<div class="language-options">${codes.map((l,i)=>`<button data-lang="${l}" lang="${l}" aria-pressed="${l===lang}"><strong>${l.toUpperCase()}</strong>${languages[i]}${l===lang?icon('Check',20):''}</button>`).join('')}</div>`;
  } else if(type==='all'){
    title=ui('browse');
    body=`<div class="search-row">${icon('Search',20)}<input type="search" aria-label="${ui('search')}" placeholder="${ui('search')}" autocomplete="off"></div><div class="results">${resultList()}</div>`;
  }
  drawer.className='sheet '+type+(id==='gala'?' gala-sheet':'');
  drawer.innerHTML=`<div class="sheet-head">${sheets.length>1?`<button data-back aria-label="${ui('back')}">${icon('ArrowLeft',20)}</button>`:''}
    <h2 id="dialog-title">${title}</h2>${toolbar}<button data-close aria-label="${ui('closed')}">${icon('X',20)}</button></div>
    <div class="sheet-body">${body}</div>`;
  if(type==='live'){
    const frame=drawer.querySelector('iframe');
    const loading=drawer.querySelector('.loading');
    frame.onload=()=>loading.remove();
  }
  if(type==='all'){
    const input=$('.search-row input');
    input.value=searchTerm;
    input.addEventListener('input',()=>{searchTerm=input.value;$('.results').innerHTML=resultList()});
  }
  if(!drawer.open) drawer.showModal();
  drawer.querySelector('[data-close]').focus({preventScroll:true});
}
function clearSheet(){
  drawer.close();drawer.innerHTML='';sheets.length=0;
}
function closeSheet(goBack=true){
  clearSheet();
  if(history.state?.modal){
    if(goBack)history.back();
    else history.replaceState({tab:active},'',location.href);
  }
}
drawer.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
drawer.addEventListener('click',e=>{
  if(e.target!==drawer)return;
  const {left,top,right,bottom}=drawer.getBoundingClientRect();
  if(e.clientX<left || e.clientX>right || e.clientY<top || e.clientY>bottom) closeSheet();
});
function changeLang(code){
  lang=code;
  try{localStorage.setItem('port-guest-lang',lang)}catch{}
  closeSheet();
  renderChrome();renderPanel();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.tab)switchTab(d.tab);
  else if(d.slide)showPhoto(d.slide==='-'?slide-1:d.slide==='+'?slide+1:Number(d.slide));
  else if(d.open)present(d.open);
  else if(d.entry)present('entry',d.entry);
  else if(d.live==='program')switchTab('fun');
  else if(d.live)present('live',d.live);
  else if(d.jump)jumpTo(d.jump);
  else if('screen' in d)toggleProgramme();
  else if(d.lang)changeLang(d.lang);
  else if(d.pin!==undefined)selectPin(Number(d.pin));
  else if(d.point!==undefined){selected=Number(d.point);switchTab('plan')}
  else if('close' in d)closeSheet();
  else if('back' in d){sheets.pop();present(...sheets.at(-1),false)}
});
$('#nav').addEventListener('keydown',e=>{
  const order=Object.keys(tabs);
  const i=order.indexOf(active);
  const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:order.length-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();
  switchTab(order[(next+order.length)%order.length],false);
  $('#tab-'+active).focus({preventScroll:true});
});
function route(){
  const value=location.hash.slice(1);
  return Object.hasOwn(tabs,value)?value:'home';
}
window.addEventListener('popstate',()=>{
  if(drawer.open)clearSheet();
  if(active!==route()){active=route(); renderPanel();}
});
active=route();
history.replaceState({tab:active},'',location.href);
renderChrome();renderPanel();
if(active!=='home') requestAnimationFrame(scrollPanel);
})();

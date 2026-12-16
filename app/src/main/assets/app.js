/* Türkiye'yi Keşfet - Çocuk Coğrafya Oyunu */
const REGION_COLORS = {
  "Marmara": "#f59e8c",
  "Ege": "#7dd3c7",
  "Akdeniz": "#f7c96a",
  "İç Anadolu": "#a8d86e",
  "Karadeniz": "#93b8f5",
  "Doğu Anadolu": "#d4a5e8",
  "Güneydoğu Anadolu": "#f2a6c2"
};

const PROVINCES = [
  {id:"adana", plate:1, name:"Adana", region:"Akdeniz", famous:["Adana kebabı","Taşköprü","Portakal çiçeği karnavalı"], products:["Pamuk","Mısır","Narenciye"]},
  {id:"adiyaman", plate:2, name:"Adıyaman", region:"Güneydoğu Anadolu", famous:["Nemrut Dağı","Çiğ köfte","Tütün"], products:["Petrol","Tütün","Fıstık"]},
  {id:"afyonkarahisar", plate:3, name:"Afyonkarahisar", region:"Ege", famous:["Sucuk","Kaymak","Afyon kalesi"], products:["Mermer","Haşhaş","Süt ürünleri"]},
  {id:"agri", plate:4, name:"Ağrı", region:"Doğu Anadolu", famous:["Ağrı Dağı","İshak Paşa Sarayı","Abdigör köftesi"], products:["Hayvancılık","Bal","Peynir"]},
  {id:"amasya", plate:5, name:"Amasya", region:"Karadeniz", famous:["Amasya elması","Kral kaya mezarları","Yalıboyu evleri"], products:["Elma","Kiraz","Tütün"]},
  {id:"ankara", plate:6, name:"Ankara", region:"İç Anadolu", famous:["Anıtkabir","Ankara kedisi","Ankara tavası"], products:["Arpa","Buğday","Tiftik keçisi"]},
  {id:"antalya", plate:7, name:"Antalya", region:"Akdeniz", famous:["Düden Şelalesi","Konyaaltı Plajı","Turunçgiller"], products:["Turunçgil","Muz","Seracılık ürünleri"]},
  {id:"artvin", plate:8, name:"Artvin", region:"Karadeniz", famous:["Karagöl","Macahel","Laz böreği"], products:["Çay","Fındık","Bakır"]},
  {id:"aydin", plate:9, name:"Aydın", region:"Ege", famous:["Efes Antik Kenti","İncir","Kuşadası"], products:["İncir","Zeytin","Pamuk"]},
  {id:"balikesir", plate:10, name:"Balıkesir", region:"Marmara", famous:["Ayvalık tostu","Kaz Dağları","Höşmerim"], products:["Zeytin","Zeytinyağı","Bor"]},
  {id:"bilecik", plate:11, name:"Bilecik", region:"Marmara", famous:["Söğüt Ertuğrul Gazi Türbesi","Bıldırcın kebabı","Seramik"], products:["Mermer","Seramik","Buğday"]},
  {id:"bingol", plate:12, name:"Bingöl", region:"Doğu Anadolu", famous:["Yüzen adalar","Bal","Termal kaplıcalar"], products:["Bal","Süt ürünleri","Hayvancılık"]},
  {id:"bitlis", plate:13, name:"Bitlis", region:"Doğu Anadolu", famous:["Nemrut Krater Gölü","Beş minare","Büryan kebabı"], products:["Tütün","Fasulye","Hayvancılık"]},
  {id:"bolu", plate:14, name:"Bolu", region:"Karadeniz", famous:["Abant Gölü","Aşçılar şehri","Mengen pilavı"], products:["Fındık","Mantar","Orman ürünleri"]},
  {id:"burdur", plate:15, name:"Burdur", region:"Akdeniz", famous:["Salda Gölü","Burdur şiş","Sagalassos"], products:["Gül","Mermer","Süt ürünleri"]},
  {id:"bursa", plate:16, name:"Bursa", region:"Marmara", famous:["İskender kebap","Uludağ","İpek"], products:["Şeftali","İpek","Otomotiv"]},
  {id:"canakkale", plate:17, name:"Çanakkale", region:"Marmara", famous:["Truva Atı","Çanakkale Şehitliği","Aynalı çarşı"], products:["Zeytin","Domates","Balık"]},
  {id:"cankiri", plate:18, name:"Çankırı", region:"İç Anadolu", famous:["Tuz mağarası","Yaren güveci","Ilgaz Dağı"], products:["Tuz","Buğday","Fasulye"]},
  {id:"corum", plate:19, name:"Çorum", region:"Karadeniz", famous:["Leblebi","Hattuşaş","Saat kulesi"], products:["Leblebi","Pirinç","Buğday"]},
  {id:"denizli", plate:20, name:"Denizli", region:"Ege", famous:["Pamukkale","Horoz","Denizli kebabı"], products:["Tekstil","Pamuk","Üzüm"]},
  {id:"diyarbakir", plate:21, name:"Diyarbakır", region:"Güneydoğu Anadolu", famous:["Diyarbakır surları","Karpuz","Ciğer kebabı"], products:["Karpuz","Buğday","Pamuk"]},
  {id:"edirne", plate:22, name:"Edirne", region:"Marmara", famous:["Selimiye Camii","Ciğer tava","Kırkpınar güreşleri"], products:["Ayçiçeği","Pirinç","Peynir"]},
  {id:"elazig", plate:23, name:"Elazığ", region:"Doğu Anadolu", famous:["Harput Kalesi","Orcik şekeri","Çedene kahvesi"], products:["Krom","Bakır","Kayısı"]},
  {id:"erzincan", plate:24, name:"Erzincan", region:"Doğu Anadolu", famous:["Erzincan tulum peyniri","Girlevik Şelalesi","Kemah"], products:["Demir","Altın","Tulum peyniri"]},
  {id:"erzurum", plate:25, name:"Erzurum", region:"Doğu Anadolu", famous:["Palandöken","Cağ kebabı","Oltu taşı"], products:["Peynir","Bal","Hayvancılık"]},
  {id:"eskisehir", plate:26, name:"Eskişehir", region:"İç Anadolu", famous:["Lületaşı","Porsuk Çayı","Çibörek"], products:["Bor","Lületaşı","Magnezyum"]},
  {id:"gaziantep", plate:27, name:"Gaziantep", region:"Güneydoğu Anadolu", famous:["Baklava","Zeugma Müzesi","Antep fıstığı"], products:["Antep fıstığı","Kırmızı biber","Halıcılık"]},
  {id:"giresun", plate:28, name:"Giresun", region:"Karadeniz", famous:["Fındık","Giresun Adası","Tombul fındık"], products:["Fındık","Kivi","Mısır"]},
  {id:"gumushane", plate:29, name:"Gümüşhane", region:"Karadeniz", famous:["Kuşburnu pestili","Karaca Mağarası","Cevizli sucuk"], products:["Kurşun-Çinko","Bakır","Pestil"]},
  {id:"hakkari", plate:30, name:"Hakkâri", region:"Doğu Anadolu", famous:["Cilo Dağları","Zap Vadisi","Kilim dokumacılığı"], products:["Bal","Hayvancılık","Ceviz"]},
  {id:"hatay", plate:31, name:"Hatay", region:"Akdeniz", famous:["Künefe","Taş yapı evler","Mozaik müzesi"], products:["Demir-Çelik","Zeytin","Narenciye"]},
  {id:"isparta", plate:32, name:"Isparta", region:"Akdeniz", famous:["Gül","Lavanta","Eğirdir Gölü"], products:["Gül yağı","Elma","Kiraz"]},
  {id:"mersin", plate:33, name:"Mersin", region:"Akdeniz", famous:["Tantuni","Kız Kalesi","Cezerye"], products:["Narenciye","Muz","Limon"]},
  {id:"istanbul", plate:34, name:"İstanbul", region:"Marmara", famous:["Ayasofya","Galata Kulesi","Simit ve boğaz manzarası"], products:["Turizm","Sanayi","Balık"], svgIds:["istanbul-asya","istanbul-avrupa"]},
  {id:"izmir", plate:35, name:"İzmir", region:"Ege", famous:["Saat Kulesi","Boyoz","Efes ve Kordon"], products:["Zeytin","İncir","Üzüm"]},
  {id:"kars", plate:36, name:"Kars", region:"Doğu Anadolu", famous:["Kars kaşarı","Ani Harabeleri","Kaz eti"], products:["Kaşar peyniri","Bal","Hayvancılık"]},
  {id:"kastamonu", plate:37, name:"Kastamonu", region:"Karadeniz", famous:["Kastamonu pastırması","İnebolu evleri","Küre Dağları"], products:["Bakır","Sarımsak","Orman ürünleri"]},
  {id:"kayseri", plate:38, name:"Kayseri", region:"İç Anadolu", famous:["Mantı","Pastırma","Erciyes Dağı"], products:["Kurşun-Çinko","Pastırma","Buğday"]},
  {id:"kirklareli", plate:39, name:"Kırklareli", region:"Marmara", famous:["Longoz ormanları","Hardaliye","Peynir"], products:["Doğalgaz","Ayçiçeği","Süt ürünleri"]},
  {id:"kirsehir", plate:40, name:"Kırşehir", region:"İç Anadolu", famous:["Ahi Evran","Neşet Ertaş","Cacabey Medresesi"], products:["Buğday","Nohut","Arpa"]},
  {id:"kocaeli", plate:41, name:"Kocaeli", region:"Marmara", famous:["Pişmaniye","Hereke halısı","Saat kulesi"], products:["Sanayi","Fındık","Meyve"]},
  {id:"konya", plate:42, name:"Konya", region:"İç Anadolu", famous:["Mevlana Müzesi","Etli ekmek","Tropikal kelebek bahçesi"], products:["Buğday","Krom","Şeker pancarı"]},
  {id:"kutahya", plate:43, name:"Kütahya", region:"Ege", famous:["Çini","Aizanoi Antik Kenti","Porselen"], products:["Bor","Magnezyum","Porselen"]},
  {id:"malatya", plate:44, name:"Malatya", region:"Doğu Anadolu", famous:["Kayısı","Battalgazi","Levent Vadisi"], products:["Kayısı","Kuru kayısı","Armut"]},
  {id:"manisa", plate:45, name:"Manisa", region:"Ege", famous:["Mesir macunu","Alaşehir üzümü","Spil Dağı"], products:["Üzüm","Linyit","Zeytin"]},
  {id:"kahramanmaras", plate:46, name:"Kahramanmaraş", region:"Akdeniz", famous:["Dondurma","Biber","Germanicia mozaikleri"], products:["Kırmızı biber","Dondurma malzemeleri","Pamuk"]},
  {id:"mardin", plate:47, name:"Mardin", region:"Güneydoğu Anadolu", famous:["Taş evler","Midyat telkari","Süryani şarabı"], products:["Buğday","Fosfat","Antep fıstığı"]},
  {id:"mugla", plate:48, name:"Muğla", region:"Ege", famous:["Bodrum","Marmaris","Ölüdeniz"], products:["Bal","Zeytin","Turizm"]},
  {id:"mus", plate:49, name:"Muş", region:"Doğu Anadolu", famous:["Malazgirt Ovası","Lale tarlaları","Kaz"], products:["Buğday","Şeker pancarı","Hayvancılık"]},
  {id:"nevsehir", plate:50, name:"Nevşehir", region:"İç Anadolu", famous:["Kapadokya","Peri bacaları","Testi kebabı"], products:["Patates","Kuru fasulye","Üzüm"]},
  {id:"nigde", plate:51, name:"Niğde", region:"İç Anadolu", famous:["Elma","Aladağlar","Gümüşler Manastırı"], products:["Elma","Patates","Bor"]},
  {id:"ordu", plate:52, name:"Ordu", region:"Karadeniz", famous:["Fındık","Boztepe","Perşembe yaylası"], products:["Fındık","Kivi","Mısır"]},
  {id:"rize", plate:53, name:"Rize", region:"Karadeniz", famous:["Çay","Ayder Yaylası","Muhlama"], products:["Çay","Bakır","Kivi"]},
  {id:"sakarya", plate:54, name:"Sakarya", region:"Marmara", famous:["Islama köfte","Sapanca Gölü","Acarlar Longozu"], products:["Fındık","Mısır","Meyve"]},
  {id:"samsun", plate:55, name:"Samsun", region:"Karadeniz", famous:["Bandırma Vapuru","Bafra pidesi","19 Mayıs"], products:["Tütün","Fındık","Mısır"]},
  {id:"siirt", plate:56, name:"Siirt", region:"Güneydoğu Anadolu", famous:["Bıttım sabunu","Siirt fıstığı","Büryan"], products:["Petrol","Fıstık","Zeytin"]},
  {id:"sinop", plate:57, name:"Sinop", region:"Karadeniz", famous:["Sinop mantısı","Hamsilos Koyu","Tarihi cezaevi"], products:["Balık","Pirinç","Keten"]},
  {id:"sivas", plate:58, name:"Sivas", region:"İç Anadolu", famous:["Kangal köpeği","Divriği Ulu Camii","Sivas köftesi"], products:["Demir","Krom","Buğday"]},
  {id:"tekirdag", plate:59, name:"Tekirdağ", region:"Marmara", famous:["Tekirdağ köftesi","Ayçiçeği tarlaları","Rakoczi Müzesi"], products:["Ayçiçeği","Buğday","Kiraz"]},
  {id:"tokat", plate:60, name:"Tokat", region:"Karadeniz", famous:["Tokat kebabı","Tokat yazması","Ballıca Mağarası"], products:["Domates","Biber","Üzüm"]},
  {id:"trabzon", plate:61, name:"Trabzon", region:"Karadeniz", famous:["Sümela Manastırı","Hamsi","Uzungöl"], products:["Çay","Fındık","Bakır"]},
  {id:"tunceli", plate:62, name:"Tunceli", region:"Doğu Anadolu", famous:["Munzur Vadisi","Munzur Gözeleri","Dağ doğası"], products:["Hayvancılık","Bal","Fasulye"]},
  {id:"sanliurfa", plate:63, name:"Şanlıurfa", region:"Güneydoğu Anadolu", famous:["Göbeklitepe","Balıklıgöl","Çiğ köfte"], products:["Pamuk","Buğday","Fıstık"]},
  {id:"usak", plate:64, name:"Uşak", region:"Ege", famous:["Uşak halısı","Karun Hazinesi","Tarhana"], products:["Halı","Şeker pancarı","Buğday"]},
  {id:"van", plate:65, name:"Van", region:"Doğu Anadolu", famous:["Van Gölü","Van kedisi","Van kahvaltısı"], products:["Bal","Süt ürünleri","Otlak hayvancılığı"]},
  {id:"yozgat", plate:66, name:"Yozgat", region:"İç Anadolu", famous:["Bozok yaylası","Yozgat Çamlığı","Testi kebabı"], products:["Buğday","Arpa","Mercimek"]},
  {id:"zonguldak", plate:67, name:"Zonguldak", region:"Karadeniz", famous:["Taş kömürü","Ereğli","Filyos"], products:["Taş kömürü","Fındık","Orman ürünleri"]},
  {id:"aksaray", plate:68, name:"Aksaray", region:"İç Anadolu", famous:["Ihlara Vadisi","Sultanhanı","Peribacaları (Selime)"], products:["Buğday","Şeker pancarı","Süt ürünleri"]},
  {id:"bayburt", plate:69, name:"Bayburt", region:"Karadeniz", famous:["Bayburt Kalesi","Lor dolması","Saat kulesi"], products:["Bal","Tereyağı","Hayvancılık"]},
  {id:"karaman", plate:70, name:"Karaman", region:"İç Anadolu", famous:["Karamanlı Türkçesi","Bisküvi","Elma"], products:["Elma","Buğday","Bisküvi üretimi"]},
  {id:"kirikkale", plate:71, name:"Kırıkkale", region:"İç Anadolu", famous:["Silah sanayi","Keskin tava","MKE"], products:["Sanayi","Buğday","Arpa"]},
  {id:"batman", plate:72, name:"Batman", region:"Güneydoğu Anadolu", famous:["Hasankeyf","Petrol","Batman çayı"], products:["Petrol","Buğday","Üzüm"]},
  {id:"sirnak", plate:73, name:"Şırnak", region:"Güneydoğu Anadolu", famous:["Cudi Dağı","Gabar Dağı","Mem u Zin"], products:["Petrol","Tütün","Üzüm"]},
  {id:"bartin", plate:74, name:"Bartın", region:"Karadeniz", famous:["Amasra","Amasra salatası","Çekiciler çarşısı"], products:["Fındık","Orman ürünleri","Balık"]},
  {id:"ardahan", plate:75, name:"Ardahan", region:"Doğu Anadolu", famous:["Kaşar peyniri","Çıldır Gölü","Kura Nehri"], products:["Kaşar peyniri","Bal","Hayvancılık"]},
  {id:"igdir", plate:76, name:"Iğdır", region:"Doğu Anadolu", famous:["Kayısı","Tuzluca travertenleri","Ağrı Dağı manzarası"], products:["Kayısı","Pamuk","Meyve"]},
  {id:"yalova", plate:77, name:"Yalova", region:"Marmara", famous:["Termal kaplıcalar","Yürüyen Köşk","Süs bitkileri"], products:["Süs bitkileri","Kivi","Meyve fidanı"]},
  {id:"karabuk", plate:78, name:"Karabük", region:"Karadeniz", famous:["Safranbolu evleri","Demir-çelik","Safran"], products:["Demir-çelik","Safran","Orman ürünleri"]},
  {id:"kilis", plate:79, name:"Kilis", region:"Güneydoğu Anadolu", famous:["Zeytinyağı","Kilis kebabı","Tarihi taş evler"], products:["Zeytin","Zeytinyağı","Üzüm"]},
  {id:"osmaniye", plate:80, name:"Osmaniye", region:"Akdeniz", famous:["Yer fıstığı","Karatepe","Kastabala antik kenti"], products:["Yer fıstığı","Mısır","Narenciye"]},
  {id:"duzce", plate:81, name:"Düzce", region:"Karadeniz", famous:["Fındık","Samandere Şelalesi","Konuralp"], products:["Fındık","Tütün","Mısır"]}
];

// Build lookup maps
const byId = {};
const byPlate = {};
PROVINCES.forEach(p => {
  byId[p.id] = p;
  byPlate[p.plate] = p;
  p._svgIds = p.svgIds || [p.id];
});

// State
let score = 0, streak = 0, stars = 0;
let correctCount = 0, wrongCount = 0;
let discovered = new Set();
let currentMode = null;
let currentQuestion = null;
let questionIndex = 0;
let answered = false;
let mapMode = 'explore';
let soundOn = true;
let learnList = PROVINCES.slice();
let learnIndex = 0;

const $ = (id) => document.getElementById(id);
const scoreEl = $('score');
const streakEl = $('streak');
const starsEl = $('stars');
const infoPlate = $('infoPlate');
const infoName = $('infoName');
const infoRegion = $('infoRegion');
const infoRegion2 = $('infoRegion2');
const infoPlate2 = $('infoPlate2');
const infoFamous = $('infoFamous');
const infoProduct = $('infoProduct');
const questionText = $('questionText');
const optionsEl = $('options');
const feedbackEl = $('feedback');
const qModeEl = $('qMode');
const qProgressEl = $('qProgress');
const mapHint = $('mapHint');

function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function sample(arr,n){ return shuffle(arr).slice(0,n); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

function playSound(type){
  if(!soundOn) return;
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if(!Ctx) return;
    const ctx = playSound.ctx || (playSound.ctx = new Ctx());
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if(type==='good'){ o.frequency.value=740; o.type='sine'; }
    else if(type==='bad'){ o.frequency.value=220; o.type='triangle'; }
    else { o.frequency.value=440; o.type='sine'; }
    g.gain.value=0.06;
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.stop(ctx.currentTime + 0.18);
  }catch(e){}
}

function getProvinceBySvgId(svgId){
  if(byId[svgId]) return byId[svgId];
  for(const p of PROVINCES){ if(p._svgIds && p._svgIds.includes(svgId)) return p; }
  return null;
}
function getSvgGroupsForProvince(p){ return (p._svgIds||[p.id]).map(id=>document.getElementById(id)).filter(Boolean); }
function allProvinceGroups(){ return Array.from(document.querySelectorAll('.province')); }

function colorizeMap(){
  PROVINCES.forEach(p=>{
    const color = REGION_COLORS[p.region] || '#ccc';
    getSvgGroupsForProvince(p).forEach(g=>{ g.style.fill=color; g.dataset.provinceId=p.id; });
  });
}
function clearMapStates(){ allProvinceGroups().forEach(g=>g.classList.remove('selected','correct','wrong','dimmed','target-hint')); }
function highlightProvince(p, className){ getSvgGroupsForProvince(p).forEach(g=>g.classList.add(className)); }
function dimOthers(keepList){
  const keepIds = new Set();
  keepList.forEach(p => (p._svgIds||[p.id]).forEach(id=>keepIds.add(id)));
  allProvinceGroups().forEach(g=>{ if(!keepIds.has(g.id)) g.classList.add('dimmed'); });
}

function showInfo(p){
  if(!p) return;
  infoPlate.textContent = String(p.plate).padStart(2,'0');
  infoName.textContent = p.name;
  infoRegion.textContent = p.region + ' Bölgesi';
  infoRegion2.textContent = p.region;
  infoPlate2.textContent = String(p.plate).padStart(2,'0');
  infoFamous.textContent = p.famous.join(', ');
  infoProduct.textContent = p.products.join(', ');
  clearMapStates();
  highlightProvince(p,'selected');
  discovered.add(p.id);
  updateStats();
}

function showInfoPanelOnly(p){
  infoPlate.textContent = String(p.plate).padStart(2,'0');
  infoName.textContent = p.name;
  infoRegion.textContent = p.region + ' Bölgesi';
  infoRegion2.textContent = p.region;
  infoPlate2.textContent = String(p.plate).padStart(2,'0');
  infoFamous.textContent = p.famous.join(', ');
  infoProduct.textContent = p.products.join(', ');
  discovered.add(p.id);
  updateStats();
}

function updateScoreboard(){
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  starsEl.textContent = '⭐ ' + stars;
}
function updateStats(){
  const cEl=$('statCorrect'), wEl=$('statWrong'), fEl=$('statFound');
  if(cEl) cEl.textContent = correctCount;
  if(wEl) wEl.textContent = wrongCount;
  if(fEl) fEl.textContent = discovered.size;
}
function addScore(correct){
  if(correct){
    score += 10 + Math.min(streak,5)*2;
    streak += 1;
    correctCount += 1;
    if(streak % 3 === 0) stars += 1;
    playSound('good');
  } else {
    streak = 0;
    wrongCount += 1;
    score = Math.max(0, score-2);
    playSound('bad');
  }
  updateScoreboard();
  updateStats();
}

function setFeedback(msg,type){ feedbackEl.textContent = msg; feedbackEl.className = 'feedback ' + (type||''); }
function modeLabel(mode){
  const labels={map:'Haritada Bul',plate:'Plaka Bil',famous:'Nesi Meşhur?',product:'Ne Yetişir?',region:'Bölge Bil',mixed:'Karışık'};
  return labels[mode]||mode;
}

function makeQuestion(mode){
  const pool = ['map','plate','famous','product','region','plate2','famous2','product2'];
  const concrete = mode === 'mixed' ? pick(pool) : mode;
  const p = pick(PROVINCES);
  const q = { mode: concrete, province: p, options: [], answer: null };

  if(concrete === 'map'){
    q.text = `"${p.name}" ilini haritada bulabilir misin?`;
    q.answer = p.id;
  } else if(concrete === 'plate'){
    q.text = `"${p.name}" ilinin plaka kodu kaçtır?`;
    q.answer = String(p.plate);
    const wrongs = sample(PROVINCES.filter(x=>x.id!==p.id).map(x=>String(x.plate)), 3);
    q.options = shuffle([q.answer, ...wrongs]);
  } else if(concrete === 'plate2'){
    q.text = `${p.plate} plaka kodu hangi ile aittir?`;
    q.answer = p.name;
    const wrongs = sample(PROVINCES.filter(x=>x.id!==p.id).map(x=>x.name), 3);
    q.options = shuffle([q.answer, ...wrongs]);
  } else if(concrete === 'famous'){
    q.text = `Hangisi "${p.name}" için daha çok bilinir?`;
    q.answer = p.famous[0];
    const wrongPool = PROVINCES.filter(x=>x.id!==p.id).map(x=>pick(x.famous));
    q.options = shuffle([q.answer, ...sample(wrongPool,3)]);
  } else if(concrete === 'famous2'){
    q.text = `"${p.famous[0]}" hangi il ile daha çok bilinir?`;
    q.answer = p.name;
    const wrongs = sample(PROVINCES.filter(x=>x.id!==p.id).map(x=>x.name), 3);
    q.options = shuffle([q.answer, ...wrongs]);
  } else if(concrete === 'product'){
    q.text = `"${p.name}" ili hangisiyle daha çok tanınır / ne yetiştirir / çıkarır?`;
    q.answer = p.products[0];
    const wrongPool = PROVINCES.filter(x=>x.id!==p.id).map(x=>pick(x.products));
    q.options = shuffle([q.answer, ...sample(wrongPool,3)]);
  } else if(concrete === 'product2'){
    q.text = `"${p.products[0]}" en çok hangi il ile ilişkilidir?`;
    q.answer = p.name;
    const wrongs = sample(PROVINCES.filter(x=>x.id!==p.id).map(x=>x.name), 3);
    q.options = shuffle([q.answer, ...wrongs]);
  } else if(concrete === 'region'){
    q.text = `"${p.name}" ili hangi bölgededir?`;
    q.answer = p.region;
    const regions = Object.keys(REGION_COLORS).filter(r=>r!==p.region);
    q.options = shuffle([q.answer, ...sample(regions,3)]);
  }
  return q;
}

function renderQuestion(){
  if(!currentMode) return;
  currentQuestion = makeQuestion(currentMode);
  answered = false;
  questionIndex += 1;
  qModeEl.textContent = modeLabel(currentMode);
  qProgressEl.textContent = `Soru ${questionIndex}`;
  questionText.textContent = currentQuestion.text;
  setFeedback('','');
  clearMapStates();

  if(currentQuestion.mode === 'map'){
    optionsEl.innerHTML = '<div class="map-mode-note">👆 Haritada doğru ili bulup tıkla. İstersen "İller" sekmesinden de çalışabilirsin.</div>';
    optionsEl.classList.add('empty');
    mapHint.textContent = `🎯 Görev: "${currentQuestion.province.name}" ilini haritada bul!`;
    setMapMode('quiz', false);
  } else {
    optionsEl.classList.remove('empty');
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach(opt=>{
      const btn=document.createElement('button');
      btn.className='option-btn';
      btn.textContent=opt;
      btn.addEventListener('click', ()=>handleOptionAnswer(opt, btn));
      optionsEl.appendChild(btn);
    });
    mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
  }
}

function handleOptionAnswer(selected, btn){
  if(answered || !currentQuestion) return;
  answered = true;
  const correct = selected === currentQuestion.answer;
  const buttons = Array.from(optionsEl.querySelectorAll('.option-btn'));
  buttons.forEach(b=>{
    b.disabled=true;
    if(b.textContent===currentQuestion.answer) b.classList.add('correct');
    else if(b===btn) b.classList.add('wrong');
    else b.classList.add('dim');
  });
  addScore(correct);
  setFeedback(correct ? '🎉 Harika! Doğru cevap.' : `😅 Olmadı. Doğru cevap: ${currentQuestion.answer}`, correct?'good':'bad');
  showInfo(currentQuestion.province);
  if(!correct){
    // keep selection but also ensure correct province is shown
  }
}

function handleMapClick(svgId){
  const province = getProvinceBySvgId(svgId);
  if(!province) return;

  if(currentMode && currentQuestion && currentQuestion.mode==='map' && !answered){
    answered = true;
    const correct = province.id === currentQuestion.province.id;
    clearMapStates();
    highlightProvince(currentQuestion.province,'correct');
    if(!correct) highlightProvince(province,'wrong');
    addScore(correct);
    showInfoPanelOnly(currentQuestion.province);
    clearMapStates();
    highlightProvince(currentQuestion.province,'correct');
    if(!correct) highlightProvince(province,'wrong');
    setFeedback(correct ? `🎉 Süper! ${province.name} ilini buldun.` : `😅 Bu ${province.name}. Doğru cevap: ${currentQuestion.province.name}.`, correct?'good':'bad');
    return;
  }

  showInfo(province);
}

function setMapMode(mode){
  mapMode = mode;
  document.querySelectorAll('.chip[data-mapmode]').forEach(b=> b.classList.toggle('active', b.dataset.mapmode===mode));
  if(mode==='explore' && !(currentQuestion && currentQuestion.mode==='map' && !answered)){
    mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
  }
}

function startMode(mode){
  currentMode = mode;
  questionIndex = 0;
  document.querySelectorAll('.mode-btn').forEach(b=> b.classList.toggle('active', b.dataset.mode===mode));
  // switch to quiz tab
  switchTab('quiz');
  renderQuestion();
}

function nextQuestion(){
  if(!currentMode){ setFeedback('Önce bir oyun modu seç.',''); return; }
  renderQuestion();
}
function skipQuestion(){
  if(!currentMode || !currentQuestion) return;
  if(!answered){
    answered = true;
    streak = 0;
    updateScoreboard();
    if(currentQuestion.mode==='map'){
      clearMapStates();
      highlightProvince(currentQuestion.province,'correct');
      showInfoPanelOnly(currentQuestion.province);
      clearMapStates();
      highlightProvince(currentQuestion.province,'correct');
      setFeedback(`Geçtin. Doğru cevap: ${currentQuestion.province.name}.`, 'bad');
    } else {
      const buttons = Array.from(optionsEl.querySelectorAll('.option-btn'));
      buttons.forEach(b=>{ b.disabled=true; if(b.textContent===currentQuestion.answer) b.classList.add('correct'); else b.classList.add('dim'); });
      showInfo(currentQuestion.province);
      setFeedback(`Geçtin. Doğru cevap: ${currentQuestion.answer}`,'bad');
    }
  } else {
    nextQuestion();
  }
}

/* Tabs */
function switchTab(name){
  document.querySelectorAll('.tab-btn').forEach(b=> b.classList.toggle('active', b.dataset.tab===name));
  document.querySelectorAll('.tab-panel').forEach(p=> p.classList.toggle('active', p.id === 'tab-'+name));
}

/* Learn mode */
function getLearnList(){
  const region = $('learnRegion') ? $('learnRegion').value : 'all';
  return region === 'all' ? PROVINCES.slice() : PROVINCES.filter(p=>p.region===region);
}
function renderFlashcard(){
  learnList = getLearnList();
  if(learnList.length===0) return;
  if(learnIndex >= learnList.length) learnIndex = 0;
  if(learnIndex < 0) learnIndex = learnList.length-1;
  const p = learnList[learnIndex];
  $('flashPlate').textContent = String(p.plate).padStart(2,'0');
  $('flashRegion').textContent = p.region;
  $('flashName').textContent = p.name;
  $('flashFamous').textContent = p.famous.join(', ');
  $('flashProduct').textContent = p.products.join(', ');
  $('learnProgress').textContent = `${learnIndex+1} / ${learnList.length}`;
}
function showFlashOnMap(){
  const p = learnList[learnIndex];
  if(!p) return;
  showInfo(p);
  mapHint.textContent = `📚 Öğren: ${p.name} haritada gösteriliyor.`;
  // on mobile scroll to map
  const mapPanel = document.querySelector('.map-panel');
  if(mapPanel && window.innerWidth < 900) mapPanel.scrollIntoView({behavior:'smooth', block:'start'});
}

/* City list */
function renderCityList(filter=''){
  const list = $('cityList');
  if(!list) return;
  const q = filter.trim().toLocaleLowerCase('tr');
  const items = PROVINCES.filter(p=>{
    if(!q) return true;
    const hay = `${p.name} ${p.plate} ${String(p.plate).padStart(2,'0')} ${p.region} ${p.famous.join(' ')} ${p.products.join(' ')}`.toLocaleLowerCase('tr');
    return hay.includes(q);
  });
  list.innerHTML = '';
  items.forEach(p=>{
    const div=document.createElement('div');
    div.className='city-item';
    div.innerHTML = `
      <div class="city-plate">${String(p.plate).padStart(2,'0')}</div>
      <div class="city-meta">
        <div class="city-name">${p.name}</div>
        <div class="city-sub">${p.region} • ${p.famous[0]}</div>
      </div>
      <div class="city-region-dot" style="background:${REGION_COLORS[p.region] || '#ccc'}"></div>`;
    div.addEventListener('click', ()=>{
      showInfo(p);
      mapHint.textContent = `📍 ${p.name} seçildi. Haritada vurgulandı.`;
      const mapPanel = document.querySelector('.map-panel');
      if(mapPanel && window.innerWidth < 900) mapPanel.scrollIntoView({behavior:'smooth', block:'start'});
    });
    list.appendChild(div);
  });
  if(items.length===0){
    list.innerHTML = '<div class="map-mode-note">Sonuç bulunamadı.</div>';
  }
}

/* Region legend filter */
function wireLegend(){
  document.querySelectorAll('.legend-item').forEach(item=>{
    item.style.cursor='pointer';
    item.addEventListener('click', ()=>{
      const name = item.textContent.trim();
      // toggle
      const active = item.classList.toggle('active-filter');
      document.querySelectorAll('.legend-item').forEach(i=>{ if(i!==item) i.classList.remove('active-filter'); });
      if(!active){
        clearMapStates();
        mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
        return;
      }
      clearMapStates();
      const regionProvinces = PROVINCES.filter(p=>p.region===name);
      dimOthers(regionProvinces);
      mapHint.textContent = `📍 ${name} Bölgesi gösteriliyor (${regionProvinces.length} il). İllere tıklayabilirsin.`;
    });
  });
}

function resetGame(){
  score=0; streak=0; stars=0; correctCount=0; wrongCount=0; discovered=new Set();
  currentMode=null; currentQuestion=null; questionIndex=0; answered=false;
  updateScoreboard(); updateStats();
  clearMapStates();
  showInfo(byId['ankara']);
  questionText.textContent = 'Yukarıdan bir oyun modu seç. Haritada bul modunda doğru ili haritadan tıkla!';
  optionsEl.innerHTML=''; optionsEl.classList.remove('empty');
  setFeedback('Oyun sıfırlandı. Yeni bir mod seçebilirsin! 🎈','');
  qModeEl.textContent='Mod seç'; qProgressEl.textContent='Soru 0 / 0';
  document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));
}

function wireEvents(){
  allProvinceGroups().forEach(g=> g.addEventListener('click', ()=>handleMapClick(g.id)));

  document.querySelectorAll('.mode-btn').forEach(btn=> btn.addEventListener('click', ()=>startMode(btn.dataset.mode)));

  document.querySelectorAll('.chip[data-mapmode]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      setMapMode(btn.dataset.mapmode);
      if(btn.dataset.mapmode==='explore'){
        if(!(currentQuestion && currentQuestion.mode==='map' && !answered)) mapHint.textContent='Bir ile tıkla, bilgilerini gör!';
      } else {
        if(!currentMode) startMode('map');
        else if(currentQuestion && currentQuestion.mode!=='map') mapHint.textContent='Harita modu açık. "Haritada Bul" sorusunda ili tıkla.';
      }
    });
  });

  $('btnNext').addEventListener('click', nextQuestion);
  $('btnSkip').addEventListener('click', skipQuestion);

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(btn=> btn.addEventListener('click', ()=> switchTab(btn.dataset.tab)));

  // Learn
  $('learnRegion').addEventListener('change', ()=>{ learnIndex=0; renderFlashcard(); });
  $('btnPrevCard').addEventListener('click', ()=>{ learnIndex--; renderFlashcard(); });
  $('btnNextCard').addEventListener('click', ()=>{ learnIndex++; renderFlashcard(); });
  $('btnShowOnMap').addEventListener('click', showFlashOnMap);

  // List
  $('citySearch').addEventListener('input', (e)=> renderCityList(e.target.value));

  // Settings
  $('soundToggle').addEventListener('change', (e)=>{ soundOn = e.target.checked; if(soundOn) playSound('click'); });
  $('btnReset').addEventListener('click', resetGame);

  wireLegend();
}

function init(){
  colorizeMap();
  wireEvents();
  updateScoreboard();
  updateStats();
  renderFlashcard();
  renderCityList('');
  showInfo(byId['ankara']);
  setFeedback('Bir mod seçip oyuna başlayabilirsin! 🎈', '');
}

document.addEventListener('DOMContentLoaded', init);

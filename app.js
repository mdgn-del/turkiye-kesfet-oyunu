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
  {id:"adiyaman", plate:2, name:"Adıyaman", region:"Güneydoğu Anadolu", famous:["Nemrut Dağı","Çiğ köfte","Tütün"], products:["Tütün","Fıstık","Üzüm"]},
  {id:"afyonkarahisar", plate:3, name:"Afyonkarahisar", region:"Ege", famous:["Sucuk","Kaymak","Afyon kalesi"], products:["Mermer","Haşhaş","Süt ürünleri"]},
  {id:"agri", plate:4, name:"Ağrı", region:"Doğu Anadolu", famous:["Ağrı Dağı","İshak Paşa Sarayı","Abdigör köftesi"], products:["Hayvancılık","Bal","Peynir"]},
  {id:"amasya", plate:5, name:"Amasya", region:"Karadeniz", famous:["Amasya elması","Kral kaya mezarları","Yalıboyu evleri"], products:["Elma","Kiraz","Tütün"]},
  {id:"ankara", plate:6, name:"Ankara", region:"İç Anadolu", famous:["Anıtkabir","Ankara kedisi","Ankara tavası"], products:["Arpa","Buğday","Tiftik keçisi"]},
  {id:"antalya", plate:7, name:"Antalya", region:"Akdeniz", famous:["Düden Şelalesi","Konyaaltı Plajı","Turunçgiller"], products:["Turunçgil","Muz","Seracılık ürünleri"]},
  {id:"artvin", plate:8, name:"Artvin", region:"Karadeniz", famous:["Karagöl","Macahel","Laz böreği"], products:["Çay","Fındık","Bal"]},
  {id:"aydin", plate:9, name:"Aydın", region:"Ege", famous:["Efes Antik Kenti","İncir","Kuşadası"], products:["İncir","Zeytin","Pamuk"]},
  {id:"balikesir", plate:10, name:"Balıkesir", region:"Marmara", famous:["Ayvalık tostu","Kaz Dağları","Höşmerim"], products:["Zeytin","Zeytinyağı","Süt ürünleri"]},
  {id:"bilecik", plate:11, name:"Bilecik", region:"Marmara", famous:["Söğüt Ertuğrul Gazi Türbesi","Bıldırcın kebabı","Seramik"], products:["Seramik","Buğday","Meyve"]},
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
  {id:"elazig", plate:23, name:"Elazığ", region:"Doğu Anadolu", famous:["Harput Kalesi","Orcik şekeri","Çedene kahvesi"], products:["Üzüm","Kayısı","Şeker pancarı"]},
  {id:"erzincan", plate:24, name:"Erzincan", region:"Doğu Anadolu", famous:["Erzincan tulum peyniri","Girlevik Şelalesi","Kemah"], products:["Tulum peyniri","Bal","Hayvancılık"]},
  {id:"erzurum", plate:25, name:"Erzurum", region:"Doğu Anadolu", famous:["Palandöken","Cağ kebabı","Oltu taşı"], products:["Peynir","Bal","Hayvancılık"]},
  {id:"eskisehir", plate:26, name:"Eskişehir", region:"İç Anadolu", famous:["Lületaşı","Porsuk Çayı","Çibörek"], products:["Lületaşı","Şeker pancarı","Buğday"]},
  {id:"gaziantep", plate:27, name:"Gaziantep", region:"Güneydoğu Anadolu", famous:["Baklava","Zeugma Müzesi","Antep fıstığı"], products:["Antep fıstığı","Kırmızı biber","Halıcılık"]},
  {id:"giresun", plate:28, name:"Giresun", region:"Karadeniz", famous:["Fındık","Giresun Adası","Tombul fındık"], products:["Fındık","Kivi","Mısır"]},
  {id:"gumushane", plate:29, name:"Gümüşhane", region:"Karadeniz", famous:["Kuşburnu pestili","Karaca Mağarası","Cevizli sucuk"], products:["Pestil","Bal","Ceviz"]},
  {id:"hakkari", plate:30, name:"Hakkâri", region:"Doğu Anadolu", famous:["Cilo Dağları","Zap Vadisi","Kilim dokumacılığı"], products:["Bal","Hayvancılık","Ceviz"]},
  {id:"hatay", plate:31, name:"Hatay", region:"Akdeniz", famous:["Künefe","Taş yapı evler","Mozaik müzesi"], products:["Zeytin","Narenciye","Defne"]},
  {id:"isparta", plate:32, name:"Isparta", region:"Akdeniz", famous:["Gül","Lavanta","Eğirdir Gölü"], products:["Gül yağı","Elma","Kiraz"]},
  {id:"mersin", plate:33, name:"Mersin", region:"Akdeniz", famous:["Tantuni","Kız Kalesi","Cezerye"], products:["Narenciye","Muz","Limon"]},
  {id:"istanbul", plate:34, name:"İstanbul", region:"Marmara", famous:["Ayasofya","Galata Kulesi","Simit ve boğaz manzarası"], products:["Turizm","Sanayi","Balık"], svgIds:["istanbul-asya","istanbul-avrupa"]},
  {id:"izmir", plate:35, name:"İzmir", region:"Ege", famous:["Saat Kulesi","Boyoz","Efes ve Kordon"], products:["Zeytin","İncir","Üzüm"]},
  {id:"kars", plate:36, name:"Kars", region:"Doğu Anadolu", famous:["Kars kaşarı","Ani Harabeleri","Kaz eti"], products:["Kaşar peyniri","Bal","Hayvancılık"]},
  {id:"kastamonu", plate:37, name:"Kastamonu", region:"Karadeniz", famous:["Kastamonu pastırması","İnebolu evleri","Küre Dağları"], products:["Sarımsak","Şeker fasulyesi","Orman ürünleri"]},
  {id:"kayseri", plate:38, name:"Kayseri", region:"İç Anadolu", famous:["Mantı","Pastırma","Erciyes Dağı"], products:["Pastırma","Sucuk","Buğday"]},
  {id:"kirklareli", plate:39, name:"Kırklareli", region:"Marmara", famous:["Longoz ormanları","Hardaliye","Peynir"], products:["Ayçiçeği","Buğday","Süt ürünleri"]},
  {id:"kirsehir", plate:40, name:"Kırşehir", region:"İç Anadolu", famous:["Ahi Evran","Neşet Ertaş","Cacabey Medresesi"], products:["Buğday","Nohut","Arpa"]},
  {id:"kocaeli", plate:41, name:"Kocaeli", region:"Marmara", famous:["Pişmaniye","Hereke halısı","Saat kulesi"], products:["Sanayi","Fındık","Meyve"]},
  {id:"konya", plate:42, name:"Konya", region:"İç Anadolu", famous:["Mevlana Müzesi","Etli ekmek","Tropikal kelebek bahçesi"], products:["Buğday","Şeker pancarı","Mısır"]},
  {id:"kutahya", plate:43, name:"Kütahya", region:"Ege", famous:["Çini","Aizanoi Antik Kenti","Porselen"], products:["Porselen","Çini","Şeker pancarı"]},
  {id:"malatya", plate:44, name:"Malatya", region:"Doğu Anadolu", famous:["Kayısı","Battalgazi","Levent Vadisi"], products:["Kayısı","Kuru kayısı","Armut"]},
  {id:"manisa", plate:45, name:"Manisa", region:"Ege", famous:["Mesir macunu","Alaşehir üzümü","Spil Dağı"], products:["Üzüm","Zeytin","Kuru üzüm"]},
  {id:"kahramanmaras", plate:46, name:"Kahramanmaraş", region:"Akdeniz", famous:["Dondurma","Biber","Germanicia mozaikleri"], products:["Kırmızı biber","Dondurma malzemeleri","Pamuk"]},
  {id:"mardin", plate:47, name:"Mardin", region:"Güneydoğu Anadolu", famous:["Taş evler","Midyat telkari","Süryani şarabı"], products:["Buğday","Antep fıstığı","Mercimek"]},
  {id:"mugla", plate:48, name:"Muğla", region:"Ege", famous:["Bodrum","Marmaris","Ölüdeniz"], products:["Bal","Zeytin","Turizm"]},
  {id:"mus", plate:49, name:"Muş", region:"Doğu Anadolu", famous:["Malazgirt Ovası","Lale tarlaları","Kaz"], products:["Buğday","Şeker pancarı","Hayvancılık"]},
  {id:"nevsehir", plate:50, name:"Nevşehir", region:"İç Anadolu", famous:["Kapadokya","Peri bacaları","Testi kebabı"], products:["Patates","Kuru fasulye","Üzüm"]},
  {id:"nigde", plate:51, name:"Niğde", region:"İç Anadolu", famous:["Elma","Aladağlar","Gümüşler Manastırı"], products:["Elma","Patates","Bor"]},
  {id:"ordu", plate:52, name:"Ordu", region:"Karadeniz", famous:["Fındık","Boztepe","Perşembe yaylası"], products:["Fındık","Kivi","Mısır"]},
  {id:"rize", plate:53, name:"Rize", region:"Karadeniz", famous:["Çay","Ayder Yaylası","Muhlama"], products:["Çay","Kivi","Anzer balı"]},
  {id:"sakarya", plate:54, name:"Sakarya", region:"Marmara", famous:["Islama köfte","Sapanca Gölü","Acarlar Longozu"], products:["Fındık","Mısır","Meyve"]},
  {id:"samsun", plate:55, name:"Samsun", region:"Karadeniz", famous:["Bandırma Vapuru","Bafra pidesi","19 Mayıs"], products:["Tütün","Fındık","Mısır"]},
  {id:"siirt", plate:56, name:"Siirt", region:"Güneydoğu Anadolu", famous:["Bıttım sabunu","Siirt fıstığı","Büryan"], products:["Fıstık","Zeytin","Tütün"]},
  {id:"sinop", plate:57, name:"Sinop", region:"Karadeniz", famous:["Sinop mantısı","Hamsilos Koyu","Tarihi cezaevi"], products:["Balık","Pirinç","Keten"]},
  {id:"sivas", plate:58, name:"Sivas", region:"İç Anadolu", famous:["Kangal köpeği","Divriği Ulu Camii","Sivas köftesi"], products:["Buğday","Arpa","Hayvancılık"]},
  {id:"tekirdag", plate:59, name:"Tekirdağ", region:"Marmara", famous:["Tekirdağ köftesi","Ayçiçeği tarlaları","Rakoczi Müzesi"], products:["Ayçiçeği","Buğday","Kiraz"]},
  {id:"tokat", plate:60, name:"Tokat", region:"Karadeniz", famous:["Tokat kebabı","Tokat yazması","Ballıca Mağarası"], products:["Domates","Biber","Üzüm"]},
  {id:"trabzon", plate:61, name:"Trabzon", region:"Karadeniz", famous:["Sümela Manastırı","Hamsi","Uzungöl"], products:["Çay","Fındık","Hamsi"]},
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
  // also map svg ids
  const ids = p.svgIds || [p.id];
  p._svgIds = ids;
});

// State
let score = 0;
let streak = 0;
let stars = 0;
let currentMode = null; // 'map','plate','famous','product','region','mixed'
let currentQuestion = null;
let questionIndex = 0;
let totalAsked = 0;
let answered = false;
let mapMode = 'explore'; // 'explore' or 'quiz'
let questionPool = [];

// DOM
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

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sample(arr, n) { return shuffle(arr).slice(0, n); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function getProvinceBySvgId(svgId) {
  if (byId[svgId]) return byId[svgId];
  // handle istanbul split
  for (const p of PROVINCES) {
    if (p._svgIds && p._svgIds.includes(svgId)) return p;
  }
  return null;
}

function getSvgGroupsForProvince(p) {
  const ids = p._svgIds || [p.id];
  return ids.map(id => document.getElementById(id)).filter(Boolean);
}

function allProvinceGroups() {
  return Array.from(document.querySelectorAll('.province'));
}

function colorizeMap() {
  PROVINCES.forEach(p => {
    const color = REGION_COLORS[p.region] || '#ccc';
    getSvgGroupsForProvince(p).forEach(g => {
      g.style.fill = color;
      g.dataset.provinceId = p.id;
    });
  });
}

function clearMapStates() {
  allProvinceGroups().forEach(g => {
    g.classList.remove('selected','correct','wrong','dimmed','target-hint');
  });
}

function highlightProvince(p, className) {
  getSvgGroupsForProvince(p).forEach(g => g.classList.add(className));
}

function dimOthers(keepProvince) {
  const keepIds = new Set((keepProvince._svgIds || [keepProvince.id]));
  allProvinceGroups().forEach(g => {
    if (!keepIds.has(g.id)) g.classList.add('dimmed');
  });
}

function showInfo(p) {
  if (!p) return;
  infoPlate.textContent = String(p.plate).padStart(2,'0');
  infoName.textContent = p.name;
  infoRegion.textContent = p.region + ' Bölgesi';
  infoRegion2.textContent = p.region;
  infoPlate2.textContent = String(p.plate).padStart(2,'0');
  infoFamous.textContent = p.famous.join(', ');
  infoProduct.textContent = p.products.join(', ');
  clearMapStates();
  highlightProvince(p, 'selected');
}

function updateScoreboard() {
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  starsEl.textContent = '⭐ ' + stars;
}

function addScore(correct) {
  if (correct) {
    score += 10 + Math.min(streak, 5) * 2;
    streak += 1;
    if (streak % 3 === 0) stars += 1;
  } else {
    streak = 0;
    score = Math.max(0, score - 2);
  }
  updateScoreboard();
}

function setFeedback(msg, type) {
  feedbackEl.textContent = msg;
  feedbackEl.className = 'feedback ' + (type || '');
}

function modeLabel(mode) {
  const labels = {
    map: 'Haritada Bul',
    plate: 'Plaka Bil',
    famous: 'Nesi Meşhur?',
    product: 'Ne Yetişir?',
    region: 'Bölge Bil',
    mixed: 'Karışık'
  };
  return labels[mode] || mode;
}

function makeQuestion(mode) {
  // For mixed, pick a concrete mode
  const concrete = mode === 'mixed' ? pick(['map','plate','famous','product','region']) : mode;
  const p = pick(PROVINCES);
  const q = { mode: concrete, province: p, options: [], answer: null };

  if (concrete === 'map') {
    q.text = `"${p.name}" ilini haritada bulabilir misin?`;
    q.answer = p.id;
    q.options = []; // answered by clicking map
  } else if (concrete === 'plate') {
    q.text = `"${p.name}" ilinin plaka kodu kaçtır?`;
    q.answer = String(p.plate);
    const wrongs = sample(PROVINCES.filter(x => x.id !== p.id).map(x => String(x.plate)), 3);
    q.options = shuffle([q.answer, ...wrongs]);
  } else if (concrete === 'famous') {
    q.text = `Hangisi "${p.name}" için daha çok bilinir?`;
    q.answer = p.famous[0];
    // pick wrong famous items from other provinces
    const wrongPool = PROVINCES.filter(x => x.id !== p.id).map(x => pick(x.famous));
    q.options = shuffle([q.answer, ...sample(wrongPool, 3)]);
  } else if (concrete === 'product') {
    q.text = `"${p.name}" ili hangisiyle daha çok tanınır / ne yetiştirir?`;
    q.answer = p.products[0];
    const wrongPool = PROVINCES.filter(x => x.id !== p.id).map(x => pick(x.products));
    q.options = shuffle([q.answer, ...sample(wrongPool, 3)]);
  } else if (concrete === 'region') {
    q.text = `"${p.name}" ili hangi bölgededir?`;
    q.answer = p.region;
    const regions = Object.keys(REGION_COLORS).filter(r => r !== p.region);
    q.options = shuffle([q.answer, ...sample(regions, 3)]);
  }
  return q;
}

function renderQuestion() {
  if (!currentMode) return;
  currentQuestion = makeQuestion(currentMode);
  answered = false;
  questionIndex += 1;
  totalAsked += 1;
  qModeEl.textContent = modeLabel(currentMode);
  qProgressEl.textContent = `Soru ${questionIndex}`;
  questionText.textContent = currentQuestion.text;
  setFeedback('', '');
  clearMapStates();

  if (currentQuestion.mode === 'map') {
    optionsEl.innerHTML = '<div class="map-mode-note">👆 Haritada doğru ili bulup tıkla. İpucu istersen önce haritayı keşfet modunda gezebilirsin.</div>';
    optionsEl.classList.add('empty');
    mapHint.textContent = `🎯 Görev: "${currentQuestion.province.name}" ilini haritada bul!`;
    // set map to quiz feel
    setMapMode('quiz', false);
  } else {
    optionsEl.classList.remove('empty');
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleOptionAnswer(opt, btn));
      optionsEl.appendChild(btn);
    });
    mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
    // keep explore mode visually but don't force; just don't interfere
  }
}

function handleOptionAnswer(selected, btn) {
  if (answered || !currentQuestion) return;
  answered = true;
  const correct = selected === currentQuestion.answer;
  const buttons = Array.from(optionsEl.querySelectorAll('.option-btn'));
  buttons.forEach(b => {
    b.disabled = true;
    if (b.textContent === currentQuestion.answer) b.classList.add('correct');
    else if (b === btn) b.classList.add('wrong');
    else b.classList.add('dim');
  });
  addScore(correct);
  if (correct) {
    setFeedback('🎉 Harika! Doğru cevap.', 'good');
  } else {
    setFeedback(`😅 Olmadı. Doğru cevap: ${currentQuestion.answer}`, 'bad');
  }
  // show the province on map
  showInfo(currentQuestion.province);
  if (!correct) {
    // also mark wrong selection context by keeping info shown; map shows selected
  }
}

function handleMapClick(svgId) {
  const province = getProvinceBySvgId(svgId);
  if (!province) return;

  // If in map quiz mode and question is active
  if (currentMode && currentQuestion && currentQuestion.mode === 'map' && !answered) {
    answered = true;
    const correct = province.id === currentQuestion.province.id;
    clearMapStates();
    // show correct one
    highlightProvince(currentQuestion.province, 'correct');
    if (!correct) {
      highlightProvince(province, 'wrong');
      setFeedback(`😅 Bu ${province.name}. Doğru cevap: ${currentQuestion.province.name}.`, 'bad');
    } else {
      setFeedback(`🎉 Süper! ${province.name} ilini buldun.`, 'good');
    }
    addScore(correct);
    // show info of the correct province
    showInfoPanelOnly(currentQuestion.province);
    // re-apply correct/wrong classes after showInfoPanelOnly clears
    clearMapStates();
    highlightProvince(currentQuestion.province, 'correct');
    if (!correct) highlightProvince(province, 'wrong');
    return;
  }

  // Explore mode: just show info
  showInfo(province);
  // If a non-map quiz is active and unanswered, don't interfere; just show info
}

function showInfoPanelOnly(p) {
  infoPlate.textContent = String(p.plate).padStart(2,'0');
  infoName.textContent = p.name;
  infoRegion.textContent = p.region + ' Bölgesi';
  infoRegion2.textContent = p.region;
  infoPlate2.textContent = String(p.plate).padStart(2,'0');
  infoFamous.textContent = p.famous.join(', ');
  infoProduct.textContent = p.products.join(', ');
}

function setMapMode(mode, updateButtons = true) {
  mapMode = mode;
  if (updateButtons) {
    document.querySelectorAll('.chip[data-mapmode]').forEach(b => {
      b.classList.toggle('active', b.dataset.mapmode === mode);
    });
  } else {
    // When quiz triggers map mode, reflect in buttons
    document.querySelectorAll('.chip[data-mapmode]').forEach(b => {
      b.classList.toggle('active', b.dataset.mapmode === mode);
    });
  }
  if (mode === 'explore') {
    mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
  }
}

function startMode(mode) {
  currentMode = mode;
  questionIndex = 0;
  // mark active button
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  renderQuestion();
}

function nextQuestion() {
  if (!currentMode) {
    setFeedback('Önce bir oyun modu seç.', '');
    return;
  }
  renderQuestion();
}

function skipQuestion() {
  if (!currentMode || !currentQuestion) return;
  if (!answered) {
    answered = true;
    streak = 0;
    updateScoreboard();
    if (currentQuestion.mode === 'map') {
      clearMapStates();
      highlightProvince(currentQuestion.province, 'correct');
      showInfoPanelOnly(currentQuestion.province);
      clearMapStates();
      highlightProvince(currentQuestion.province, 'correct');
      setFeedback(`Geçtin. Doğru cevap: ${currentQuestion.province.name}.`, 'bad');
    } else {
      const buttons = Array.from(optionsEl.querySelectorAll('.option-btn'));
      buttons.forEach(b => {
        b.disabled = true;
        if (b.textContent === currentQuestion.answer) b.classList.add('correct');
        else b.classList.add('dim');
      });
      showInfo(currentQuestion.province);
      setFeedback(`Geçtin. Doğru cevap: ${currentQuestion.answer}`, 'bad');
    }
  } else {
    nextQuestion();
  }
}

function wireEvents() {
  // Map clicks
  allProvinceGroups().forEach(g => {
    g.addEventListener('click', () => handleMapClick(g.id));
  });

  // Mode buttons
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => startMode(btn.dataset.mode));
  });

  // Map mode chips
  document.querySelectorAll('.chip[data-mapmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      setMapMode(btn.dataset.mapmode);
      if (btn.dataset.mapmode === 'explore') {
        // don't kill current quiz, just hint
        if (!(currentQuestion && currentQuestion.mode === 'map' && !answered)) {
          mapHint.textContent = 'Bir ile tıkla, bilgilerini gör!';
        }
      } else {
        // quiz map mode: if no current map question, start one
        if (!currentMode) startMode('map');
        else if (currentQuestion && currentQuestion.mode !== 'map') {
          // keep current mode but hint
          mapHint.textContent = 'Harita modu açık. "Haritada Bul" sorusunda ili tıkla.';
        }
      }
    });
  });

  $('btnNext').addEventListener('click', nextQuestion);
  $('btnSkip').addEventListener('click', skipQuestion);
}

function init() {
  colorizeMap();
  wireEvents();
  updateScoreboard();
  // Show a default province (Ankara) as example
  showInfo(byId['ankara']);
  // friendly initial message
  setFeedback('Bir mod seçip oyuna başlayabilirsin! 🎈', '');
}

document.addEventListener('DOMContentLoaded', init);

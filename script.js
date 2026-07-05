/* =========================================================================
   EUROPE SUMMER TRIP 2026 — logic, i18n & interactions
   Languages: English / Русский / Oʻzbek  (English fallback)
   ========================================================================= */
"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

/* ---------- images (loaded in the visitor's browser; graceful fallback) ---------- */
const U = id => id ? `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1300&q=80` : "";
const IMG = {
  hero:     { u:"1502602898657-3e91760cbb34", g:"🗼", c1:"#21496e", c2:"#0b1930" },
  eiffel:   { u:"1502602898657-3e91760cbb34", g:"🗼", c1:"#21496e", c2:"#0b1930" },
  paris:    { u:"1499856871958-5b9627545d1a", g:"🏙️", c1:"#26466a", c2:"#0c1a2c" },
  louvre:   { u:"1565099824688-e93eb20fe622", g:"🏛️", c1:"#2a3d63", c2:"#0d1526" },
  disney:   { u:"",                            g:"🏰", c1:"#2a1650", c2:"#0b0620" },
  venice:   { u:"1514890547357-a9ee288728e0", g:"🛶", c1:"#0f5560", c2:"#08222a" },
  gondola:  { u:"1523906834658-6e24ef2386f9", g:"🚣", c1:"#12606a", c2:"#082228" },
  rialto:   { u:"1528114039593-4366cc08227d", g:"🌉", c1:"#155a63", c2:"#08222a" },
  florence: { u:"1541370976299-4d24ebbc9077", g:"⛪", c1:"#5a4620", c2:"#221a0b" },
  rome:     { u:"1552832230-c0197dd311b5",     g:"🏟️", c1:"#5a2e2e", c2:"#211010" },
  colosseum:{ u:"1552832230-c0197dd311b5",     g:"🏟️", c1:"#5a2e2e", c2:"#211010" },
  trevi:    { u:"1525874684015-58379d421a52",  g:"⛲", c1:"#4c3a5e", c2:"#171024" },
  vatican:  { u:"",                            g:"⛪", c1:"#4a3d64", c2:"#161125" },
  nice:     { u:"1491166617655-0723a0999cfc",  g:"🏖️", c1:"#12546b", c2:"#082430" },
  riviera:  { u:"1533104816931-20fa691ff6ca",  g:"🌊", c1:"#13627e", c2:"#082630" },
  monaco:   { u:"1596436889106-be35e843f974",  g:"🛥️", c1:"#1a2f5c", c2:"#0a1330" },
  flight:   { u:"1436491865332-7a61a109cc05",  g:"✈️", c1:"#1c4a6e", c2:"#0a1a2b" },
  train:    { u:"1474487548417-781cb71495f3",  g:"🚆", c1:"#2a3340", c2:"#0e141c" }
};
function fillMedia(key, alt, sub){
  const m = IMG[key] || {};
  const img = m.u ? `<img class="imgel" loading="lazy" alt="${alt}" src="${U(m.u)}" onerror="this.remove()">` : "";
  return `<div class="fallback" style="--fb1:${m.c1||"#12314e"};--fb2:${m.c2||"#0a1626"}">
      <span class="glyph">${m.g||"📍"}</span><span class="nm">${alt}</span>${sub?`<span class="sub">${sub}</span>`:""}
    </div>${img}`;
}

/* =========================================================================
   TRANSLATION DICTIONARIES
   ========================================================================= */
const CITY = {
  Tashkent:{en:"Tashkent",ru:"Ташкент",uz:"Toshkent"},
  Paris:{en:"Paris",ru:"Париж",uz:"Parij"},
  Venice:{en:"Venice",ru:"Венеция",uz:"Venesiya"},
  Florence:{en:"Florence",ru:"Флоренция",uz:"Florensiya"},
  Rome:{en:"Rome",ru:"Рим",uz:"Rim"},
  Nice:{en:"Nice",ru:"Ницца",uz:"Nitstsa"},
  Monaco:{en:"Monaco",ru:"Монако",uz:"Monako"}
};
const COUNTRY = {
  France:{en:"France",ru:"Франция",uz:"Fransiya"},
  Italy:{en:"Italy",ru:"Италия",uz:"Italiya"},
  Monaco:{en:"Monaco",ru:"Монако",uz:"Monako"}
};
const DOW = {
  mon:{en:"Monday",ru:"Понедельник",uz:"Dushanba"},
  tue:{en:"Tuesday",ru:"Вторник",uz:"Seshanba"},
  wed:{en:"Wednesday",ru:"Среда",uz:"Chorshanba"},
  thu:{en:"Thursday",ru:"Четверг",uz:"Payshanba"},
  fri:{en:"Friday",ru:"Пятница",uz:"Juma"},
  sat:{en:"Saturday",ru:"Суббота",uz:"Shanba"},
  sun:{en:"Sunday",ru:"Воскресенье",uz:"Yakshanba"}
};
const MON = {en:"Jul",ru:"июля",uz:"iyul"};
const LABELS = {
  flight:{en:"Flight",ru:"Рейс",uz:"Reys"},
  route:{en:"Route",ru:"Маршрут",uz:"Marshrut"},
  hotel:{en:"Hotel",ru:"Отель",uz:"Mehmonxona"},
  checkin:{en:"Check-in",ru:"Заселение",uz:"Kirish"},
  checkout:{en:"Check-out",ru:"Выезд",uz:"Chiqish"},
  weather:{en:"Weather",ru:"Погода",uz:"Ob-havo"},
  train:{en:"Train",ru:"Поезд",uz:"Poyezd"},
  train1:{en:"Train 1",ru:"Поезд 1",uz:"1-poyezd"},
  train2:{en:"Train 2",ru:"Поезд 2",uz:"2-poyezd"},
  guide:{en:"Guide",ru:"Гид",uz:"Gid"},
  city:{en:"City",ru:"Город",uz:"Shahar"},
  start:{en:"Start",ru:"Начало",uz:"Boshlanish"},
  tickets:{en:"Tickets",ru:"Билеты",uz:"Chiptalar"},
  pace:{en:"Pace",ru:"Темп",uz:"Sur'at"},
  park:{en:"Park",ru:"Парк",uz:"Park"},
  country:{en:"Country",ru:"Страна",uz:"Mamlakat"},
  rail:{en:"Rail",ru:"Ж/д",uz:"Temir yo'l"},
  lastStop:{en:"Last stop",ru:"Финал",uz:"Oxirgi manzil"},
  dressCode:{en:"Dress code",ru:"Дресс-код",uz:"Kiyim"},
  water:{en:"Water",ru:"Вода",uz:"Suv"},
  activities:{en:"Activities",ru:"Развлечения",uz:"Tadbirlar"}
};
const PLACES = {
  eiffel:{en:"Eiffel Tower",ru:"Эйфелева башня",uz:"Eyfel minorasi"},
  arc:{en:"Arc de Triomphe",ru:"Триумфальная арка",uz:"Zafar arki"},
  seine:{en:"Seine River",ru:"Река Сена",uz:"Sena daryosi"},
  louvreExt:{en:"Louvre (outside)",ru:"Лувр снаружи",uz:"Luvr (tashqaridan)"},
  louvre:{en:"Louvre Museum",ru:"Музей Лувр",uz:"Luvr muzeyi"},
  montmartre:{en:"Montmartre",ru:"Монмартр",uz:"Monmartr"},
  parisStreets:{en:"Paris streets",ru:"Улицы Парижа",uz:"Parij ko'chalari"},
  cafe:{en:"Café time",ru:"Кофе-пауза",uz:"Kofe tanaffusi"},
  castle:{en:"Fairy-tale castle",ru:"Сказочный замок",uz:"Ertak qasri"},
  parades:{en:"Parades",ru:"Парады",uz:"Paradlar"},
  fireworks:{en:"Fireworks",ru:"Фейерверк",uz:"Otashin"},
  grandCanal:{en:"Grand Canal",ru:"Гранд-канал",uz:"Katta kanal"},
  gondolas:{en:"Gondolas",ru:"Гондолы",uz:"Gondolalar"},
  rialto:{en:"Rialto Bridge",ru:"Мост Риальто",uz:"Rialto ko'prigi"},
  sanMarco:{en:"St. Mark's Square",ru:"Площадь Сан-Марко",uz:"San-Marko maydoni"},
  basilica:{en:"St Mark's Basilica",ru:"Собор Сан-Марко",uz:"San-Marko bazilikasi"},
  sunset:{en:"Sunset over the lagoon",ru:"Закат над лагуной",uz:"Lagunada quyosh botishi"},
  hiddenCanals:{en:"Quiet canals",ru:"Тихие каналы",uz:"Sokin kanallar"},
  cicchetti:{en:"Local cicchetti",ru:"Местные чиккетти",uz:"Mahalliy cicchetti"},
  photography:{en:"Photo walk",ru:"Фотопрогулка",uz:"Foto sayr"},
  florenceStop:{en:"Florence stopover",ru:"Остановка во Флоренции",uz:"Florensiyada to'xtash"},
  duomo:{en:"Duomo view",ru:"Вид на Дуомо",uz:"Duomo manzarasi"},
  termini:{en:"Arrive Roma Termini",ru:"Прибытие на Термини",uz:"Roma Termini'ga yetish"},
  colosseum:{en:"Colosseum",ru:"Колизей",uz:"Kolizey"},
  forum:{en:"Roman Forum",ru:"Римский форум",uz:"Rim forumi"},
  palatine:{en:"Palatine Hill",ru:"Палатинский холм",uz:"Palatin tepaligi"},
  piazzaVenezia:{en:"Piazza Venezia",ru:"Площадь Венеции",uz:"Venesiya maydoni"},
  trevi:{en:"Trevi Fountain",ru:"Фонтан Треви",uz:"Trevi favvorasi"},
  spanishSteps:{en:"Spanish Steps",ru:"Испанская лестница",uz:"Ispan zinapoyasi"},
  vaticanMuseums:{en:"Vatican Museums",ru:"Музеи Ватикана",uz:"Vatikan muzeylari"},
  stPeters:{en:"St. Peter's Basilica",ru:"Собор Св. Петра",uz:"Avliyo Pyotr bazilikasi"},
  sistine:{en:"Sistine Chapel",ru:"Сикстинская капелла",uz:"Sikstin kapellasi"},
  castelSant:{en:"Castel Sant'Angelo",ru:"Замок Св. Ангела",uz:"Avliyo Angel qal'asi"},
  pantheon:{en:"Pantheon",ru:"Пантеон",uz:"Panteon"},
  navona:{en:"Piazza Navona",ru:"Площадь Навона",uz:"Navona maydoni"},
  trastevere:{en:"Trastevere",ru:"Трастевере",uz:"Trastevere"},
  jardin:{en:"Jardin Albert 1er",ru:"Сад Альберта I",uz:"Albert I bog'i"},
  massena:{en:"Place Masséna",ru:"Площадь Массена",uz:"Massena maydoni"},
  promenade:{en:"Promenade des Anglais",ru:"Английская набережная",uz:"Angliya sohili"},
  fenocchio:{en:"Fenocchio gelato",ru:"Мороженое Fenocchio",uz:"Fenocchio muzqaymog'i"},
  oldTownNice:{en:"Old Town",ru:"Старый город",uz:"Eski shahar"},
  castleHill:{en:"Castle Hill",ru:"Замковый холм",uz:"Qasr tepaligi"},
  beach:{en:"Beach",ru:"Пляж",uz:"Plyaj"},
  harbour:{en:"Harbour",ru:"Порт",uz:"Port"},
  monteCarlo:{en:"Monte-Carlo Casino",ru:"Казино Монте-Карло",uz:"Monte-Karlo kazinosi"},
  palace:{en:"Prince's Palace",ru:"Княжеский дворец",uz:"Knyaz saroyi"},
  portHercule:{en:"Port Hercule",ru:"Порт Эркюль",uz:"Port Herkul"},
  yachts:{en:"Luxury yachts",ru:"Роскошные яхты",uz:"Hashamatli yaxtalar"},
  japaneseGarden:{en:"Japanese Garden",ru:"Японский сад",uz:"Yapon bog'i"},
  f1:{en:"F1 circuit",ru:"Трасса Формулы-1",uz:"Formula-1 trassasi"},
  vosges:{en:"Place des Vosges",ru:"Площадь Вогезов",uz:"Vosges maydoni"},
  bastille:{en:"Bastille",ru:"Бастилия",uz:"Bastiliya"},
  marais:{en:"Le Marais",ru:"Ле-Маре",uz:"Le-Mare"},
  monoprix:{en:"Monoprix souvenirs",ru:"Сувениры Monoprix",uz:"Monoprix sovg'alari"},
  seineFarewell:{en:"Farewell by the Seine",ru:"Прощание у Сены",uz:"Sena bo'yida xayrlashuv"},
  transfer:{en:"Airport transfer",ru:"Трансфер",uz:"Transfer"},
  firstStroll:{en:"First stroll",ru:"Первая прогулка",uz:"Birinchi sayr"},
  earlyNight:{en:"Early night",ru:"Ранний отдых",uz:"Erta dam"}
};
/* common localized value phrases */
const V = {
  in2:{en:"after 2 PM",ru:"после 14:00",uz:"14:00 dan keyin"},
  in3:{en:"after 3 PM",ru:"после 15:00",uz:"15:00 dan keyin"},
  in4:{en:"after 4 PM",ru:"после 16:00",uz:"16:00 dan keyin"},
  out12:{en:"before 12 PM",ru:"до 12:00",uz:"12:00 gacha"},
  out11:{en:"before 11 AM",ru:"до 11:00",uz:"11:00 gacha"},
  relaxed:{en:"Relaxed",ru:"Спокойный",uz:"Xotirjam"},
  allDay:{en:"All day",ru:"Весь день",uz:"Kun bo'yi"},
  earlyStart:{en:"Early start",ru:"Ранний старт",uz:"Erta boshlash"},
  louvreEiffel:{en:"Louvre + Eiffel Tower",ru:"Лувр + Эйфелева башня",uz:"Luvr + Eyfel minorasi"},
  disneyPark:{en:"Disneyland Paris",ru:"Диснейленд Париж",uz:"Disneyland Parij"},
  monacoRail:{en:"Nice ↔ Monaco · ~25 min",ru:"Ницца ↔ Монако · ~25 мин",uz:"Nitstsa ↔ Monako · ~25 daq"},
  shoulders:{en:"Covered shoulders",ru:"Прикрытые плечи",uz:"Yelkalar yopiq"},
  refill:{en:"Refill at fountains",ru:"Из фонтанчиков",uz:"Favvoralardan"}
};

/* ---------- UI strings ---------- */
const I18N = {
  en:{
    a11y:{lang:"Change language",theme:"Toggle light and dark mode",menu:"Open menu"},
    loader:{kicker:"Now boarding"},
    nav:{home:"Home",timeline:"Timeline",map:"Map",cities:"Cities",hotels:"Hotels",transport:"Transportation",budget:"Budget",gallery:"Gallery"},
    hero:{days:"15 DAYS",travellers:"2 TRAVELLERS",title:"Europe Summer Trip",
      subtitle:"— a slow tour by air & rail",tagCountries:["France","Italy","Monaco"],
      departs:"Departs",returns:"Returns",date1:"17 Jul",date2:"01 Aug",
      cta:"Start Journey",scroll:"SCROLL TO EXPLORE"},
    flags:[{n:"France",s:"Paris · Nice"},{n:"Italy",s:"Venice · Florence · Rome"},{n:"Monaco",s:"Day trip"}],
    heads:{
      stats:{eyebrow:"The journey in numbers",title:"Two weeks, <em>one continent</em>."},
      map:{eyebrow:"The route",title:"Tashkent to the <em>Riviera</em>, and home.",p:"One thread of nine stops — flown where the distance is long, ridden by rail where the countryside is worth watching."},
      timeline:{eyebrow:"Day by day",title:"The itinerary, <em>at a glance</em>."},
      cities:{eyebrow:"Every day in full",title:"Fifteen days, <em>told properly</em>.",p:"Flights, trains, hotels, weather and the plan for each morning — nothing left vague."},
      hotels:{eyebrow:"Where you rest",title:"Four hotels, <em>four cities</em>."},
      transport:{eyebrow:"Getting around",title:"Four flights, <em>three trains</em>."},
      weather:{eyebrow:"Pack accordingly",title:"A warm European <em>summer</em>."},
      budget:{eyebrow:"The numbers",title:"Where the <em>budget</em> goes.",p:"Every figure taken from the trip plan and reconciled to the total."},
      gallery:{eyebrow:"Postcards ahead",title:"A little of what's <em>waiting</em>."}
    },
    stats:{days:"Days",countries:"Countries",cities:"Cities",flights:"Flights",trains:"Trains",hotels:"Hotels"},
    map:{flight:"Flight",rail:"Rail",play:"Fly the route",replay:"Replay"},
    transport:{flights:"Flights",trains:"Trains",dep:"Dep",arr:"Arr"},
    weather:{avg:"Average"},
    hotels:{nights:"nights",breakfast:"Breakfast included",tax:"City tax",in:"Check-in",out:"Check-out"},
    budget:{total:"Total",note:"Estimated total · €5,002 (≈ $5,753). Excludes on-the-ground meals & small extras.",
      flights:"Flights",hotels:"Hotels",trains:"Trains",activities:"Activities"},
    footer:{thanks:"Thank you, <em>Europe</em>.",completed:"Travel completed · 17–31 July 2026",
      made:"Made with <b>❤</b> for Mum & Dad",bon:"Bon voyage"}
  },
  ru:{
    a11y:{lang:"Сменить язык",theme:"Светлая/тёмная тема",menu:"Открыть меню"},
    loader:{kicker:"Идёт посадка"},
    nav:{home:"Главная",timeline:"Хронология",map:"Карта",cities:"Города",hotels:"Отели",transport:"Транспорт",budget:"Бюджет",gallery:"Галерея"},
    hero:{days:"15 ДНЕЙ",travellers:"2 ПУТЕШЕСТВЕННИКА",title:"Летнее путешествие по Европе",
      subtitle:"— неспешно, самолётом и поездом",tagCountries:["Франция","Италия","Монако"],
      departs:"Отправление",returns:"Возвращение",date1:"17 июл",date2:"01 авг",
      cta:"Начать путешествие",scroll:"ЛИСТАЙТЕ ВНИЗ"},
    flags:[{n:"Франция",s:"Париж · Ницца"},{n:"Италия",s:"Венеция · Флоренция · Рим"},{n:"Монако",s:"На день"}],
    heads:{
      stats:{eyebrow:"Путешествие в цифрах",title:"Две недели, <em>один континент</em>."},
      map:{eyebrow:"Маршрут",title:"Из Ташкента на <em>Ривьеру</em> — и домой.",p:"Одна нить из девяти остановок — самолётом, где путь долог, и поездом, где стоит смотреть в окно."},
      timeline:{eyebrow:"День за днём",title:"Маршрут <em>вкратце</em>."},
      cities:{eyebrow:"Каждый день подробно",title:"Пятнадцать дней <em>во всех деталях</em>.",p:"Рейсы, поезда, отели, погода и план на каждое утро — без неопределённостей."},
      hotels:{eyebrow:"Где отдохнуть",title:"Четыре отеля, <em>четыре города</em>."},
      transport:{eyebrow:"Как перемещаемся",title:"Четыре рейса, <em>три поезда</em>."},
      weather:{eyebrow:"Что взять с собой",title:"Тёплое европейское <em>лето</em>."},
      budget:{eyebrow:"Цифры",title:"Куда идёт <em>бюджет</em>.",p:"Каждая сумма взята из плана поездки и сведена к итогу."},
      gallery:{eyebrow:"Открытки впереди",title:"Немного о том, что <em>ждёт</em>."}
    },
    stats:{days:"Дней",countries:"Стран",cities:"Городов",flights:"Рейсов",trains:"Поездов",hotels:"Отелей"},
    map:{flight:"Перелёт",rail:"Поезд",play:"Показать маршрут",replay:"Заново"},
    transport:{flights:"Рейсы",trains:"Поезда",dep:"Вылет",arr:"Прилёт"},
    weather:{avg:"В среднем"},
    hotels:{nights:"ночей",breakfast:"Завтрак включён",tax:"Городской налог",in:"Заселение",out:"Выезд"},
    budget:{total:"Итого",note:"Ориентировочно · €5 002 (≈ $5 753). Без учёта питания и мелких расходов на месте.",
      flights:"Перелёты",hotels:"Отели",trains:"Поезда",activities:"Развлечения"},
    footer:{thanks:"Спасибо, <em>Европа</em>.",completed:"Поездка · 17–31 июля 2026",
      made:"Сделано с <b>❤</b> для мамы и папы",bon:"Счастливого пути"}
  },
  uz:{
    a11y:{lang:"Tilni almashtirish",theme:"Yorug'/qorong'i rejim",menu:"Menyuni ochish"},
    loader:{kicker:"Chiqishga tayyor"},
    nav:{home:"Bosh sahifa",timeline:"Reja",map:"Xarita",cities:"Shaharlar",hotels:"Mehmonxonalar",transport:"Transport",budget:"Byudjet",gallery:"Galereya"},
    hero:{days:"15 KUN",travellers:"2 SAYOHATCHI",title:"Yevropa bo'ylab yozgi sayohat",
      subtitle:"— shoshilmay, samolyot va poyezdda",tagCountries:["Fransiya","Italiya","Monako"],
      departs:"Jo'nash",returns:"Qaytish",date1:"17-iyul",date2:"01-avg",
      cta:"Sayohatni boshlash",scroll:"PASTGA SURING"},
    flags:[{n:"Fransiya",s:"Parij · Nitstsa"},{n:"Italiya",s:"Venesiya · Florensiya · Rim"},{n:"Monako",s:"Bir kunlik"}],
    heads:{
      stats:{eyebrow:"Sayohat raqamlarda",title:"Ikki hafta, <em>bitta qit'a</em>."},
      map:{eyebrow:"Marshrut",title:"Toshkentdan <em>Rivyeraga</em> — va uyga.",p:"To'qqiz manzildan iborat yagona yo'l — masofa uzoq joyda samolyotda, manzara chiroyli joyda poyezdda."},
      timeline:{eyebrow:"Kun sayin",title:"Reja <em>qisqacha</em>."},
      cities:{eyebrow:"Har bir kun to'liq",title:"O'n besh kun, <em>batafsil</em>.",p:"Reyslar, poyezdlar, mehmonxonalar, ob-havo va har tong uchun reja — hammasi aniq."},
      hotels:{eyebrow:"Qayerda dam olasiz",title:"To'rt mehmonxona, <em>to'rt shahar</em>."},
      transport:{eyebrow:"Qanday harakatlanamiz",title:"To'rt reys, <em>uch poyezd</em>."},
      weather:{eyebrow:"Nima olish kerak",title:"Iliq Yevropa <em>yozi</em>."},
      budget:{eyebrow:"Raqamlar",title:"<em>Byudjet</em> qayerga ketadi.",p:"Har bir summa sayohat rejasidan olingan va umumiy songa moslashtirilgan."},
      gallery:{eyebrow:"Oldinda otkritkalar",title:"Sizni <em>kutayotgan</em> joylardan."}
    },
    stats:{days:"Kun",countries:"Davlat",cities:"Shahar",flights:"Reys",trains:"Poyezd",hotels:"Mehmonxona"},
    map:{flight:"Parvoz",rail:"Poyezd",play:"Marshrutni ko'rsatish",replay:"Qayta"},
    transport:{flights:"Reyslar",trains:"Poyezdlar",dep:"Uchish",arr:"Qo'nish"},
    weather:{avg:"O'rtacha"},
    hotels:{nights:"kecha",breakfast:"Nonushta bilan",tax:"Shahar solig'i",in:"Kirish",out:"Chiqish"},
    budget:{total:"Jami",note:"Taxminiy · €5 002 (≈ $5 753). Ovqat va mayda xarajatlar hisobga olinmagan.",
      flights:"Parvozlar",hotels:"Mehmonxonalar",trains:"Poyezdlar",activities:"Tadbirlar"},
    footer:{thanks:"Rahmat, <em>Yevropa</em>.",completed:"Sayohat · 17–31 iyul 2026",
      made:"Ona va Dada uchun <b>❤</b> bilan",bon:"Oq yo'l"}
  }
};

/* =========================================================================
   TRIP DATA
   ========================================================================= */
const DAYS = [
  { n:17, dow:"fri", img:"flight", tag:"flightDay", flip:false,
    chapter:{name:CITY.Paris, sub:COUNTRY.France, range:"17 – 22"},
    title:{en:"Tashkent → Paris",ru:"Ташкент → Париж",uz:"Toshkent → Parij"},
    lede:{en:"Wheels up from Tashkent at 13:55, landing in Paris at 18:20. Settle into Mercure Paris and let the city greet you.",
      ru:"Вылет из Ташкента в 13:55, посадка в Париже в 18:20. Заселяемся в Mercure Paris и знакомимся с городом.",
      uz:"13:55 da Toshkentdan uchib, 18:20 da Parijga qo'namiz. Mercure Paris'ga joylashib, shahar bilan tanishamiz."},
    facts:[["plane","flight","Uzbekistan Airways"],["clock","route","Tashkent 13:55 → Paris 18:20"],["hotel","hotel","Mercure Paris"],["clockin","checkin",V.in2],["sun","weather","15–25°C"]],
    acts:["transfer","firstStroll","earlyNight"], costs:[["flight","€1,604"],["hotel","€700"]] },

  { n:18, dow:"sat", img:"eiffel", tag:"sightseeing", flip:true,
    title:{en:"Paris",ru:"Париж",uz:"Parij"},
    lede:{en:"A full day in Paris with Murod as your guide — the greatest hits, walked slowly.",
      ru:"Целый день в Париже с гидом Мурадом — главные места, без спешки.",
      uz:"Parijda Murod hamrohligida to'liq kun — asosiy joylar, shoshilmasdan."},
    facts:[["pin","city",CITY.Paris],["guide","guide","Murod"],["sun","weather","15–25°C"],["clock","pace",V.relaxed]],
    acts:["eiffel","arc","seine","louvreExt","montmartre","parisStreets"] },

  { n:19, dow:"sun", img:"paris", tag:"sightseeing", flip:false,
    title:{en:"Paris — final day",ru:"Париж — финал",uz:"Parij — yakuniy kun"},
    lede:{en:"The last day with Murod — filling in whatever the map still has open.",
      ru:"Последний день с Мурадом — досматриваем всё, что осталось на карте.",
      uz:"Murod bilan oxirgi kun — xaritada qolgan joylarni ko'ramiz."},
    facts:[["pin","city",CITY.Paris],["guide","guide","Murod"],["sun","weather","15–25°C"]],
    acts:["louvreExt","montmartre","cafe","seine"] },

  { n:20, dow:"mon", img:"louvre", tag:"sightseeing", flip:true,
    title:{en:"Louvre & Eiffel Tower",ru:"Лувр и Эйфелева башня",uz:"Luvr va Eyfel minorasi"},
    lede:{en:"A booked morning: the Louvre and the Eiffel Tower, first slot at 09:30.",
      ru:"Забронированное утро: Лувр и Эйфелева башня, первый сеанс в 09:30.",
      uz:"Band qilingan tong: Luvr va Eyfel minorasi, birinchi seans 09:30 da."},
    facts:[["clock","start","09:30"],["ticket","tickets",V.louvreEiffel],["sun","weather","15–25°C"]],
    acts:["louvre","eiffel"], costs:[["activities","€64"]] },

  { n:21, dow:"tue", img:"disney", tag:"magic", flip:false, magic:true,
    title:{en:"Disneyland Paris",ru:"Диснейленд Париж",uz:"Disneyland Parij"},
    lede:{en:"A day of fireworks and fairy-tale castles at Disneyland Paris.",
      ru:"День фейерверков и сказочных замков в Диснейленде Париж.",
      uz:"Disneyland Parij'da otashin va ertak qasrlari kuni."},
    facts:[["park","park",V.disneyPark],["clock","pace",V.allDay],["sun","weather","15–25°C"]],
    acts:["castle","parades","fireworks"] },

  { n:22, dow:"wed", img:"venice", tag:"flightDay", flip:true,
    chapter:{name:CITY.Venice, sub:COUNTRY.Italy, range:"22 – 25"},
    title:{en:"Paris → Venice",ru:"Париж → Венеция",uz:"Parij → Venesiya"},
    lede:{en:"Morning in Paris, then an Air France flight to Venice — 20:30 to 22:10 — and across the water to Carnival Palace.",
      ru:"Утро в Париже, вечером рейс Air France в Венецию — 20:30–22:10 — и по воде в Carnival Palace.",
      uz:"Tongda Parij, kechqurun Air France reysi bilan Venesiyaga — 20:30–22:10 — va suv orqali Carnival Palace'ga."},
    facts:[["plane","flight","Air France"],["clock","route","Paris 20:30 → Venice 22:10"],["hotel","hotel","Carnival Palace Venice"],["clockin","checkin",V.in3],["sun","weather","20–30°C"]],
    acts:["transfer"], costs:[["flight","€194"],["hotel","€666"]] },

  { n:23, dow:"thu", img:"gondola", tag:"sightseeing", flip:false,
    title:{en:"Venice",ru:"Венеция",uz:"Venesiya"},
    lede:{en:"Venice unhurried — canals, bridges and the great square.",
      ru:"Венеция без спешки — каналы, мосты и главная площадь.",
      uz:"Shoshilmagan Venesiya — kanallar, ko'priklar va bosh maydon."},
    facts:[["pin","city",CITY.Venice],["sun","weather","20–30°C"],["clock","pace",V.relaxed]],
    acts:["grandCanal","gondolas","rialto","sanMarco","basilica","sunset"] },

  { n:24, dow:"fri", img:"rialto", tag:"sightseeing", flip:true,
    title:{en:"Venice",ru:"Венеция",uz:"Venesiya"},
    lede:{en:"A second day to wander the quieter corners away from the crowds.",
      ru:"Второй день — прогулки по тихим уголкам вдали от толп.",
      uz:"Ikkinchi kun — olomondan uzoqdagi sokin burchaklarda sayr."},
    facts:[["pin","city",CITY.Venice],["sun","weather","20–30°C"]],
    acts:["hiddenCanals","cicchetti","photography"] },

  { n:25, dow:"sat", img:"train", tag:"trainDay", flip:false,
    chapter:{name:CITY.Rome, sub:COUNTRY.Italy, range:"25 – 28"},
    title:{en:"Venice → Florence → Rome",ru:"Венеция → Флоренция → Рим",uz:"Venesiya → Florensiya → Rim"},
    lede:{en:"Two trains in one day: Venice to Florence by morning, Florence to Rome by night. Check in at Ruby Giulia around 21:40.",
      ru:"Два поезда за день: утром Венеция–Флоренция, вечером Флоренция–Рим. Заселение в Ruby Giulia около 21:40.",
      uz:"Bir kunda ikki poyezd: ertalab Venesiya–Florensiya, kechqurun Florensiya–Rim. Ruby Giulia'ga taxminan 21:40 da kirish."},
    facts:[["train","train1","Venice 09:20 → Florence 11:40"],["train","train2","Florence 19:30 → Rome 21:15"],["hotel","hotel","Ruby Giulia Hotel Rome"],["clockin","checkin",V.in3]],
    acts:["florenceStop","duomo","termini"], costs:[["train","€88 + €48"],["hotel","€540"]] },

  { n:26, dow:"sun", img:"colosseum", tag:"sightseeing", flip:true,
    title:{en:"Rome",ru:"Рим",uz:"Rim"},
    lede:{en:"Ancient Rome on foot: the Colosseum at opening, the Forum, and the fountains lit at dusk.",
      ru:"Древний Рим пешком: Колизей к открытию, Форум и фонтаны в вечерней подсветке.",
      uz:"Piyoda qadimiy Rim: ochilishda Kolizey, Forum va kechki yoritilgan favvoralar."},
    facts:[["pin","city",CITY.Rome],["clock","pace",V.earlyStart],["sun","weather","22–32°C"]],
    acts:["colosseum","forum","palatine","piazzaVenezia","trevi","spanishSteps"] },

  { n:27, dow:"mon", img:"vatican", tag:"sightseeing", flip:false,
    title:{en:"Rome — Vatican",ru:"Рим — Ватикан",uz:"Rim — Vatikan"},
    lede:{en:"The Vatican before the crowds — St. Peter's at 07:00 — then the museums, the Pantheon and Trastevere by evening.",
      ru:"Ватикан до толп — собор Святого Петра к 07:00 — затем музеи, Пантеон и Трастевере вечером.",
      uz:"Olomondan oldin Vatikan — 07:00 da Avliyo Pyotr — so'ng muzeylar, Panteon va kechqurun Trastevere."},
    facts:[["pin","city",CITY.Rome],["shirt","dressCode",V.shoulders],["water","water",V.refill],["sun","weather","22–32°C"]],
    acts:["vaticanMuseums","stPeters","sistine","castelSant","pantheon","navona","trastevere"] },

  { n:28, dow:"tue", img:"riviera", tag:"flightDay", flip:true,
    chapter:{name:CITY.Nice, sub:COUNTRY.France, range:"28 – 31"},
    title:{en:"Rome → Nice",ru:"Рим → Ницца",uz:"Rim → Nitstsa"},
    lede:{en:"Check out at 09:40, Leonardo Express to Fiumicino, then ITA Airways to Nice — 13:15 to 14:30. Bus 12+ drops you a minute from Albert 1er.",
      ru:"Выезд в 09:40, Leonardo Express до Фьюмичино, затем ITA Airways в Ниццу — 13:15–14:30. Автобус 12+ — в минуте от Albert 1er.",
      uz:"09:40 da chiqish, Leonardo Express bilan Fiumicino'ga, so'ng ITA Airways bilan Nitstsaga — 13:15–14:30. 12+ avtobusi Albert 1er'dan bir daqiqa narida to'xtatadi."},
    facts:[["plane","flight","ITA Airways"],["clock","route","Rome 13:15 → Nice 14:30"],["hotel","hotel","Albert 1er"],["clockin","checkin",V.in4],["sun","weather","19–29°C"]],
    acts:["jardin","massena","promenade","fenocchio"], costs:[["flight","€165"],["hotel","€810"]] },

  { n:29, dow:"wed", img:"nice", tag:"sightseeing", flip:false,
    title:{en:"Nice",ru:"Ницца",uz:"Nitstsa"},
    lede:{en:"Old Town, Castle Hill for the view, and an afternoon on the beach.",
      ru:"Старый город, Замковый холм ради вида и день на пляже.",
      uz:"Eski shahar, manzara uchun Qasr tepaligi va tushdan keyin plyaj."},
    facts:[["pin","city",CITY.Nice],["sun","weather","19–29°C"],["clock","pace",V.relaxed]],
    acts:["castleHill","oldTownNice","beach","harbour","promenade"] },

  { n:30, dow:"thu", img:"monaco", tag:"dayTrip", flip:true, luxury:true,
    title:{en:"Monaco — day trip",ru:"Монако — на день",uz:"Monakoga bir kunlik sayohat"},
    lede:{en:"A day in the principality — Monte-Carlo, the palace and the yacht-filled port.",
      ru:"День в княжестве — Монте-Карло, дворец и порт с яхтами.",
      uz:"Knyazlikda bir kun — Monte-Karlo, saroy va yaxtalarga to'la port."},
    facts:[["flag","country",{en:"Monaco 🇲🇨",ru:"Монако 🇲🇨",uz:"Monako 🇲🇨"}],["rail","rail",V.monacoRail],["sun","weather","19–29°C"]],
    acts:["monteCarlo","palace","portHercule","yachts","japaneseGarden","f1"] },

  { n:31, dow:"fri", img:"train", tag:"home", flip:false,
    chapter:{name:{en:"Homeward",ru:"Домой",uz:"Uyga"}, sub:{en:"Nice → Paris → Tashkent",ru:"Ницца → Париж → Ташкент",uz:"Nitstsa → Parij → Toshkent"}, range:"31"},
    title:{en:"Nice → Paris → Tashkent",ru:"Ницца → Париж → Ташкент",uz:"Nitstsa → Parij → Toshkent"},
    lede:{en:"Early TGV from Nice at 06:00 into Paris at 12:40, a last Paris afternoon, then the 19:50 flight home — landing in Tashkent at 05:45.",
      ru:"Ранний TGV из Ниццы в 06:00, Париж в 12:40, последний день в Париже, затем рейс домой в 19:50 — посадка в Ташкенте в 05:45.",
      uz:"06:00 da Nitstsadan erta TGV, 12:40 da Parij, oxirgi Parij kuni, so'ng 19:50 da uyga reys — 05:45 da Toshkentga qo'nish."},
    facts:[["train","train","Nice 06:00 → Paris 12:40"],["plane","flight","Paris 19:50 → Tashkent 05:45"],["pin","lastStop","Gare de Lyon"],["sun","weather","19–29°C"]],
    acts:["vosges","bastille","marais","monoprix","seineFarewell"], costs:[["train","€123"]] }
];
const TAGS = {
  flightDay:{en:"Flight day",ru:"День перелёта",uz:"Parvoz kuni"},
  sightseeing:{en:"Sightseeing",ru:"Осмотр города",uz:"Sayr kuni"},
  trainDay:{en:"Rail day",ru:"День поездов",uz:"Poyezd kuni"},
  magic:{en:"Magic",ru:"Волшебство",uz:"Sehr"},
  dayTrip:{en:"Day trip",ru:"Поездка на день",uz:"Bir kunlik"},
  home:{en:"Journey home",ru:"Дорога домой",uz:"Uyga yo'l"}
};

const HOTELS = [
  { name:"Mercure Paris", city:CITY.Paris, img:"paris", stars:4, nights:5, price:"€700",
    ci:V.in2, co:V.out12, tax:"€85", breakfast:false, loc:{en:"Central Paris",ru:"Центр Парижа",uz:"Parij markazi"} },
  { name:"Carnival Palace", city:CITY.Venice, img:"venice", stars:4, nights:3, price:"€666",
    ci:V.in3, co:V.out12, tax:"€27", breakfast:true, loc:{en:"Cannaregio, Venice",ru:"Каннареджо, Венеция",uz:"Cannaregio, Venesiya"} },
  { name:"Ruby Giulia Hotel", city:CITY.Rome, img:"rome", stars:4, nights:3, price:"€540",
    ci:V.in3, co:V.out11, tax:"€36", breakfast:false, loc:{en:"Via Agostino Depretis 45",ru:"Виа Агостино Депретис 45",uz:"Via Agostino Depretis 45"} },
  { name:"Albert 1er", city:CITY.Nice, img:"nice", stars:4, nights:3, price:"€810",
    ci:V.in4, co:V.out12, tax:"€20", breakfast:false, loc:{en:"Avenue de Verdun, Nice",ru:"Авеню де Вердён, Ницца",uz:"Avenue de Verdun, Nitstsa"} }
];

const FLIGHTS = [
  { fc:"TAS", tc:"CDG", from:CITY.Tashkent, to:CITY.Paris, op:"Uzbekistan Airways", dep:"13:55", arr:"18:20", fare:"€1,604" },
  { fc:"CDG", tc:"VCE", from:CITY.Paris, to:CITY.Venice, op:"Air France", dep:"20:30", arr:"22:10", fare:"€194" },
  { fc:"FCO", tc:"NCE", from:CITY.Rome, to:CITY.Nice, op:"ITA Airways", dep:"13:15", arr:"14:30", fare:"€165" },
  { fc:"CDG", tc:"TAS", from:CITY.Paris, to:CITY.Tashkent, op:"Uzbekistan Airways", dep:"19:50", arr:"05:45", fare:"incl." }
];
const TRAINS = [
  { from:CITY.Venice, to:CITY.Florence, op:"Trenitalia", dep:"09:20", arr:"11:40", fare:"€88" },
  { from:CITY.Florence, to:CITY.Rome, op:"Trenitalia", dep:"19:30", arr:"21:15", fare:"€48" },
  { from:CITY.Nice, to:CITY.Paris, op:"TGV · Gare de Lyon", dep:"06:00", arr:"12:40", fare:"€123" }
];
const WEATHER = [
  { city:CITY.Paris, lo:15, hi:25 },{ city:CITY.Venice, lo:20, hi:30 },
  { city:CITY.Florence, lo:17, hi:27 },{ city:CITY.Rome, lo:22, hi:32 },{ city:CITY.Nice, lo:19, hi:29 }
];
const BUDGET = { total:5002, usd:"$5,753", cats:[
  { key:"flights", val:1963, color:"var(--brass)", ico:"plane" },
  { key:"hotels", val:2716, color:"var(--azure)", ico:"hotel" },
  { key:"trains", val:259, color:"var(--wine)", ico:"train" },
  { key:"activities", val:64, color:"var(--rose)", ico:"ticket" }
]};
const GALLERY = [
  { img:"eiffel", place:"eiffel", a:"3 / 4" },{ img:"louvre", place:"louvre", a:"1 / 1" },
  { img:"disney", place:"castle", a:"4 / 5" },{ img:"venice", place:"grandCanal", a:"3 / 4" },
  { img:"rialto", place:"rialto", a:"1 / 1" },{ img:"florence", place:"duomo", a:"4 / 5" },
  { img:"colosseum", place:"colosseum", a:"3 / 4" },{ img:"trevi", place:"trevi", a:"1 / 1" },
  { img:"vatican", place:"stPeters", a:"4 / 5" },{ img:"nice", place:"promenade", a:"3 / 4" },
  { img:"monaco", place:"monteCarlo", a:"1 / 1" },{ img:"riviera", place:"beach", a:"4 / 5" }
];

/* =========================================================================
   ICONS
   ========================================================================= */
function ICON(name){
  const s = (p)=>`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const P = {
    plane:'<path d="M17.8 19.2 16 11l3.5-3.5a2.12 2.12 0 0 0-3-3L13 8 4.8 6.2a1 1 0 0 0-.9.3l-.9.9a1 1 0 0 0 .2 1.6L8 11l-2 2H4l-1 1 3 2 2 3 1-1v-2l2-2 2.9 4.8a1 1 0 0 0 1.6.2l.9-.9a1 1 0 0 0 .3-.9Z"/>',
    train:'<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 17l-2 3M16 17l2 3"/>',
    hotel:'<path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 16h18M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>',
    clockin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    clockout:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    guide:'<circle cx="12" cy="8" r="4"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/>',
    ticket:'<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4Z"/><path d="M13 7v10"/>',
    park:'<path d="m12 3 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 20l.9-5L4.8 8.3l5-.7Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    rail:'<path d="M7 3v18M17 3v18M4 8h16M4 16h16"/>',
    water:'<path d="M12 3s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10Z"/>',
    shirt:'<path d="M4 6 8 4a4 4 0 0 0 8 0l4 2-2 4-2-1v9H8v-9L6 10Z"/>',
    flag:'<path d="M4 21V4M4 4h13l-2 4 2 4H4"/>',
    calendar:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    bed:'<path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 16h18M7 10V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>'
  };
  return s(P[name] || '<circle cx="12" cy="12" r="3"/>');
}
const BIG = (name,cls)=>`<span class="${cls||"ico"}">${ICON(name).replace('width="17" height="17"','width="26" height="26"')}</span>`;

/* =========================================================================
   i18n CORE
   ========================================================================= */
const LANGS = ["en","ru","uz"];
const FLAG = { en:"🇬🇧", ru:"🇷🇺", uz:"🇺🇿" };
let lang = "en";

function detectLang(){
  const saved = store.get("euro_lang");
  if (saved && LANGS.includes(saved)) return saved;
  const nav = (navigator.languages || [navigator.language || "en"]);
  for (const l of nav){ const c = (l||"").slice(0,2).toLowerCase(); if (LANGS.includes(c)) return c; }
  return "en";
}
function t(path){
  const walk = (o)=> path.split(".").reduce((a,k)=> (a==null?undefined:a[k]), o);
  const v = walk(I18N[lang]); if (v!=null) return v;
  const f = walk(I18N.en); return f!=null ? f : path;
}
function L(v){ if (v==null) return ""; if (typeof v==="string") return v; return v[lang] ?? v.en ?? ""; }
const fmtDate = (n)=> lang==="uz" ? `${n}-${L(MON)}` : `${n} ${L(MON)}`;

/* =========================================================================
   RENDER
   ========================================================================= */
function renderHero(){
  const c = t("hero.tagCountries");
  document.getElementById("heroSubtitle").innerHTML =
    c.map(x=>`<b>${x}</b>`).join(" · ") + " " + t("hero.subtitle");
  document.getElementById("heroFlags").innerHTML = t("flags").map((f,i)=>{
    const em = ["🇫🇷","🇮🇹","🇲🇨"][i];
    return `<span class="flag-chip"><span class="fl">${em}</span><span class="fl-name"><b>${f.n}</b><small>${f.s}</small></span></span>`;
  }).join("");
}
function renderStats(){
  const items = [
    ["calendar", 15, "days"], ["globe", 3, "countries"], ["pin", 6, "cities", "+"],
    ["plane", 4, "flights"], ["train", 3, "trains"], ["bed", 4, "hotels"]
  ];
  document.getElementById("statsGrid").innerHTML = items.map(([ic,n,key,suf])=>`
    <div class="stat reveal">
      <div class="ico">${ICON(ic).replace('width="17" height="17"','width="22" height="22"')}</div>
      <div class="num" data-count="${n}" data-suffix="${suf||""}">0${suf||""}</div>
      <div class="cap">${t("stats."+key)}</div>
    </div>`).join("");
}
function renderTimeline(){
  let html = '<div class="rail-fill" id="railFill"></div>';
  DAYS.forEach(d=>{
    if (d.chapter){
      html += `<div class="tl-chapter"><span class="flap-city flap-anim" data-flap="${L(d.chapter.name).toUpperCase()}"></span>
        <span class="country">${L(d.chapter.sub)}</span></div>`;
    }
    const meta = d.facts.slice(0,3).map(f=>`<span><span class="ic">${ICON(f[0])}</span>${L(f[2])}</span>`).join("");
    html += `<div class="tl-item reveal">
      <span class="node"></span>
      <div class="card">
        <div class="tl-top">
          <span class="date">${fmtDate(d.n)}</span>
          <span class="dow">${L(DOW[d.dow])}</span>
          <span class="tag">${L(TAGS[d.tag])}</span>
        </div>
        <div class="tl-title">${L(d.title)}</div>
        <div class="tl-meta">${meta}</div>
      </div></div>`;
  });
  document.getElementById("timelineList").innerHTML = html;
}
function renderFacts(facts){
  return `<div class="facts">` + facts.map(f=>`
    <div class="fact"><span class="fi">${ICON(f[0])}</span>
      <span class="ft"><small>${L(LABELS[f[1]])}</small><b>${L(f[2])}</b></span></div>`).join("") + `</div>`;
}
function renderDaily(){
  let html = "";
  DAYS.forEach(d=>{
    if (d.chapter){
      html += `<div class="chapter-band reveal">
        <span class="flap-city flap-anim" data-flap="${L(d.chapter.name).toUpperCase()}"></span>
        <span class="meta"><span class="c">${L(d.chapter.sub)}</span><span class="d">${d.chapter.range} ${L(MON)}</span></span>
        <span class="rule"></span></div>`;
    }
    const sparks = d.magic ? Array.from({length:6},(_,i)=>`<span class="spark" style="left:${12+i*14}%;bottom:${8+(i%3)*10}%;animation-delay:${i*0.18}s"></span>`).join("") : "";
    const acts = d.acts && d.acts.length ? `<ul class="act-list">${d.acts.map(a=>`<li>${L(PLACES[a])}</li>`).join("")}</ul>` : "";
    const costs = d.costs ? `<div class="day-cost">${d.costs.map(c=>`<span class="pill">${L(LABELS[c[0]])} · ${c[1]}</span>`).join("")}</div>` : "";
    html += `<div class="day-grid"><article class="day reveal ${d.flip?"flip":""} ${d.magic?"magic":""}">
      <div class="day-photo">${fillMedia(d.img, L(d.title))}<span class="stamp">${L(TAGS[d.tag])}</span>${sparks}</div>
      <div class="day-body">
        <div class="dchip"><span class="dt">${fmtDate(d.n)}</span><span class="dw">${L(DOW[d.dow])}</span></div>
        <h3>${L(d.title)}</h3>
        <p class="lede">${L(d.lede)}</p>
        ${renderFacts(d.facts)}
        ${acts}${costs}
      </div></article></div>`;
  });
  document.getElementById("dailyItinerary").innerHTML = html;
}
function renderHotels(){
  document.getElementById("hotelGrid").innerHTML = HOTELS.map(h=>`
    <article class="hotel reveal">
      <div class="h-photo">${fillMedia(h.img, h.name)}</div>
      <div class="h-body">
        <div class="h-city">${L(h.city)}</div>
        <div class="h-name">${h.name}</div>
        <div class="stars">${"★".repeat(h.stars)}${"☆".repeat(5-h.stars)}</div>
        <div class="h-rows">
          <div><span>${t("hotels.in")}</span><b>${L(h.ci)}</b></div>
          <div><span>${t("hotels.out")}</span><b>${L(h.co)}</b></div>
          <div><span>${h.nights} ${t("hotels.nights")}</span><b>${h.price}</b></div>
          <div><span>${t("hotels.tax")}</span><b>${h.tax}</b></div>
          ${h.breakfast?`<div><span>${t("hotels.breakfast")}</span><b>✓</b></div>`:""}
        </div>
        <div class="h-loc">${ICON("pin")} ${L(h.loc)}</div>
      </div>
    </article>`).join("");
}
function ticket(o, mode){
  const mover = mode==="plane"
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 2 2 9l7 3 3 7z"/></svg>`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="12" height="11" rx="2"/><path d="M6 19h12"/></svg>`;
  return `<div class="ticket">
    <span class="fare">${o.fare}</span>
    <div class="end"><div class="code">${o.fc||L(o.from).slice(0,3).toUpperCase()}</div><div class="city">${L(o.from)} · ${o.dep}</div></div>
    <div class="mid"><div class="path"><span class="mover">${mover}</span></div><div class="op">${o.op}</div></div>
    <div class="end r"><div class="code">${o.tc||L(o.to).slice(0,3).toUpperCase()}</div><div class="city">${L(o.to)} · ${o.arr}</div></div>
  </div>`;
}
function renderTransport(){
  document.getElementById("flightList").innerHTML = FLIGHTS.map(f=>ticket(f,"plane")).join("");
  document.getElementById("trainList").innerHTML = TRAINS.map(tr=>ticket(tr,"train")).join("");
}
function renderWeather(){
  document.getElementById("weatherGrid").innerHTML = WEATHER.map(w=>`
    <div class="wx reveal">
      <div class="sun"></div>
      <div class="city">${L(w.city)}</div>
      <div class="rng">${w.lo}<small>°</small>–${w.hi}<small>°C</small></div>
      <div class="lbl">${t("weather.avg")}</div>
    </div>`).join("");
}
function renderBudget(){
  const R = 54, C = 2*Math.PI*R;
  let acc = 0;
  const segs = BUDGET.cats.map(c=>{
    const pct = c.val / BUDGET.total;
    const seg = { color:c.color, len:pct*C, off:acc*C, pct:Math.round(pct*100) };
    acc += pct; return seg;
  });
  const circles = segs.map(s=>`<circle class="seg" cx="80" cy="80" r="${R}" stroke="${s.color}"
     stroke-dasharray="0 ${C}" data-len="${s.len.toFixed(2)}" data-gap="${(C-s.len).toFixed(2)}"
     style="stroke-dashoffset:${(-s.off).toFixed(2)};transition:stroke-dasharray 1.3s var(--ease)"/>`).join("");
  document.getElementById("donutWrap").innerHTML = `
    <div class="donut">
      <svg viewBox="0 0 160 160">${circles}</svg>
      <div class="center"><div class="tot"><small>${t("budget.total")}</small><span data-count="5002" data-prefix="€">€0</span></div>
        <div class="usd">≈ ${BUDGET.usd}</div></div>
    </div>
    <div class="legend-list">${BUDGET.cats.map(c=>`
      <div class="li"><span class="sw" style="background:${c.color}"></span>
        <span class="nm">${t("budget."+c.key)}</span><span class="vl">€${c.val.toLocaleString()}</span></div>`).join("")}
    </div>`;
  document.getElementById("budgetBars").innerHTML = BUDGET.cats.map(c=>{
    const pct = Math.round(c.val/BUDGET.total*100);
    return `<div class="bar reveal">
      <div class="bar-top"><span class="nm"><span class="ic">${ICON(c.ico)}</span>${t("budget."+c.key)}</span>
        <span class="amt">€${c.val.toLocaleString()} · ${pct}%</span></div>
      <div class="track"><span class="fill" data-w="${pct}"></span></div></div>`;
  }).join("");
}
function renderGallery(){
  document.getElementById("galleryGrid").innerHTML = GALLERY.map(g=>`
    <figure style="aspect-ratio:${g.a}">
      ${fillMedia(g.img, L(PLACES[g.place]))}
      <figcaption>${L(PLACES[g.place])}</figcaption>
    </figure>`).join("");
}

/* ---------- static i18n text ---------- */
function applyI18n(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=> el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=> el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-attr]").forEach(el=>{
    el.dataset.i18nAttr.split(";").forEach(pair=>{
      const [attr,key] = pair.split(":"); if(attr&&key) el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
  document.getElementById("langFlag").textContent = FLAG[lang];
  document.getElementById("langCode").textContent = lang.toUpperCase();
  document.querySelectorAll("#langMenu button").forEach(b=> b.classList.toggle("active", b.dataset.lang===lang));
  const mb = document.getElementById("mapPlay"); if (mb) mb.querySelector("span").textContent = t("map.play");
}

/* =========================================================================
   SPLIT-FLAP
   ========================================================================= */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 :→".split("");
function buildFlaps(el, text){
  el.innerHTML = "";
  [...String(text)].forEach(ch=>{
    const c = document.createElement("span");
    c.className = "flap" + (ch===" " ? " sp" : "");
    c.dataset.t = ch;
    c.textContent = ch===" " ? "\u00A0" : "";
    el.appendChild(c);
  });
}
function settleFlaps(el){ el.querySelectorAll(".flap").forEach(c=> c.textContent = c.dataset.t===" " ? "\u00A0" : c.dataset.t); }
function runFlaps(el){
  if (reduceMotion){ settleFlaps(el); return; }
  el.querySelectorAll(".flap").forEach((c,i)=>{
    const target = c.dataset.t;
    if (target===" "){ c.textContent="\u00A0"; return; }
    let n=0; const spins = 9 + i;
    const iv = setInterval(()=>{
      c.textContent = GLYPHS[(Math.random()*GLYPHS.length)|0];
      c.classList.add("flipping"); setTimeout(()=>c.classList.remove("flipping"),45);
      if (++n >= spins){ clearInterval(iv); c.textContent = target; }
    }, 42);
  });
}

/* =========================================================================
   INTERACTIVE MAP
   ========================================================================= */
const NODES = [
  { key:CITY.Tashkent, x:930, y:150, idx:"01·09" },
  { key:CITY.Paris,    x:250, y:120, idx:"02·08" },
  { key:CITY.Venice,   x:470, y:220, idx:"03" },
  { key:CITY.Florence, x:500, y:285, idx:"04" },
  { key:CITY.Rome,     x:520, y:345, idx:"05" },
  { key:CITY.Nice,     x:360, y:300, idx:"06" },
  { key:CITY.Monaco,   x:410, y:340, idx:"07" }
];
const SEG = [
  { x1:930,y1:150, cx:600,cy:-30, x2:250,y2:120, m:"plane", light:1 },
  { x1:250,y1:120, cx:360,cy:150, x2:470,y2:220, m:"plane", light:2 },
  { x1:470,y1:220, cx:508,cy:250, x2:500,y2:285, m:"train", light:3 },
  { x1:500,y1:285, cx:526,cy:315, x2:520,y2:345, m:"train", light:4 },
  { x1:520,y1:345, cx:430,cy:362, x2:360,y2:300, m:"plane", light:5 },
  { x1:360,y1:300, cx:388,cy:335, x2:410,y2:340, m:"train", light:6 },
  { x1:410,y1:340, cx:205,cy:250, x2:250,y2:120, m:"plane", light:1 },
  { x1:250,y1:120, cx:600,cy:-10, x2:930,y2:150, m:"plane", light:0 }
];
let mapState = { combined:null, total:0, bounds:[], played:false, running:false };

function buildMap(){
  const nodesSvg = NODES.map((n,i)=>`
    <g class="city-node" data-i="${i}">
      <circle class="halo" cx="${n.x}" cy="${n.y}" r="4"/>
      <circle cx="${n.x}" cy="${n.y}" r="5"/>
      <text class="idx" x="${n.x}" y="${n.y-14}" text-anchor="middle">${n.idx}</text>
      <text x="${n.x}" y="${n.y+22}" text-anchor="middle">${L(n.key).toUpperCase()}</text>
    </g>`).join("");
  const dStr = "M "+SEG[0].x1+" "+SEG[0].y1+" " + SEG.map(s=>`Q ${s.cx} ${s.cy} ${s.x2} ${s.y2}`).join(" ");
  document.getElementById("mapWrap").innerHTML = `
    <svg viewBox="0 0 1000 460" role="img" aria-label="Route map">
      <defs>
        <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--brass)"/><stop offset="1" stop-color="var(--azure)"/>
        </linearGradient>
      </defs>
      <path class="route-bg" d="${dStr}"/>
      <path class="route-fg" id="routeFg" d="${dStr}"/>
      ${nodesSvg}
      <g class="vehicle" id="vehicle" style="opacity:0">
        <g id="vehPlane"><circle r="11" fill="var(--ink-2)" stroke="var(--brass)" stroke-width="1.5"/>
          <path d="M8 0 -6 -5 -2 0 -6 5z" fill="var(--brass)"/></g>
        <g id="vehTrain" style="display:none"><circle r="11" fill="var(--ink-2)" stroke="var(--azure)" stroke-width="1.5"/>
          <rect x="-6" y="-4" width="12" height="8" rx="2" fill="var(--azure)"/></g>
      </g>
    </svg>
    <div class="map-toolbar">
      <div class="map-legend">
        <span><span class="dot" style="background:var(--brass)"></span>${t("map.flight")}</span>
        <span><span class="dot" style="background:var(--azure)"></span>${t("map.rail")}</span>
      </div>
      <button class="btn-ghost" id="mapPlay">${ICON("plane")}<span>${t("map.play")}</span></button>
    </div>`;
  const fg = document.getElementById("routeFg");
  mapState.combined = fg; mapState.total = fg.getTotalLength();
  fg.style.strokeDasharray = mapState.total;
  fg.style.strokeDashoffset = mapState.total;
  // measure segment boundaries
  const ns = "http://www.w3.org/2000/svg";
  let acc = 0; mapState.bounds = [];
  SEG.forEach(s=>{
    const p = document.createElementNS(ns,"path");
    p.setAttribute("d", `M ${s.x1} ${s.y1} Q ${s.cx} ${s.cy} ${s.x2} ${s.y2}`);
    document.getElementById("mapWrap").querySelector("svg").appendChild(p);
    acc += p.getTotalLength(); mapState.bounds.push({ end:acc, seg:s }); p.remove();
  });
  document.getElementById("mapPlay").addEventListener("click", ()=> playMap(true));
}
function lightNode(i){
  const g = document.querySelector(`.city-node[data-i="${i}"]`);
  if (g){ g.classList.remove("lit"); void g.offsetWidth; g.classList.add("lit"); }
}
function finishMap(){
  const fg = mapState.combined; if(!fg) return;
  fg.style.transition = "none"; fg.style.strokeDashoffset = 0;
  NODES.forEach((_,i)=> document.querySelector(`.city-node[data-i="${i}"]`)?.classList.add("lit"));
  const v = document.getElementById("vehicle"); if(v) v.style.opacity = 0;
  mapState.played = true;
}
function playMap(force){
  if (mapState.running) return;
  if (reduceMotion){ finishMap(); return; }
  if (mapState.played && !force) return;
  const fg = mapState.combined, total = mapState.total;
  const veh = document.getElementById("vehicle"), plane = document.getElementById("vehPlane"), train = document.getElementById("vehTrain");
  if (!fg) return;
  mapState.running = true; mapState.played = true;
  document.querySelectorAll(".city-node").forEach(n=> n.classList.remove("lit"));
  fg.style.transition = "none"; fg.style.strokeDashoffset = total; veh.style.opacity = 1;
  lightNode(0);
  const dur = 5200; let start=null, lit=new Set([0]);
  function frame(ts){
    if (!start) start = ts;
    const p = Math.min((ts-start)/dur, 1);
    const len = p*total;
    fg.style.strokeDashoffset = total - len;
    const pt = fg.getPointAtLength(len), pt2 = fg.getPointAtLength(Math.min(len+2,total));
    const ang = Math.atan2(pt2.y-pt.y, pt2.x-pt.x)*180/Math.PI;
    veh.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${ang})`);
    // current segment
    let bi = mapState.bounds.findIndex(b=> len <= b.end); if (bi<0) bi = mapState.bounds.length-1;
    const mode = mapState.bounds[bi].seg.m;
    plane.style.display = mode==="plane" ? "" : "none";
    train.style.display = mode==="train" ? "" : "none";
    for (let k=0;k<=bi;k++){ const li = mapState.bounds[k].seg.light; if(!lit.has(li)){ lit.add(li); lightNode(li); } }
    if (p<1){ requestAnimationFrame(frame); }
    else { veh.style.opacity=0; mapState.running=false; NODES.forEach((_,i)=>document.querySelector(`.city-node[data-i="${i}"]`)?.classList.add("lit")); }
  }
  requestAnimationFrame(frame);
}

/* =========================================================================
   COUNTERS
   ========================================================================= */
function animateCount(el){
  const target = +el.dataset.count, suf = el.dataset.suffix||"", pre = el.dataset.prefix||"";
  if (reduceMotion){ el.textContent = pre + target.toLocaleString() + suf; return; }
  const dur = 1400; let start=null;
  const step = (ts)=>{
    if(!start) start=ts;
    const p = Math.min((ts-start)/dur,1);
    const eased = 1-Math.pow(1-p,3);
    el.textContent = pre + Math.round(target*eased).toLocaleString() + suf;
    if(p<1) requestAnimationFrame(step); else el.textContent = pre+target.toLocaleString()+suf;
  };
  requestAnimationFrame(step);
}
function setCountersFinal(){
  document.querySelectorAll("[data-count]").forEach(el=>{
    el.textContent = (el.dataset.prefix||"") + (+el.dataset.count).toLocaleString() + (el.dataset.suffix||"");
  });
}
function fireBudget(){
  document.querySelectorAll(".donut .seg").forEach(s=> s.style.strokeDasharray = `${s.dataset.len} ${s.dataset.gap}`);
  document.querySelectorAll(".bar .fill").forEach(f=> f.style.width = f.dataset.w + "%");
}

/* =========================================================================
   REVEAL / OBSERVERS
   ========================================================================= */
let revealObs, flapObs;
function initObservers(){
  revealObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add("in");
      el.querySelectorAll?.("[data-count]").forEach(animateCount);
      if (el.querySelector?.(".donut")) fireBudget();
      if (el.querySelector?.(".bar .fill")) document.querySelectorAll(".bar .fill").forEach(f=> f.style.width=f.dataset.w+"%");
      revealObs.unobserve(el);
    });
  }, { threshold:0.15, rootMargin:"0px 0px -8% 0px" });

  flapObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ runFlaps(e.target); flapObs.unobserve(e.target); } });
  }, { threshold:0.4 });

  const mapObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ playMap(false); mapObs.disconnect(); } });
  }, { threshold:0.35 });
  const mw = document.getElementById("mapWrap"); if (mw) mapObs.observe(mw);
}
function observeReveals(){
  document.querySelectorAll(".reveal:not(.in)").forEach(el=> revealObs.observe(el));
  document.querySelectorAll(".flap-anim").forEach(el=>{ buildFlaps(el, el.dataset.flap); flapObs.observe(el); });
}

/* =========================================================================
   BUILD + LANGUAGE SWITCH
   ========================================================================= */
function buildAll(){
  renderHero(); renderStats(); renderTimeline(); renderDaily();
  renderHotels(); renderTransport(); renderWeather(); renderBudget(); renderGallery();
  buildMap(); applyI18n();
}
function finalizeAll(){
  document.querySelectorAll(".reveal").forEach(el=> el.classList.add("in"));
  setCountersFinal(); fireBudget();
  document.querySelectorAll(".flap-anim").forEach(el=>{ buildFlaps(el, el.dataset.flap); settleFlaps(el); });
  document.querySelectorAll("[data-flap]:not(.flap-anim)").forEach(el=>{ buildFlaps(el, el.dataset.flap); settleFlaps(el); });
  finishMap();
}
function setLang(next, {animate=false} = {}){
  lang = LANGS.includes(next) ? next : "en";
  store.set("euro_lang", lang);
  const y = window.scrollY;
  buildAll();
  if (animate){ observeReveals(); }
  else { finalizeAll(); }
  window.scrollTo(0, y);
}

/* =========================================================================
   CHROME: nav, theme, language menu, scroll bar
   ========================================================================= */
function initChrome(){
  const nav = document.getElementById("nav");
  const links = [...document.querySelectorAll("#navlinks a")];
  const sb = document.getElementById("scrollbar");
  const onScroll = ()=>{
    const st = window.scrollY;
    nav.classList.toggle("stuck", st > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    sb.style.width = (h>0 ? (st/h*100) : 0) + "%";
    document.getElementById("railFill") && (document.getElementById("railFill").style.height =
      Math.max(0, Math.min(1, (st - document.getElementById("timeline").offsetTop + window.innerHeight*0.5) /
      (document.getElementById("timeline").offsetHeight))) * 100 + "%");
  };
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  // active section
  const secObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){
      const id = e.target.id;
      links.forEach(a=> a.classList.toggle("active", a.getAttribute("href")==="#"+id));
    }});
  }, { threshold:0.4, rootMargin:"-30% 0px -55% 0px" });
  ["home","timeline","map","cities","hotels","transport","budget","gallery"].forEach(id=>{
    const s = document.getElementById(id); if(s) secObs.observe(s);
  });

  // burger
  const burger = document.getElementById("burger"), navlinks = document.getElementById("navlinks");
  burger.addEventListener("click", ()=> navlinks.classList.toggle("open"));
  navlinks.addEventListener("click", e=>{ if(e.target.tagName==="A") navlinks.classList.remove("open"); });

  // theme
  const savedTheme = store.get("euro_theme");
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggle").addEventListener("click", ()=>{
    const cur = document.documentElement.getAttribute("data-theme")==="light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cur); store.set("euro_theme", cur);
  });

  // language menu
  const langWrap = document.getElementById("lang"), langBtn = document.getElementById("langBtn");
  langBtn.addEventListener("click", (e)=>{ e.stopPropagation();
    const open = langWrap.classList.toggle("open"); langBtn.setAttribute("aria-expanded", open); });
  document.addEventListener("click", ()=>{ langWrap.classList.remove("open"); langBtn.setAttribute("aria-expanded","false"); });
  document.querySelectorAll("#langMenu button").forEach(b=>{
    b.addEventListener("click", (e)=>{ e.stopPropagation();
      langWrap.classList.remove("open");
      if (b.dataset.lang !== lang) setLang(b.dataset.lang, { animate:false });
    });
  });
}

/* =========================================================================
   HERO parallax
   ========================================================================= */
function initParallax(){
  const img = document.getElementById("heroImg");
  if (reduceMotion) return;
  window.addEventListener("scroll", ()=>{
    const y = window.scrollY;
    if (y < window.innerHeight*1.2) img.style.transform = `translateY(${y*0.18}px) scale(1.05)`;
  }, { passive:true });
}

/* =========================================================================
   LOADER + INIT
   ========================================================================= */
function runLoader(done){
  const board = document.getElementById("loaderBoard");
  buildFlaps(board, "BON VOYAGE");
  const bar = document.getElementById("loaderBar");
  requestAnimationFrame(()=>{ runFlaps(board); bar.style.transition="width 1.6s var(--ease)"; bar.style.width="100%"; });
  const wait = reduceMotion ? 300 : 1900;
  setTimeout(()=>{ document.getElementById("loader").classList.add("done"); done(); }, wait);
}
function startHero(){
  document.querySelectorAll(".hero .reveal").forEach((el,i)=> setTimeout(()=> el.classList.add("in"), 120*i));
  document.querySelectorAll(".hero [data-flap]").forEach(el=>{ buildFlaps(el, el.dataset.flap); runFlaps(el); });
}
function init(){
  lang = detectLang();
  // hero image
  const hi = document.getElementById("heroImg");
  hi.src = U(IMG.hero.u); hi.onerror = ()=>{ document.getElementById("heroMedia").style.display="none"; };
  buildAll();
  initObservers();
  observeReveals();
  initChrome();
  initParallax();
  runLoader(startHero);
}
document.addEventListener("DOMContentLoaded", init);

import type { Locale } from "./restaurant";

export const ui = {
  nav: {
    home: { lv: "Sākums", ru: "Главная", en: "Home" },
    about: { lv: "Par mums", ru: "О нас", en: "About" },
    menu: { lv: "Ēdienkarte", ru: "Меню", en: "Menu" },
    atmosphere: { lv: "Atmosfēra", ru: "Атмосфера", en: "Atmosphere" },
    reviews: { lv: "Atsauksmes", ru: "Отзывы", en: "Reviews" },
    contacts: { lv: "Kontakti", ru: "Контакты", en: "Contacts" },
    reservation: { lv: "Rezervācija", ru: "Бронь", en: "Reserve" },
    privacy: { lv: "Privātums", ru: "Конфиденциальность", en: "Privacy" },
  },
  cta: {
    book: { lv: "Rezervēt galdu", ru: "Забронировать стол", en: "Book a table" },
    viewMenu: { lv: "Skatīt ēdienkarti", ru: "Смотреть меню", en: "View the menu" },
    fullMenu: { lv: "Visa ēdienkarte", ru: "Всё меню", en: "Full menu" },
    openTablein: {
      lv: "Atvērt Tablein jaunā logā",
      ru: "Открыть Tablein в новом окне",
      en: "Open Tablein in a new window",
    },
    whatsapp: { lv: "WhatsApp", ru: "WhatsApp", en: "WhatsApp" },
    facebook: { lv: "Facebook", ru: "Facebook", en: "Facebook" },
    call: { lv: "Zvanīt", ru: "Позвонить", en: "Call" },
    write: { lv: "Rakstīt", ru: "Написать", en: "Email" },
    expand: { lv: "Lasīt vairāk", ru: "Читать дальше", en: "Read more" },
    collapse: { lv: "Sakļaut", ru: "Свернуть", en: "Show less" },
    menuOpen: { lv: "Atvērt izvēlni", ru: "Открыть меню", en: "Open menu" },
    menuClose: { lv: "Aizvērt izvēlni", ru: "Закрыть меню", en: "Close menu" },
  },
  hero: {
    kicker: {
      lv: "Itāļu restorāns Rīgas centrā",
      ru: "Итальянский ресторан в центре Риги",
      en: "Italian restaurant in central Riga",
    },
    subtitle: {
      lv: "Silta zāle, uzmanīgs serviss un itāļu virtuves nianses Baznīcas ielā.",
      ru: "Тёплый зал, внимательный сервис и тонкости итальянской кухни на улице Базницас.",
      en: "A warm dining room, attentive service, and the nuances of Italian cooking on Baznīcas iela.",
    },
  },
  about: {
    kicker: { lv: "Par mums", ru: "О нас", en: "About" },
    title: {
      lv: "Italissimo Rīgas sirdī",
      ru: "Italissimo в сердце Риги",
      en: "Italissimo in the heart of Riga",
    },
    cards: [
      {
        title: {
          lv: "Virtuve un filozofija",
          ru: "Кухня и философия",
          en: "Kitchen and philosophy",
        },
        text: {
          lv: "Itālijas klasika mūsdienu izpildījumā: svaiga, ar rokām gatavota pasta, krāsnī cepta pica un izsvērtas garšas bez liekas sarežģītības.",
          ru: "Классика Италии в современном исполнении: свежая паста ручной работы, пицца из печи и выверенные вкусы без лишней сложности.",
          en: "Italian classics with a modern touch: fresh handmade pasta, pizza from the oven, and well-judged flavours without unnecessary complexity.",
        },
      },
      {
        title: {
          lv: "Atmosfēra un serviss",
          ru: "Атмосфера и сервис",
          en: "Atmosphere and service",
        },
        text: {
          lv: "Mājīga zāle Rīgas centrā, neuzkrītošs serviss un vide, kurā gribas uzkavēties pie vīna glāzes un garām vakariņām.",
          ru: "Уютный зал в центре Риги, ненавязчивый сервис и обстановка, в которой хочется задержаться на бокал вина и долгий ужин.",
          en: "A cosy dining room in central Riga, unobtrusive service, and a setting that makes you want to stay for a glass of wine and a long dinner.",
        },
      },
      {
        title: {
          lv: "Formāts viesiem",
          ru: "Формат для гостей",
          en: "The guest experience",
        },
        text: {
          lv: "Piemērots gan randiņam, gan ģimenes pusdienām: ēdienkartē — no pastas un risoto līdz steikiem, bet pašiem mazākajiem ir liela bērnu istaba. Vidējais čeks: 20–45 €.",
          ru: "Подходит и для свидания, и для семейного обеда: в меню — от пасты и ризотто до стейков, а для самых маленьких есть большая детская комната. Средний чек: 20–45 €.",
          en: "Right for a date or a family lunch: the menu runs from pasta and risotto to steaks, and the youngest guests have a large kids’ room. Average check: €20–45.",
        },
      },
    ],
  },
  menu: {
    kicker: { lv: "Ēdienkarte", ru: "Меню", en: "Menu" },
    title: {
      lv: "Itāļu klasika un vakara favorīti",
      ru: "Итальянская классика и вечерние фавориты",
      en: "Italian classics and evening favourites",
    },
    intro: {
      lv: "Izvēlieties kategoriju un atveriet pilnu ēdienkarti ar ēdieniem un cenām.",
      ru: "Выберите категорию и откройте полное меню с блюдами и ценами.",
      en: "Choose a category and open the full menu with dishes and prices.",
    },
    viewCategory: {
      lv: "Skatīt kategoriju",
      ru: "Смотреть категорию",
      en: "View category",
    },
    pageTitle: { lv: "Ēdienkarte", ru: "Меню", en: "Menu" },
    pageIntro: {
      lv: "Kategorijas, ēdieni un cenas. Valodu var mainīt galvenē.",
      ru: "Категории, блюда и цены. Язык можно переключить в шапке.",
      en: "Categories, dishes, and prices. You can change the language in the header.",
    },
    pricesNote: {
      lv: "Cenas norādītas eiro.",
      ru: "Цены указаны в евро.",
      en: "Prices are shown in euro.",
    },
    all: { lv: "Visi", ru: "Все", en: "All" },
  },
  atmosphere: {
    quote: {
      lv: "«Vieta, kur nesteidzīgi izbaudīt itāļu virtuves garšas nianses.»",
      ru: "«Место, где можно неспешно прочувствовать тонкости итальянского вкуса.»",
      en: "“A place to linger over every nuance of Italian flavour.”",
    },
    caption: {
      lv: "Italissimo · Rīga",
      ru: "Italissimo · Рига",
      en: "Italissimo · Riga",
    },
  },
  reviews: {
    kicker: { lv: "Atsauksmes", ru: "Отзывы", en: "Reviews" },
    title: {
      lv: "Ko saka viesi",
      ru: "Что говорят гости",
      en: "What guests say",
    },
    ratingLabel: {
      lv: "Google Maps vērtējums",
      ru: "Рейтинг Google Maps",
      en: "Google Maps rating",
    },
    reviewsCount: {
      lv: "atsauksmes",
      ru: "отзывов",
      en: "reviews",
    },
    ratingPending: {
      lv: "Google Maps vērtējums tiks precizēts.",
      ru: "Рейтинг Google Maps будет уточнён.",
      en: "The Google Maps rating will be confirmed.",
    },
    allReviews: {
      lv: "Visas atsauksmes Google Maps",
      ru: "Все отзывы в Google Maps",
      en: "All reviews on Google Maps",
    },
    checkLabel: { lv: "Čeks", ru: "Чек", en: "Check" },
  },
  contacts: {
    kicker: { lv: "Kontakti", ru: "Контакты", en: "Contacts" },
    title: {
      lv: "Gaidīsim jūs Baznīcas ielā",
      ru: "Ждём вас на улице Базницас",
      en: "We look forward to seeing you on Baznīcas iela",
    },
    address: { lv: "Adrese", ru: "Адрес", en: "Address" },
    phone: { lv: "Tālrunis", ru: "Телефон", en: "Phone" },
    email: { lv: "E-pasts", ru: "Эл. почта", en: "Email" },
    hours: { lv: "Darba laiks", ru: "Часы работы", en: "Opening hours" },
    daily: { lv: "Katru dienu", ru: "Ежедневно", en: "Daily" },
    hoursPending: {
      lv: "Darba laiks tiks precizēts. Lūdzu, zvaniet +371 26 564 867.",
      ru: "Часы работы будут уточнены. Пожалуйста, позвоните +371 26 564 867.",
      en: "Opening hours will be confirmed. Please call +371 26 564 867.",
    },
    bookingPending: {
      lv: "Rezervācijas saite tiks precizēta. Galdu var pieteikt pa tālruni +371 26 564 867 vai WhatsApp.",
      ru: "Ссылка для бронирования будет уточнена. Стол можно запросить по телефону +371 26 564 867 или в WhatsApp.",
      en: "The booking link will be confirmed. You can request a table by phone at +371 26 564 867 or on WhatsApp.",
    },
    check: { lv: "Vidējais čeks", ru: "Средний чек", en: "Average check" },
    reservationTitle: {
      lv: "Rezervējiet galdu",
      ru: "Забронируйте стол",
      en: "Reserve a table",
    },
    reservationText: {
      lv: "Rezervācijas saite tiks precizēta. Galdu var pieteikt pa tālruni +371 26 564 867 vai WhatsApp.",
      ru: "Ссылка для бронирования будет уточнена. Стол можно запросить по телефону +371 26 564 867 или в WhatsApp.",
      en: "The booking link will be confirmed. You can request a table by phone at +371 26 564 867 or on WhatsApp.",
    },
    pageTitle: { lv: "Kontakti", ru: "Контакты", en: "Contacts" },
    pageIntro: {
      lv: "Italissimo atrodas Baznīcas ielā 27-29, Rīgas centrā. Atveriet maršrutu, zvaniet vai rakstiet WhatsApp.",
      ru: "Italissimo находится на улице Базницас 27-29, в центре Риги. Откройте маршрут, позвоните или напишите в WhatsApp.",
      en: "Italissimo is at Baznīcas iela 27-29 in central Riga. Open directions, call, or write on WhatsApp.",
    },
    cardIntro: {
      lv: "Itāļu restorāns Rīgas sirdī. Šeit ir adrese, tālrunis un ātrās darbības ceļam uz Italissimo.",
      ru: "Итальянский ресторан в сердце Риги. Здесь адрес, телефон и быстрые действия, чтобы добраться до Italissimo.",
      en: "An Italian restaurant in the heart of Riga. Address, phone, and quick actions for getting to Italissimo.",
    },
    route: { lv: "Maršruts", ru: "Маршрут", en: "Directions" },
    googleMaps: { lv: "Google Maps", ru: "Google Maps", en: "Google Maps" },
    waze: { lv: "Waze", ru: "Waze", en: "Waze" },
    bookTable: {
      lv: "Rezervēt galdiņu",
      ru: "Забронировать столик",
      en: "Book a table",
    },
    copyAddress: {
      lv: "Kopēt adresi",
      ru: "Скопировать адрес",
      en: "Copy address",
    },
    copyPhone: {
      lv: "Kopēt tālruni",
      ru: "Скопировать телефон",
      en: "Copy phone",
    },
    copiedAddress: {
      lv: "Adrese nokopēta",
      ru: "Адрес скопирован",
      en: "Address copied",
    },
    copiedPhone: {
      lv: "Tālrunis nokopēts",
      ru: "Телефон скопирован",
      en: "Phone copied",
    },
    copyFailed: {
      lv: "Neizdevās nokopēt. Lūdzu, iezīmējiet tekstu manuāli.",
      ru: "Не удалось скопировать. Пожалуйста, выделите текст вручную.",
      en: "Could not copy. Please select the text manually.",
    },
    mapTitle: {
      lv: "Italissimo karte: Baznīcas iela 27-29, Rīga",
      ru: "Карта Italissimo: Baznīcas iela 27-29, Рига",
      en: "Italissimo map: Baznīcas iela 27-29, Riga",
    },
    mapFallback: {
      lv: "Karte šobrīd nav pieejama. Atveriet maršrutu Google Maps vai Waze.",
      ru: "Карта сейчас недоступна. Откройте маршрут в Google Maps или Waze.",
      en: "The map is unavailable right now. Open directions in Google Maps or Waze.",
    },
    openMap: {
      lv: "Atvērt karti",
      ru: "Открыть карту",
      en: "Open map",
    },
  },
  reservation: {
    kicker: { lv: "Rezervācija", ru: "Бронирование", en: "Reservation" },
    title: {
      lv: "Rezervējiet galdu Italissimo",
      ru: "Забронируйте стол в Italissimo",
      en: "Reserve a table at Italissimo",
    },
    intro: {
      lv: "Izvēlieties datumu, laiku un viesu skaitu Tablein logrīkā.",
      ru: "Выберите дату, время и число гостей в виджете Tablein.",
      en: "Choose a date, time, and party size in the Tablein widget.",
    },
    widgetTitle: {
      lv: "Tablein rezervācija",
      ru: "Бронирование Tablein",
      en: "Tablein booking",
    },
    policyTitle: {
      lv: "Rezervācijas politika",
      ru: "Политика бронирования",
      en: "Booking policy",
    },
    fallbackTitle: {
      lv: "Ja logrīks neatveras",
      ru: "Если виджет не открывается",
      en: "If the widget does not load",
    },
    fallbackText: {
      lv: "Atveriet Tablein jaunā logā vai sazinieties ar restorānu pa tālruni, WhatsApp vai e-pastu.",
      ru: "Откройте Tablein в новом окне или свяжитесь с рестораном по телефону, WhatsApp или почте.",
      en: "Open Tablein in a new window, or contact the restaurant by phone, WhatsApp, or email.",
    },
  },
  privacy: {
    title: {
      lv: "Privātuma politika",
      ru: "Политика конфиденциальности",
      en: "Privacy policy",
    },
    updated: {
      lv: "Atjaunināts 2026. gadā",
      ru: "Обновлено в 2026 году",
      en: "Updated in 2026",
    },
    sections: [
      {
        title: { lv: "Kas mēs esam", ru: "Кто мы", en: "Who we are" },
        text: {
          lv: "Šī vietne pieder restorānam Italissimo, Baznīcas iela 27-29, Rīga. Jautājumiem: info@italissimo.lv.",
          ru: "Этот сайт принадлежит ресторану Italissimo, Baznīcas iela 27-29, Рига. По вопросам: info@italissimo.lv.",
          en: "This website belongs to Italissimo restaurant, Baznīcas iela 27-29, Riga. Questions: info@italissimo.lv.",
        },
      },
      {
        title: {
          lv: "Kādus datus apstrādājam",
          ru: "Какие данные мы обрабатываем",
          en: "What data we process",
        },
        text: {
          lv: "Vietne saglabā izvēlēto valodu pārlūkā. Ja zvanāt, rakstāt WhatsApp vai e-pastu, šos datus izmantojam, lai atbildētu un pieteiktu galdu.",
          ru: "Сайт сохраняет выбранный язык в браузере. Если вы звоните, пишете в WhatsApp или на почту, эти данные используются, чтобы ответить и запросить стол.",
          en: "The site stores your language choice in the browser. If you call, message on WhatsApp, or email us, those details are used to reply and request a table.",
        },
      },
      {
        title: { lv: "Saziņa", ru: "Связь", en: "Contact" },
        text: {
          lv: "Ja zvanāt, rakstāt WhatsApp vai e-pastu, izmantojam šos datus tikai, lai atbildētu un apkalpotu rezervāciju.",
          ru: "Если вы звоните, пишете в WhatsApp или на почту, мы используем эти данные только чтобы ответить и обслужить бронь.",
          en: "If you call, message on WhatsApp, or email us, we use those details only to reply and manage your booking.",
        },
      },
      {
        title: { lv: "Jūsu tiesības", ru: "Ваши права", en: "Your rights" },
        text: {
          lv: "Varat lūgt piekļuvi, labojumu vai dzēšanu, rakstot uz info@italissimo.lv. Rezervācijas datus varat precizēt, zvanot vai rakstot restorānam.",
          ru: "Вы можете запросить доступ, исправление или удаление, написав на info@italissimo.lv. Данные брони можно уточнить, позвонив или написав в ресторан.",
          en: "You may request access, correction, or deletion by writing to info@italissimo.lv. Booking details can also be updated by calling or writing to the restaurant.",
        },
      },
    ],
  },
  footer: {
    tagline: {
      lv: "Itāļu virtuve Rīgas sirdī",
      ru: "Итальянская кухня в сердце Риги",
      en: "Italian cuisine in the heart of Riga",
    },
    rights: {
      lv: "Visas tiesības aizsargātas.",
      ru: "Все права защищены.",
      en: "All rights reserved.",
    },
  },
  alts: {
    hero: {
      lv: "Italissimo fasāde Baznīcas ielā ar izgaismotu izkārtni un terasi",
      ru: "Фасад Italissimo на улице Базницас с вывеской и террасой",
      en: "Italissimo facade on Baznīcas iela with the illuminated sign and terrace",
    },
    interior: {
      lv: "Italissimo ēdamzāle ar koka sijām, piekaramajām lampām un vīna plauktiem",
      ru: "Обеденный зал Italissimo с деревянными балками, подвесными лампами и винными полками",
      en: "Italissimo dining room with wooden beams, pendant lights, and wine shelves",
    },
    dish: {
      lv: "Italissimo jūras velšu šķīvis ar garnelēm, kalmāriem un dārzeņiem",
      ru: "Тарелка морепродуктов Italissimo с креветками, кальмарами и овощами",
      en: "Italissimo seafood plate with prawns, calamari, and vegetables",
    },
  },
} as const;

export function t<T extends Record<Locale, string>>(
  value: T,
  locale: Locale,
): string {
  return value[locale];
}

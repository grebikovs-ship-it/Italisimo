import type { LocalizedText } from "./restaurant";

export type MenuDish = {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  price: string;
};

export type MenuCategory = {
  id: string;
  image?: string;
  name: LocalizedText;
  description: LocalizedText;
  dishes: MenuDish[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "soups",
    image: "/images/menu/soups.jpg",
    name: { lv: "Zupas", ru: "Супы", en: "Soups" },
    description: {
      lv: "Krēmīgas zupas ar sezonas dārzeņiem, sēnēm un jūras veltēm.",
      ru: "Кремовые супы с сезонными овощами, грибами и морепродуктами.",
      en: "Creamy soups with seasonal vegetables, mushrooms, and seafood.",
    },
    dishes: [
      {
        id: "butternut-prawns",
        name: {
          lv: "Krēmīga sviesta ķirbja zupa ar ceptām tīģergarnelēm",
          ru: "Крем-суп из мускатной тыквы с жареными тигровыми креветками",
          en: "Creamy Butternut Squash Soup With Fried Tiger Prawns",
        },
        description: {
          lv: "Grauzdētas ķirbju sēklas un aromātiska ķirbju sēklu eļļa",
          ru: "Обжаренные тыквенные семечки и ароматное масло тыквенных семечек",
          en: "Toasted pumpkin seeds & aromatic pumpkin seed oil",
        },
        price: "8,85",
      },
      {
        id: "porcini-soup",
        name: {
          lv: "Krēmīga baraviku un sakņu dārzeņu zupa",
          ru: "Крем-суп из белых грибов и корнеплодов",
          en: "Creamy Porcini & Root Vegetable Soup",
        },
        description: {
          lv: "Ar ceptām baravikām un trifeļu krēmu",
          ru: "С жареными белыми грибами и трюфельным кремом",
          en: "With fried porcini mushrooms and truffle cream",
        },
        price: "8,85",
      },
      {
        id: "tomato-soup",
        name: {
          lv: "Tomātu zupa",
          ru: "Томатный суп",
          en: "Tomato Soup",
        },
        description: {
          lv: "Ar mūsu gardo mājas bazilika pesto un parmezānu",
          ru: "С нашим вкусным домашним песто из базилика и пармезаном",
          en: "With our delicious homemade basil pesto with parmesan",
        },
        price: "7,85",
      },
      {
        id: "seafood-soup",
        name: {
          lv: "Sātīga jūras velšu zupa",
          ru: "Наваристый суп из морепродуктов",
          en: "Hearty Seafood Soup",
        },
        description: {
          lv: "Ar paltusa fileju, tīģergarnelēm, ķemmīšgliemenēm, kalmāriem un melnajām mīdijām",
          ru: "С филе палтуса, тигровыми креветками, морскими гребешками, кальмарами и чёрными мидиями",
          en: "With fillet of halibut, tiger prawns, ocean scallops, calamaretti, black mussels",
        },
        price: "13,85",
      },
      {
        id: "chicken-minestrone",
        name: {
          lv: "Brīvās turēšanas vistas un dārzeņu minestrone",
          ru: "Минестроне с курицей свободного выгула и овощами",
          en: "Free Range Chicken & Vegetable Minestrone",
        },
        description: {
          lv: "Ar svaigu pastu, spinātiem un paipalu olām",
          ru: "Со свежей пастой, шпинатом и перепелиными яйцами",
          en: "With fresh pasta, spinach & quail eggs",
        },
        price: "7,85",
      },
    ],
  },
  {
    id: "sides",
    image: "/images/menu/sides.jpg",
    name: { lv: "Piedevas", ru: "Гарниры", en: "Sides" },
    description: {
      lv: "Salāti, dārzeņi un piedevas, kas papildina galvenos ēdienus.",
      ru: "Салаты, овощи и гарниры к основным блюдам.",
      en: "Salads, vegetables, and sides to accompany the main dishes.",
    },
    dishes: [
      {
        id: "rocket-avocado",
        name: {
          lv: "Rukola un avokado",
          ru: "Рукола и авокадо",
          en: "Rocket & Avocado",
        },
        description: {
          lv: "Grilēti cukini un paprika, avokado, Sicīlijas tomāti, olīvu tapenāde, parmezāns un balzamiko mērce",
          ru: "Цукини и паприка на гриле, авокадо, сицилийские томаты, оливковая тапенада, пармезан и бальзамическая заправка",
          en: "Grilled zucchini & paprika, avocado, sicilian tomatoes, olive tapenade, parmesan & balsamic dressing",
        },
        price: "4,85",
      },
      {
        id: "sicilian-tomatoes",
        name: {
          lv: "Sicīlijas tomāti",
          ru: "Сицилийские томаты",
          en: "Sicilian Tomatoes",
        },
        description: {
          lv: "Ar sarkanajiem sīpoliem, balzamiko un olīvu tapenādi",
          ru: "С красным луком, бальзамико и оливковой тапенадой",
          en: "With red onions, balsamic & olive tapenade",
        },
        price: "3,85",
      },
      {
        id: "caesar-salad",
        name: {
          lv: "Cēzara salāti",
          ru: "Салат Цезарь",
          en: "Caesar Salad",
        },
        description: {
          lv: "Ar paipalu olām, Sicīlijas tomātiem un parmezānu",
          ru: "С перепелиными яйцами, сицилийскими томатами и пармезаном",
          en: "With quail eggs, sicilian tomatoes and parmesan",
        },
        price: "3,85",
      },
      {
        id: "mini-potatoes",
        name: {
          lv: "Cepeškrāsnī cepti mini kartupeļi",
          ru: "Мини-картофель, запечённый в духовке",
          en: "Oven Baked, Mini Potatoes",
        },
        description: {
          lv: "Ar ķiploku un rozmarīnu",
          ru: "С чесноком и розмарином",
          en: "With garlic and rosemary",
        },
        price: "3,85",
      },
      {
        id: "oven-vegetables",
        name: {
          lv: "Cepeškrāsnī cepti dārzeņi",
          ru: "Овощи, запечённые в духовке",
          en: "Oven Baked Vegetables",
        },
        description: {
          lv: "Ar kārdinošu pesto",
          ru: "С аппетитным песто",
          en: "With mouthwatering pesto",
        },
        price: "4,85",
      },
      {
        id: "mashed-potatoes",
        name: {
          lv: "Kartupeļu biezenis",
          ru: "Картофельное пюре",
          en: "Mashed Potatoes",
        },
        description: {
          lv: "Ar cepeškrāsnī ceptu ķiploku, pekorino un trifeļu eļļu",
          ru: "С запечённым чесноком, пекорино и трюфельным маслом",
          en: "With oven roasted garlic, pecorino and truffle infused oil",
        },
        price: "3,85",
      },
      {
        id: "fried-asparagus",
        name: {
          lv: "Cepti sparģeļi",
          ru: "Жареная спаржа",
          en: "Fried Asparagus",
        },
        description: {
          lv: "Ar priežu riekstiem",
          ru: "С кедровыми орехами",
          en: "With pine nuts",
        },
        price: "4,65",
      },
      {
        id: "sauteed-spinach",
        name: {
          lv: "Sautēti spināti",
          ru: "Шпинат, обжаренный на сковороде",
          en: "Sautéed Spinach",
        },
        description: {
          lv: "Ar Sicīlijas tomātiem, rikotu un mandelēm",
          ru: "С сицилийскими томатами, рикоттой и миндалём",
          en: "With sicilian tomatoes, ricotta and almonds",
        },
        price: "3,85",
      },
    ],
  },
  {
    id: "hot-appetizers",
    image: "/images/menu/hot-appetizers.jpg",
    name: {
      lv: "Siltās uzkodas",
      ru: "Горячие закуски",
      en: "Hot Appetizers",
    },
    description: {
      lv: "Siltas uzkodas ar baklažāniem, jūras veltēm un itāļu mērcēm.",
      ru: "Горячие закуски с баклажанами, морепродуктами и итальянскими соусами.",
      en: "Warm starters with aubergine, seafood, and Italian sauces.",
    },
    dishes: [
      {
        id: "aubergine-parmigiana",
        name: {
          lv: "Baklažānu parmigiana",
          ru: "Баклажанная пармиджана",
          en: "Aubergine Parmigiana",
        },
        description: {
          lv: "Zeltaina cepta baklažānu lazanja ar parmezānu un tomātu mērci",
          ru: "Золотистая запечённая баклажанная лазанья с пармезаном и томатным соусом",
          en: "Golden baked aubergine lasagne with parmesan & tomato sauce",
        },
        price: "13,65",
      },
      {
        id: "deep-fried-seafood",
        name: {
          lv: "Fritētas jūras veltes",
          ru: "Морепродукты во фритюре",
          en: "Deep-Fried Seafood",
        },
        description: {
          lv: "Tīģergarneles, mazie kalmāri, brokolīni ar citrusu majonēzi un saldi pikantu tomātu mērci",
          ru: "Тигровые креветки, мини-кальмары, брокколини с цитрусовым майонезом и сладко-острым томатным соусом",
          en: "Tiger prawns, baby calamari, broccolini with citrus mayo and sweet & spicy tomato sauce",
        },
        price: "14,85",
      },
      {
        id: "stuffed-baby-calamari",
        name: {
          lv: "Mazie kalmāri, pildīti ar tīģergarnelēm",
          ru: "Мини-кальмары, фаршированные тигровыми креветками",
          en: "Baby Calamari Stuffed With Tiger Prawns",
        },
        description: {
          lv: "Saulē kaltētu tomātu un mandeļu humuss un bazilika pesto (jaunums)",
          ru: "Хумус из вяленых томатов и миндаля и песто из базилика (новинка)",
          en: "Sun-dried tomato and almond hummus & basil pesto (new)",
        },
        price: "15,65",
      },
      {
        id: "seared-scallops-prawns",
        name: {
          lv: "Zeltaini apceptas ķemmīšgliemenes un tīģergarneles",
          ru: "Золотистые обжаренные гребешки и тигровые креветки",
          en: "Golden Seared Scallops And Tiger Prawns",
        },
        description: {
          lv: "Ar vīnogām, saulē kaltētiem tomātiem un zaļajām pistācijām",
          ru: "С виноградом, вялеными томатами и зелёными фисташками",
          en: "With grapes, sun-dried tomatoes & green pistachios",
        },
        price: "14,85",
      },
    ],
  },
  {
    id: "focaccia",
    image: "/images/menu/focaccia.jpg",
    name: { lv: "Fokača", ru: "Фокачча", en: "Focaccia" },
    description: {
      lv: "Svaigi cepta fokača ar rozmarīnu, parmezānu un bazilika pesto.",
      ru: "Свежеиспечённая фокачча с розмарином, пармезаном и песто из базилика.",
      en: "Freshly baked focaccia with rosemary, parmesan, and basil pesto.",
    },
    dishes: [
      {
        id: "focaccia-rosemary",
        name: {
          lv: "Ar rozmarīnu un jūras sāli",
          ru: "С розмарином и морской солью",
          en: "With Rosemary & Sea Salt",
        },
        price: "2,65",
      },
      {
        id: "focaccia-parmesan",
        name: {
          lv: "Ar parmezānu",
          ru: "С пармезаном",
          en: "With Parmesan",
        },
        price: "3,65",
      },
      {
        id: "focaccia-pesto",
        name: {
          lv: "Ar parmezānu un bazilika pesto",
          ru: "С пармезаном и песто из базилика",
          en: "With Parmesan & Basil Pesto",
        },
        price: "3,65",
      },
    ],
  },
  {
    id: "ravioli",
    image: "/images/menu/ravioli.jpg",
    name: { lv: "Ravioli", ru: "Равиоли", en: "Ravioli" },
    description: {
      lv: "Mājas ravioli sviesta, bisque un trifeļu mērcēs.",
      ru: "Домашние равиоли в сливочном, биск и трюфельном соусах.",
      en: "Homemade ravioli in butter, bisque, and truffle sauces.",
    },
    dishes: [
      {
        id: "spinach-ricotta-ravioli",
        name: {
          lv: "Spinātu un rikotas ravioli",
          ru: "Равиоли со шпинатом и рикоттой",
          en: "Spinach & Ricotta Ravioli",
        },
        description: {
          lv: "Brūnā sviesta un salvijas mērcē ar priežu riekstiem",
          ru: "В соусе из коричневого масла и шалфея с кедровыми орехами",
          en: "In brown butter & sage sauce with pine nuts",
        },
        price: "15,85",
      },
      {
        id: "tiger-prawn-ravioli",
        name: {
          lv: "Sulīgu tīģergarneļu ravioli / jaunā versija",
          ru: "Равиоли с сочными тигровыми креветками / новая версия",
          en: "Juicy Tiger Prawn Ravioli / New Edition",
        },
        description: {
          lv: "Zaļie sparģeļi un spināti krēmīgā bisque mērcē (jaunā versija)",
          ru: "Зелёная спаржа и шпинат в сливочном соусе биск (новая версия)",
          en: "Green asparagus & spinach in creamy bisque sauce (new edition)",
        },
        price: "16,85",
      },
      {
        id: "venison-ravioli",
        name: {
          lv: "Brieža gaļas ravioli",
          ru: "Равиоли с олениной",
          en: "Venison Ravioli",
        },
        description: {
          lv: "Ar sēņu asorti aromātiskā trifeļu sviesta mērcē",
          ru: "С грибным ассорти в ароматном соусе из трюфельного масла",
          en: "With mushroom medley in aromatic truffle infused butter sauce",
        },
        price: "16,85",
      },
    ],
  },
  {
    id: "pizza",
    image: "/images/menu/pizza.jpg",
    name: {
      lv: "Svaigi gatavota pica",
      ru: "Домашняя пицца",
      en: "Fresh homemade pizza",
    },
    description: {
      lv: "Svaigi gatavota pica ar krēmīgām mērcēm un sezonas piedevām.",
      ru: "Свежеприготовленная пицца со сливочными соусами и сезонными начинками.",
      en: "Fresh homemade pizza with creamy sauces and seasonal toppings.",
    },
    dishes: [
      {
        id: "pizza-burrata",
        name: {
          lv: "Krēmīga burrata un garda tomātu mērce",
          ru: "Сливочная буррата и вкусный томатный соус",
          en: "Creamy Burrata And Delicious Tomato Sauce",
        },
        description: {
          lv: "Neapoles tomātu mērce ar olīvu, kaperogu un saulē kaltētu tomātu tapenādi un priežu riekstiem",
          ru: "Неаполитанский томатный соус с тапенадой из оливок, каперсов и вяленых томатов и кедровыми орехами",
          en: "Neapolitan tomato sauce with olive, caperberry and sun-dried tomato tapenade & pine nuts",
        },
        price: "15,65",
      },
      {
        id: "pizza-truffle-cheese",
        name: {
          lv: "Krēmīga trifeļu salsa un izcila jauna itāļu siera mērce",
          ru: "Сливочная трюфельная сальса и превосходный соус из новых итальянских сыров",
          en: "Creamy Truffle Salsa & Excellent New Italian Cheese Sauce",
        },
        description: {
          lv: "Gards aitas piena truffado, parmigiano reggiano, krēmīgs Alpu taleggio, gorgonzola dolce (jaunums)",
          ru: "Вкусный трюфельный сыр из овечьего молока, пармиджано реджано, сливочный альпийский таледжо, горгонзола дольче (новинка)",
          en: "Delicious sheep's milk truffado, parmigiano reggiano, creamy alpine taleggio, gorgonzola dolce (new)",
        },
        price: "15,85",
      },
      {
        id: "pizza-mushroom-ragu",
        name: {
          lv: "Sēņu ragū",
          ru: "Грибное рагу",
          en: "Mushroom Ragù",
        },
        description: {
          lv: "Krēmīga trifeļu sviesta un parmezāna mērce ar grauzdētiem lazdu riekstiem",
          ru: "Сливочный соус из трюфельного масла и пармезана с обжаренным фундуком",
          en: "Creamy truffle infused butter & parmesan sauce with toasted hazelnuts",
        },
        price: "15,85",
      },
      {
        id: "pizza-beef-porcini",
        name: {
          lv: "Sulīga liellopa fileja, baravikas un spināti",
          ru: "Сочная говяжья вырезка, белые грибы и шпинат",
          en: "Succulent Fillet Of Beef, Porcini Mushrooms & Spinach",
        },
        description: {
          lv: "Saulē kaltēti tomāti, krēmīga trifeļu sviesta mērce",
          ru: "Вяленые томаты, сливочный соус из трюфельного масла",
          en: "Sun-dried tomatoes, creamy truffle infused butter sauce",
        },
        price: "16,85",
      },
      {
        id: "pizza-beef-cheek",
        name: {
          lv: "Liellopa vaigu un spinātu ragū",
          ru: "Рагу из говяжьих щёк и шпината",
          en: "Beef Cheek & Spinach Ragu",
        },
        description: {
          lv: "Krēmīgā sarkanvīna mērcē ar tomātiem un grauzdētiem priežu riekstiem (jaunums)",
          ru: "В сливочном соусе из красного вина с томатами и обжаренными кедровыми орехами (новинка)",
          en: "In a creamy red wine sauce with tomatoes & toasted pine nuts (new)",
        },
        price: "16,45",
      },
      {
        id: "pizza-tiger-prawns",
        name: {
          lv: "Sulīgas tīģergarneles un spināti / jaunā versija",
          ru: "Сочные тигровые креветки и шпинат / новая версия",
          en: "Juicy Tiger Prawns & Spinach/New Edition",
        },
        description: {
          lv: "Bagātīgs tīģergarneļu bisque, saulē kaltēti tomāti un parmezāna mērce (jaunā versija)",
          ru: "Насыщенный биск из тигровых креветок, вяленые томаты и пармезановый соус (новая версия)",
          en: "Rich tiger prawn bisque, sun-dried tomatoes & parmesan sauce (new edition)",
        },
        price: "16,85",
      },
      {
        id: "pizza-seafood",
        name: {
          lv: "Jūras veltes baltvīna un tomātu mērcē",
          ru: "Морепродукты в соусе из белого вина и томатов",
          en: "Seafood In A White Wine & Tomato Sauce",
        },
        description: {
          lv: "Kraukšķīgas tīģergarneles, ķemmīšgliemenes, calamaretti un melnās mīdijas",
          ru: "Хрустящие тигровые креветки, морские гребешки, каламаретти и чёрные мидии",
          en: "Crispy tiger prawns, ocean scallops, calamaretti & black mussels",
        },
        price: "16,85",
      },
      {
        id: "pizza-amatriciana",
        name: {
          lv: "Amatriciana",
          ru: "Аматричана",
          en: "Amatriciana",
        },
        description: {
          lv: "Žāvēts cūkas vaigs guanciale, viegli pikanta tomātu mērce, pecorino romano siers",
          ru: "Вяленая свиная щека гуанчале, слегка острый томатный соус, сыр пекорино романо",
          en: "Cured pork cheek guanciale, mildly spicy tomato sauce, pecorino romano cheese",
        },
        price: "14,65",
      },
      {
        id: "pizza-carbonara",
        name: {
          lv: "Carbonara",
          ru: "Карбонара",
          en: "Carbonara",
        },
        description: {
          lv: "Žāvēts cūkas vaigs guanciale, brīvās turēšanas olas dzeltenums, pecorino siers un melnie pipari",
          ru: "Вяленая свиная щека гуанчале, желток яйца свободного выгула, сыр пекорино и чёрный перец",
          en: "Cured pork cheek guanciale free range egg yolk, pecorino cheese & black pepper",
        },
        price: "14,65",
      },
      {
        id: "pizza-bolognese",
        name: {
          lv: "Klasiskā Bolognese",
          ru: "Классическая болоньезе",
          en: "Classic Bolognese",
        },
        description: {
          lv: "Garšīga bagātīga liellopa, cūkgaļas, sālītas pancetta, sakņu dārzeņu un sarkanvīna mērce",
          ru: "Насыщенный соус из говядины, свинины, солёной панчетты, корнеплодов и красного вина",
          en: "Flavourful rich beef, pork, salted pancetta, root veg & red wine sauce",
        },
        price: "14,65",
      },
      {
        id: "pizza-lasagne",
        name: {
          lv: "Lazanja",
          ru: "Лазанья",
          en: "Lasagne",
        },
        description: {
          lv: "Zeltaina cepeškrāsnī cepta lazanja ar krēmīgu mocarellu un bolognese mērci",
          ru: "Золотистая запечённая лазанья с тягучей сливочной моцареллой и соусом болоньезе",
          en: "Golden oven baked lasagne oozing with creamy mozzarella & bolognese sauce",
        },
        price: "14,85",
      },
    ],
  },
  {
    id: "classic-pizza",
    image: "/images/menu/classic-pizza.jpg",
    name: { lv: "Pica", ru: "Пицца", en: "Pizza" },
    description: {
      lv: "Klasiskā pica ar tomātu mērci, mocarellu un itāļu piedevām.",
      ru: "Классическая пицца с томатным соусом, моцареллой и итальянскими начинками.",
      en: "Classic pizza with tomato sauce, mozzarella, and Italian toppings.",
    },
    dishes: [
      {
        id: "pizza-francesco",
        name: { lv: "Francesco", ru: "Франческо", en: "Francesco" },
        description: {
          lv: "Grilēta sulīga liellopa fileja, baravikas, balzamiko cipollini, rukola, tomātu mērce, mocarella, parmezāns",
          ru: "Сочная говяжья вырезка на гриле, белые грибы, бальзамический чиполлини, рукола, томатный соус, моцарелла, пармезан",
          en: "Grilled succulent fillet of beef, porcini mushrooms, balsamic cipollini, rocket, tomato sauce, mozzarella, parmesan",
        },
        price: "13,85",
      },
      {
        id: "pizza-salmone",
        name: {
          lv: "Salmone Con Gamberetti",
          ru: "Салмоне кон гамберетти",
          en: "Salmone Con Gamberetti",
        },
        description: {
          lv: "Laša fileja, Grenlandes garneles, krēmīgi spināti, mocarella, parmezāns, tomātu mērce, dilles (jaunums)",
          ru: "Филе лосося, гренландские креветки, шпинат в сливках, моцарелла, пармезан, томатный соус, укроп (новинка)",
          en: "Salmon fillet, greenland prawns, creamed spinach, mozzarella, parmesan, tomato sauce, dill (new)",
        },
        price: "12,85",
      },
      {
        id: "classic-margherita",
        name: { lv: "Margherita", ru: "Маргарита", en: "Margherita" },
        description: {
          lv: "Krēmīga mocarella, tomātu mērce, svaigs baziliks, extra virgin olīveļļas pilieni",
          ru: "Сливочная моцарелла, томатный соус, свежий базилик, капля оливкового масла extra virgin",
          en: "Creamy mozzarella, tomato sauce, fresh basil, drizzle of extra virgin olive oil",
        },
        price: "9,85",
      },
      {
        id: "pizza-salame-milano",
        name: { lv: "Salame Milano", ru: "Салями Милано", en: "Salame Milano" },
        description: {
          lv: "Garda salame milano, mocarella, parmezāns, Sicīlijas tomāti un tomātu mērce",
          ru: "Вкусная салями милано, моцарелла, пармезан, сицилийские томаты и томатный соус",
          en: "Delicious salame milano, mozzarella, parmesan, sicilian tomatoes & tomato sauce",
        },
        price: "11,65",
      },
      {
        id: "classic-pizza-burrata",
        name: { lv: "Burrata", ru: "Буррата", en: "Burrata" },
        description: {
          lv: "Krēmīga burrata, artišoki, Sicīlijas tomāti, parmezāns, tomātu mērce, bazilika pesto",
          ru: "Сливочная буррата, артишоки, сицилийские томаты, пармезан, томатный соус, песто из базилика",
          en: "Creamy burrata, artichokes, sicilian tomatoes, parmesan, tomato sauce, basil pesto",
        },
        price: "14,85",
      },
      {
        id: "pizza-italiana",
        name: { lv: "Italiana", ru: "Итальяна", en: "Italiana" },
        description: {
          lv: "Parmas šķiņķis, bifeļa mocarella, ķiršu tomāti, rukola, grauzdēti priežu rieksti, tomātu mērce",
          ru: "Пармская ветчина, моцарелла из молока буйволицы, черри, рукола, обжаренные кедровые орехи, томатный соус",
          en: "Parma ham, buffalo mozzarella, cherry tomatoes, rocket, toasted pine nuts, tomato sauce",
        },
        price: "13,85",
      },
      {
        id: "pizza-dolce-vita",
        name: { lv: "Dolce Vita", ru: "Дольче вита", en: "Dolce Vita" },
        description: {
          lv: "Baltvīnā vārīts bumbieris, gorgonzola dolce, vīģu ievārījums, mocarella, parmezāns un valrieksti (jaunums)",
          ru: "Груша, припущенная в белом вине, горгонзола дольче, инжирный джем, моцарелла, пармезан и грецкие орехи (новинка)",
          en: "White wine poached pear, gorgonzola dolce, fig jam, mozzarella, parmesan & walnuts (new)",
        },
        price: "11,85",
      },
      {
        id: "pizza-quattro-formaggi",
        name: {
          lv: "Quattro Formaggi",
          ru: "Куатро формаджи",
          en: "Quattro Formaggi",
        },
        description: {
          lv: "Četri izcili itāļu sieri: parmezāns, mocarella, gorgonzola piccante, taleggio",
          ru: "Четыре превосходных итальянских сыра: пармезан, моцарелла, горгонзола пиканте, таледжо",
          en: "Four excellent italian cheeses parmesan, mozzarella, gorgonzola piccante, taleggio",
        },
        price: "11,85",
      },
      {
        id: "classic-diavola",
        name: { lv: "Diavola", ru: "Дьявола", en: "Diavola" },
        description: {
          lv: "Pikanta Sicīlijas salame, provolone piccante, grilēti pipari, balzamiko cipollini, mocarella, Kalamatas olīvas, tomātu mērce (jaunā versija)",
          ru: "Острая сицилийская салями, проволоне пиканте, перцы на гриле, бальзамический чиполлини, моцарелла, оливки каламата, томатный соус (новая версия)",
          en: "Spicy sicilian salame, provolone piccante, grilled peppers, balsamic cipollini, mozzarella, kalamata olives, tomato sauce (new edition)",
        },
        price: "11,85",
      },
      {
        id: "pizza-capricciosa",
        name: { lv: "Capricciosa", ru: "Каприччоза", en: "Capricciosa" },
        description: {
          lv: "Lombardijas vārīts šķiņķis, artišoki, kastaņu sēnes, Kalamatas olīvas, mocarella, parmezāns, tomātu mērce",
          ru: "Ломбардская варёная ветчина, артишоки, каштановые грибы, оливки каламата, моцарелла, пармезан, томатный соус",
          en: "Lombardian cooked ham, artichokes, chestnut mushrooms, kalamata olives, mozarella, parmesan, tomato sauce",
        },
        price: "11,85",
      },
      {
        id: "pizza-ai-fungi",
        name: {
          lv: "Ai Fungi Con Pancetta",
          ru: "Аи фунги кон панчетта",
          en: "Ai Fungi Con Pancetta",
        },
        description: {
          lv: "Ceptas baravikas un jauktas sēnes, sulīga cūkas krūtiņa pancetta, parmezāns, mocarella, tomātu mērce, trifeļu eļļa, pētersīļi (jaunums)",
          ru: "Жареные белые и смешанные грибы, сочная свиная грудинка панчетта, пармезан, моцарелла, томатный соус, трюфельное масло, петрушка (новинка)",
          en: "Fried porcini & mixed mushrooms, succulent pork breast pancetta, parmesan, mozzarella, tomato sauce, truffle oil, parsley (new)",
        },
        price: "11,85",
      },
      {
        id: "pizza-carpaccio",
        name: {
          lv: "Pizza Carpaccio Classico",
          ru: "Пицца карпаччо классико",
          en: "Pizza Carpaccio Classico",
        },
        description: {
          lv: "Vislabākais liellopa karpačo, parmezāns, tomātu mērce, rukola, grauzdēti priežu rieksti, balzamiko, trifeļu eļļas pilieni",
          ru: "Отборное говяжье карпаччо, пармезан, томатный соус, рукола, обжаренные кедровые орехи, бальзамик, капля трюфельного масла",
          en: "The finest beef carpaccio, parmesan, tomato sauce, rocket, toasted pine nuts, balsamic, drizzle of truffle oil",
        },
        price: "13,85",
      },
      {
        id: "pizza-vegeteriana",
        name: {
          lv: "Vegeteriana Caponata",
          ru: "Веджетериана капоната",
          en: "Vegeteriana Caponata",
        },
        description: {
          lv: "Cepti baklažāni, pipari, kaperi un olīvas, mocarella, parmezāns, tomātu mērce, bazilika pesto",
          ru: "Жареные баклажаны, перцы, каперсы и оливки, моцарелла, пармезан, томатный соус, песто из базилика",
          en: "Fried aubergine, peppers, capers & olives, mozzarella, parmesan, tomato sauce, basil pesto",
        },
        price: "11,85",
      },
      {
        id: "pizza-tonno",
        name: { lv: "Tonno Nicoise", ru: "Тонно нисуаз", en: "Tonno Nicoise" },
        description: {
          lv: "Dzeltenā tunzivs, artišoki, paprika, zeltaini cepeškrāsnī cepti sīpoli, olīvu tapenāde mocarella, tomātu mērce",
          ru: "Желтопёрый тунец, артишоки, болгарский перец, золотистый запечённый лук, оливковая тапенада моцарелла, томатный соус",
          en: "Yellowfin tuna, artichokes, bell peppers, golden oven roasted onions, olive tapenade mozzarella, tomato sauce",
        },
        price: "13,85",
      },
      {
        id: "pizza-frutti-di-mare",
        name: {
          lv: "Frutti Di Mare",
          ru: "Фрутти ди маре",
          en: "Frutti Di Mare",
        },
        description: {
          lv: "Kraukšķīgas tīģergarneles, garneles, astoņkājis, calamaretti, melnās mīdijas, olīvas, kaperogas, tomātu mērce",
          ru: "Хрустящие тигровые креветки, креветки, осьминог, каламаретти, чёрные мидии, оливки, каперсы, томатный соус",
          en: "Crispy tiger prawns, prawns, octopus, calamaretti, black mussels, olives, caperberries, tomato sauce",
        },
        price: "12,85",
      },
    ],
  },
  {
    id: "risotto",
    image: "/images/menu/risotto.jpg",
    name: { lv: "Risoto", ru: "Ризотто", en: "Risotto" },
    description: {
      lv: "Krēmīgs risoto ar jūras veltēm, sēnēm un citrusiem.",
      ru: "Кремовое ризотто с морепродуктами, грибами и цитрусами.",
      en: "Creamy risotto with seafood, mushrooms, and citrus.",
    },
    dishes: [
      {
        id: "tiger-prawn-citrus-risotto",
        name: {
          lv: "Tīģergarneļu un citrusaugļu risoto",
          ru: "Ризотто с тигровыми креветками и цитрусовыми",
          en: "Tiger Prawn & Citrus Risotto",
        },
        description: {
          lv: "Tīģergarneļu astes, spināti, krēmīgs maskarpone, apelsīna, laima un citrona sula un miziņa (jaunums)",
          ru: "Хвосты тигровых креветок, шпинат, сливочный маскарпоне, сок и цедра апельсина, лайма и лимона (новинка)",
          en: "Tiger prawn tails, spinach, creamy mascarpone, orange, lime, and lemon juice & zest (new)",
        },
        price: "16,85",
      },
      {
        id: "porcini-spinach-risotto",
        name: {
          lv: "Baraviku, jauno spinātu un Gorgozola Dolce risoto",
          ru: "Ризотто с белыми грибами, молодым шпинатом и горгозола дольче",
          en: "Porcini Mushroom, Baby Spinach & Gorgozola Dolce Risotto",
        },
        description: {
          lv: "Grauzdēti valrieksti un trifeļu sviests",
          ru: "Обжаренный грецкий орех и трюфельное сливочное масло",
          en: "Toasted walnut & truffle butter",
        },
        price: "16,85",
      },
      {
        id: "seafood-risotto",
        name: {
          lv: "Jūras velšu risoto ar tīģergarneļu bisque",
          ru: "Ризотто из морепродуктов с биском из тигровых креветок",
          en: "Seafood Risotto With Tiger Prawn Bisque",
        },
        description: {
          lv: "Kraukšķīgas tīģergarneles, ķemmīšgliemenes, calamaretti un melnās mīdijas",
          ru: "Хрустящие тигровые креветки, морские гребешки, каламаретти и чёрные мидии",
          en: "Crispy tiger prawns, ocean scallops, calamaretti & black mussels",
        },
        price: "16,85",
      },
    ],
  },
  {
    id: "meat",
    image: "/images/menu/meat.jpg",
    name: {
      lv: "Gaļas ēdieni",
      ru: "Мясные блюда",
      en: "Meat",
    },
    description: {
      lv: "Vistas fileja, teļa gaļa, jērs un liellopa steiki ar itāļu mērcēm.",
      ru: "Филе курицы, телятина, баранина и говяжьи стейки с итальянскими соусами.",
      en: "Chicken fillet, veal, lamb, and beef steaks with Italian sauces.",
    },
    dishes: [
      {
        id: "corn-fed-chicken",
        name: {
          lv: "Kukurūzas barības vistas fileja",
          ru: "Филе курицы на кукурузном откорме",
          en: "Corn-Fed Chicken Fillet",
        },
        description: {
          lv: "Ar biezu saldi pikantu tomātu mērci, kazas sieru, olīvu tapenādi un piparmētru pesto",
          ru: "С густым сладко-острым томатным соусом, козьим сыром, оливковой тапенадой и мятным песто",
          en: "With thick sweet & spicy tomato sauce, goat cheese, olive tapenade and mint pesto",
        },
        price: "14,85",
      },
      {
        id: "cotoletta-milanese",
        name: {
          lv: "Cotoletta alla milanese",
          ru: "Котолетта по-милански",
          en: "Cotoletta Alla Milanese",
        },
        description: {
          lv: "Sulīga teļa gaļa kraukšķīgā rīvmaizes un parmezāna panējumā ar Sicīlijas tomātiem, šalotēm un balzamiko",
          ru: "Сочная телятина в хрустящей панировке из сухарей и пармезана с сицилийскими томатами, шалотом и бальзамико",
          en: "Succulent veal in crispy breadcrumb & parmesan coating with sicilian tomatoes, shallots & balsamic",
        },
        price: "22,65",
      },
      {
        id: "lamb-cutlet",
        name: {
          lv: "Jēra karbonāde",
          ru: "Баранья котлета",
          en: "Lamb Cutlet",
        },
        description: {
          lv: "Ar biezu saldi pikantu tomātu mērci, kazas sieru, olīvu tapenādi un piparmētru pesto",
          ru: "С густым сладко-острым томатным соусом, козьим сыром, оливковой тапенадой и мятным песто",
          en: "With thick sweet & spicy tomato sauce, goat cheese, olive tapenade and mint pesto",
        },
        price: "22,85",
      },
      {
        id: "beef-cheek",
        name: {
          lv: "Liellopa vaigs, sautēts sarkanvīnā",
          ru: "Говяжья щека, тушёная в красном вине",
          en: "Beef Cheek Braised In Red Wine",
        },
        description: {
          lv: "Ar ceptiem sakņu dārzeņiem, kāpostu kale, kartupeļu un parmezāna biezeni",
          ru: "С жареными корнеплодами, кейлом, пюре из картофеля и пармезана",
          en: "With fried root vegetables, kale, potato & parmesan puree",
        },
        price: "22,65",
      },
      {
        id: "beef-fillet-medallions",
        name: {
          lv: "Liellopa filejas steika medaljoni",
          ru: "Медальоны из стейка говяжьей вырезки",
          en: "Medallions Of Beef Fillet Steak",
        },
        description: {
          lv: "Ar krēmīgu baraviku un trifeļu sviesta mērci",
          ru: "С кремовым соусом из белых грибов и трюфельного масла",
          en: "With creamy porcini mushroom & truffle infused butter sauce",
        },
        price: "21,65",
      },
      {
        id: "entrecote",
        name: {
          lv: "Liellopa entrecote steiks",
          ru: "Стейк антрекот",
          en: "Beef Entrecote Steak",
        },
        description: {
          lv: "300 g premium entrecote, Chianti un rozmarīna mērce",
          ru: "300 г премиальный антрекот, соус кьянти и розмарин",
          en: "300g premium entrecote, chianti & rosemary sauce",
        },
        price: "34,85",
      },
    ],
  },
  {
    id: "fish-seafood",
    image: "/images/menu/fish-seafood.jpg",
    name: {
      lv: "Zivis un jūras veltes",
      ru: "Рыба и морепродукты",
      en: "Fish & Seafood",
    },
    description: {
      lv: "Grilētas zivis un jūras veltes ar tomātu, pesto un sviesta mērcēm.",
      ru: "Рыба и морепродукты на гриле с томатными, песто и сливочными соусами.",
      en: "Grilled fish and seafood with tomato, pesto, and butter sauces.",
    },
    dishes: [
      {
        id: "grilled-calamaretti",
        name: {
          lv: "Grilēti calamaretti",
          ru: "Каламаретти на гриле",
          en: "Grilled Calamaretti",
        },
        description: {
          lv: "Ar biezu saldi pikantu tomātu mērci, kazas sieru, olīvu tapenādi un piparmētru pesto",
          ru: "С густым сладко-острым томатным соусом, козьим сыром, оливковой тапенадой и мятным песто",
          en: "With thick sweet & spicy tomato sauce, goat cheese, olive tapenade and mint pesto",
        },
        price: "16,85",
      },
      {
        id: "grilled-sea-bass",
        name: {
          lv: "Grilēta Vidusjūras asara fileja",
          ru: "Филе средиземноморского сибаса на гриле",
          en: "Grilled Mediterranean Sea Bass Fillet",
        },
        description: {
          lv: "Ar tomātu buljona mērci, olīvām, garšaugiem un kaperogām",
          ru: "С соусом из томатного бульона, оливками, травами и каперсами",
          en: "With tomato bouillon sauce, olives, herbs & caperberries",
        },
        price: "18,85",
      },
      {
        id: "sicilian-sea-bass-mussels",
        name: {
          lv: "Asara filejas un mīdijas Sicīlijas gaumē",
          ru: "Филе сибаса и мидии по-сицилийски",
          en: "Sicilian-Style Sea Bass Fillets & Mussels",
        },
        description: {
          lv: "Cepeškrāsnī sautētas asara filejas baltvīna un tomātu buljonā ar mīdijām, olīvām, kaperogām un Sicīlijas tomātiem (jaunums)",
          ru: "Филе сибаса, припущенное в духовке в бульоне из белого вина и томатов, с мидиями, оливками, каперсами и сицилийскими томатами (новинка)",
          en: "Oven poached sea bass fillets in white wine & tomato broth with mussels, olives, caperberries & sicilian tomatoes (new)",
        },
        price: "21,65",
      },
      {
        id: "tuna-fillet",
        name: {
          lv: "Tuncis",
          ru: "Тунец",
          en: "Tuna",
        },
        description: {
          lv: "Sulīga dzeltenās tunzivs fileja ar tomātu, garšaugu un kaperu buljona mērci",
          ru: "Сочное филе желтопёрого тунца с соусом из томатного бульона с травами и каперсами",
          en: "Succulent fillet of yellowfin tuna with tomato, herb & caper bouillon sauce",
        },
        price: "19,85",
      },
      {
        id: "turbot-tiger-prawns",
        name: {
          lv: "Paltusa fileja un tīģergarneles",
          ru: "Филе тюрбо и тигровые креветки",
          en: "Fillet Of Turbot And Tiger Prawns",
        },
        description: {
          lv: "Cepeškrāsnī cepta ar tomātiem, garšaugu un parmezāna rīvmaizi, sparģeļiem, saldo kartupeļu biezeni un holandiešu mērci",
          ru: "Запечённые с томатами, панировкой из трав и пармезана, спаржей, пюре из батата и голландским соусом",
          en: "Oven baked with tomatoes, herb & parmesan breadcrumbs, asparagus, sweet potato purée and hollandaise sauce",
        },
        price: "22,85",
      },
      {
        id: "octopus",
        name: {
          lv: "Astoņkājis",
          ru: "Осьминог",
          en: "Octopus",
        },
        description: {
          lv: "Ar biezu saldi pikantu tomātu mērci, kazas sieru, olīvu tapenādi un piparmētru pesto",
          ru: "С густым сладко-острым томатным соусом, козьим сыром, оливковой тапенадой и мятным песто",
          en: "With thick sweet & spicy tomato sauce, goat cheese, olive tapenade and mint pesto",
        },
        price: "23,65",
      },
      {
        id: "tiger-prawns",
        name: {
          lv: "Tīģergarneles",
          ru: "Тигровые креветки",
          en: "Tiger Prawns",
        },
        description: {
          lv: "Grilētas tīģergarneles ar saulē kaltētu mandeļu humusu, kazas sieru un piparmētru pesto",
          ru: "Тигровые креветки на гриле с хумусом из вяленого миндаля, козьим сыром и мятным песто",
          en: "Grilled tiger prawns with sun-dried almond hummus, goat cheese & mint pesto",
        },
        price: "19,65",
      },
      {
        id: "seafood-mixed-grill",
        name: {
          lv: "Jūras velšu grill plate",
          ru: "Ассорти морепродуктов на гриле",
          en: "Seafood Mixed Grill",
        },
        description: {
          lv: "Tīģergarneles, astoņkājis, calamaretti ar biezu saldi pikantu tomātu mērci, kazas sieru, olīvu tapenādi un piparmētru pesto",
          ru: "Тигровые креветки, осьминог, каламаретти с густым сладко-острым томатным соусом, козьим сыром, оливковой тапенадой и мятным песто",
          en: "Tiger prawns, octopus, calamaretti with thick sweet & spicy tomato sauce, goat cheese, olive tapenade and mint pesto",
        },
        price: "23,65",
      },
    ],
  },
  {
    id: "desserts",
    image: "/images/menu/desserts.jpg",
    name: { lv: "Deserti", ru: "Десерты", en: "Desserts" },
    description: {
      lv: "Itāļu deserti: tiramisu, panna cotta, saldējums un siltais fondants.",
      ru: "Итальянские десерты: тирамису, панна-котта, мороженое и тёплый фондан.",
      en: "Italian desserts: tiramisu, panna cotta, ice cream, and warm fondant.",
    },
    dishes: [
      {
        id: "one-scoop",
        name: {
          lv: "Viena bumbiņa",
          ru: "Один шарик",
          en: "One Scoop",
        },
        description: {
          lv: "Marcipāna kūka, zemenes, grauzdēti pistāciju rieksti, vaniļa, šokolāde, skābais krējums, crème brûlée, Florian kafija",
          ru: "Марципановый торт, клубника, обжаренные фисташки, ваниль, шоколад, сметана, крем-брюле, кофе флориан",
          en: "Marzipan cake, strawberry, toasted pistachio nuts, vanilla, chocolate, sour cream, crème brûlée, florian coffee",
        },
        price: "2,65",
      },
      {
        id: "profiteroles",
        name: {
          lv: "Profiteroles ar maskarpones un vaniļas krēmu, šokolādes mērci",
          ru: "Профитроли с кремом из маскарпоне и ванили, шоколадным соусом",
          en: "Profiteroles With Mascarpone & Vanilla Cream, Chocolate Sauce",
        },
        description: {
          lv: "Ar aveņu un marakujas kūlī, grauzdētām pistācijām (jaunums)",
          ru: "С кули из малины и маракуйи, обжаренными фисташками (новинка)",
          en: "With raspberry & passion fruit coulis, roasted pistachios (new)",
        },
        price: "6,85",
      },
      {
        id: "tiramisu-royale",
        name: {
          lv: "Tiramisū Royale",
          ru: "Тирамису Рояль",
          en: "Tiramisu Royale",
        },
        description: {
          lv: "Bagātināts ar rīvētas šokolādes kārtām",
          ru: "Со слоями тёртого шоколада",
          en: "Enriched with layers of grated chocolate",
        },
        price: "6,85",
      },
      {
        id: "vanilla-panna-cotta",
        name: {
          lv: "Krēmīga vaniļas panna cotta ar zemenēm sīrupā",
          ru: "Сливочная ванильная панна-котта с клубникой в сиропе",
          en: "Creamy Vanilla Panna Cotta With Strawberries In Syrup",
        },
        description: {
          lv: "Bagātināta ar kraukšķīgu bezē un apelsīnu liķieri",
          ru: "С хрустящей меренгой и апельсиновым ликёром",
          en: "Enriched with crunchy meringue & orange liqueur",
        },
        price: "6,85",
      },
      {
        id: "baked-pear",
        name: {
          lv: "Cepts bumbieris ar skābā krējuma dželato",
          ru: "Запечённая груша с джелато из сметаны",
          en: "Baked Pear With Sour Cream Gelato",
        },
        description: {
          lv: "Pildīts ar datelēm, vīģēm, žāvētiem augļiem un riekstiem",
          ru: "С начинкой из фиников, инжира, сухофруктов и орехов",
          en: "Stuffed with dates, figs, dried fruits & nuts",
        },
        price: "6,85",
      },
      {
        id: "lemon-cheesecake",
        name: {
          lv: "Citronu siera kūka",
          ru: "Лимонный чизкейк",
          en: "Lemon Cheesecake",
        },
        description: {
          lv: "Krēmīga citronu siera kūka ar zemenēm sīrupā un mandeļu drupačām",
          ru: "Сливочный лимонный чизкейк с клубникой в сиропе и миндальной крошкой",
          en: "Creamy lemon cheesecake with strawberries in syrup, almond crumbs",
        },
        price: "6,85",
      },
      {
        id: "pavlova",
        name: {
          lv: "Pavlova ar maskarpones un vaniļas krēmu",
          ru: "Павлова с кремом из маскарпоне и ванили",
          en: "Pavlova With Mascarpone & Vanilla Cream",
        },
        description: {
          lv: "Mīksta bezē ar ogām sīrupā un apelsīnu liķiera pilienu",
          ru: "Мягкая меренга с ягодами в сиропе и каплей апельсинового ликёра",
          en: "Soft meringue with berries in syrup, drizzle of an orange liqueur",
        },
        price: "6,85",
      },
      {
        id: "chocolate-fondant",
        name: {
          lv: "Karstais šokolādes fondants",
          ru: "Горячий шоколадный фондан",
          en: "Hot Chocolate Fondant",
        },
        description: {
          lv: "Ar vaniļas dželato, ogām sīrupā un aveņu mērci",
          ru: "С ванильным джелато, ягодами в сиропе и малиновым соусом",
          en: "With vanilla gelato, berries in syrup & raspberry sauce",
        },
        price: "6,85",
      },
    ],
  },
  {
    id: "kids-menu",
    image: "/images/menu/kids-menu.jpg",
    name: {
      lv: "Bērnu ēdienkarte",
      ru: "Детское меню",
      en: "Kids Menu",
    },
    description: {
      lv: "Vienkārši un gardi ēdieni bērniem: zupa, pasta, vistas fileja un saldējums.",
      ru: "Простые и вкусные блюда для детей: суп, паста, филе курицы и мороженое.",
      en: "Simple, tasty dishes for children: soup, pasta, chicken fillet, and ice cream.",
    },
    dishes: [
      {
        id: "kids-chicken-soup",
        name: {
          lv: "Garda vistas un dārzeņu zupa",
          ru: "Вкусный куриный суп с овощами",
          en: "Yummy Chicken & Vegetable Soup",
        },
        description: {
          lv: "Ar mājas pastu",
          ru: "С домашней пастой",
          en: "With homemade pasta",
        },
        price: "2,85",
      },
      {
        id: "kids-pasta",
        name: {
          lv: "Pasta spaghetti vai trecce",
          ru: "Паста спагетти или тречче",
          en: "Pasta Spaghetti Or Trecce",
        },
        description: {
          lv: "Ar mājas tomātu mērci un parmezānu, ar trīs sieru mērci, ar kukurūzas barības vistu krēmīgā mērcē, ar maltās gaļas un tomātu boloņas mērci, ar sviesta buljonu un parmezānu",
          ru: "С домашним томатным соусом и пармезаном, с соусом из трёх сыров, с курицей на кукурузном откорме в сливочном соусе, с соусом болоньезе из фарша и томатов, с масляным бульоном и пармезаном",
          en: "With homemade tomato sauce & parmesan with three-cheese sauce with corn-fed chicken in creamy sauce with ground meat & tomato bolognese sauce with butter broth & parmesan",
        },
        price: "3,45",
      },
      {
        id: "kids-chicken-fillet",
        name: {
          lv: "Cepeškrāsnī cepta vistas fileja",
          ru: "Запечённое филе курицы",
          en: "Oven Baked Chicken Fillet",
        },
        description: {
          lv: "Ar kartupeļu biezeni, gurķiem, tomātiem un krējuma mērci",
          ru: "С картофельным пюре, огурцами, томатами и сливочным соусом",
          en: "With mashed potatoes, cucumbers, tomato and cream sauce",
        },
        price: "4,85",
      },
      {
        id: "kids-lasagne",
        name: {
          lv: "Lazanja",
          ru: "Лазанья",
          en: "Lasagne",
        },
        description: {
          lv: "Garda un zeltaina cepeškrāsnī cepta lazanja ar siera kraukšķi",
          ru: "Вкусная золотистая запечённая лазанья с сырной корочкой",
          en: "Delicious and golden oven-baked lasagne with a cheese crisp",
        },
        price: "4,85",
      },
      {
        id: "kids-sweet-potato-fries",
        name: {
          lv: "Saldo kartupeļu frī",
          ru: "Картофель фри из батата",
          en: "Sweet Potato Fries",
        },
        price: "3,55",
      },
      {
        id: "kids-fries",
        name: {
          lv: "Frī kartupeļi",
          ru: "Картофель фри",
          en: "Fries",
        },
        description: {
          lv: "Tomātu mērce vai mājas majonēze",
          ru: "Томатный соус или домашний майонез",
          en: "Tomato sauce or homemade mayo",
        },
        price: "2,85",
      },
      {
        id: "kids-ice-cream",
        name: {
          lv: "Mājas itāļu saldējums",
          ru: "Домашнее итальянское мороженое",
          en: "Homemade Italian Ice Cream",
        },
        description: {
          lv: "Zemenes, karameļu krēms, šokolāde, lazdu rieksti, vaniļa. Viena bumbiņa",
          ru: "Клубника, карамельный крем, шоколад, фундук, ваниль. Один шарик",
          en: "Strawberry, caramel cream, chocolate, hazelnut, vanilla. One scoop",
        },
        price: "2,65",
      },
      {
        id: "kids-strawberry-cocktail",
        name: {
          lv: "Zemeņu, banānu un saldējuma kokteilis",
          ru: "Коктейль из клубники, банана и мороженого",
          en: "Strawberry, Banana & Ice Cream Cocktail",
        },
        description: {
          lv: "Ar rīvētu šokolādi",
          ru: "С тёртым шоколадом",
          en: "With grated chocolate",
        },
        price: "3,95",
      },
      {
        id: "kids-babyccino",
        name: {
          lv: "Babyccino un zefīrs",
          ru: "Бэбичино и маршмеллоу",
          en: "Babyccino & Marshmallow",
        },
        description: {
          lv: "Putots piens, kakao, karameļu šokolādes cepumi",
          ru: "Вспененное молоко, какао, карамельно-шоколадное печенье",
          en: "Frothed milk, cocoa, caramel chocolate biscuits",
        },
        price: "2,45",
      },
    ],
  },
];

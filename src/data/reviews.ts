import type { LocalizedText } from "./restaurant";

export type Review = {
  id: string;
  rating: 5;
  period: LocalizedText;
  check: LocalizedText;
  text: LocalizedText;
};

export const reviews: Review[] = [
  {
    id: "review-1",
    rating: 5,
    period: {
      lv: "Pirms nedēļas",
      ru: "Неделю назад",
      en: "A week ago",
    },
    check: {
      lv: "30–35 €",
      ru: "30–35 €",
      en: "€30–35",
    },
    text: {
      lv: "Viena no labākajām virtuvēm un bāriem Rīgā. Personāls ir uzmanīgs, un cenas ir zemākas nekā daudzos citos rajonos. Ir liela bērnu istaba, un ēdienkartē ir arī steiki — lieliska vieta gan vakariņām, gan ģimenes vizītei.",
      ru: "Одна из лучших кухонь и бар в Риге. Персонал внимательный, а цены ниже, чем во многих других районах. Есть большая детская комната, и в меню есть стейки — отличное место и для ужина, и для визита с семьёй.",
      en: "One of the best kitchens and bars in Riga. The staff are attentive, and prices are lower than in many other districts. There is a large kids’ room, and the menu includes steaks — a lovely place for dinner or a family visit.",
    },
  },
  {
    id: "review-2",
    rating: 5,
    period: {
      lv: "Pirms 7 mēnešiem",
      ru: "7 месяцев назад",
      en: "7 months ago",
    },
    check: {
      lv: "50 €+",
      ru: "50 €+",
      en: "€50+",
    },
    text: {
      lv: "Mājīgs restorāns ar patīkamu mūziku. Personāls ir uzmanīgs un vienmēr gatavs palīdzēt. Porcijas ir labas: garšīgi bija gan gaļa, gan zivis, gan piedevas, dārzeņi, dzērieni un deserti.",
      ru: "Уютный ресторан с приятной музыкой. Персонал внимательный и всегда готов помочь. Порции хорошие: вкусно было всё — мясо, рыба, гарниры, овощи, напитки и десерты.",
      en: "A cozy restaurant with pleasant music. The staff are attentive and always ready to help. Portions are generous: the meat, fish, sides, vegetables, drinks, and desserts were all delicious.",
    },
  },
  {
    id: "review-3",
    rating: 5,
    period: {
      lv: "Pirms gada",
      ru: "Год назад",
      en: "A year ago",
    },
    check: {
      lv: "35–40 €",
      ru: "35–40 €",
      en: "€35–40",
    },
    text: {
      lv: "Spēcīgi iespaidi: jūtama katra ēdiena garša, pat olīvu. Zāle ir plaša un tīra, un cenas un kvalitātes attiecība ir ļoti laba.",
      ru: "Сильные впечатления: чувствуется вкус каждого блюда, включая оливки. В зале просторно и чисто, соотношение цены и качества очень хорошее.",
      en: "A strong impression: every dish has a clear flavour, including the olives. The dining room is spacious and clean, and the price-to-quality ratio is very good.",
    },
  },
];

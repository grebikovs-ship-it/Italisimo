export type Locale = "lv" | "ru" | "en";

export const LOCALES: Locale[] = ["lv", "ru", "en"];

export const DEFAULT_LOCALE: Locale = "lv";

export type LocalizedText = Record<Locale, string>;

export const TABLEIN_WIDGET_URL =
  "https://widget.tablein.com/widget/italissimo?hideWidgetAccent=true&hideWidgetFooter=true&hideWidgetHeader=true&isEmbedded=true";

export const TABLEIN_FALLBACK_URL = "https://widget.tablein.com/widget/italissimo";

export const restaurant = {
  name: "Italissimo",
  address: "Baznīcas iela 27-29, Centra rajons, Rīga, LV-1010",
  phoneDisplay: "+371 26 564 867",
  phoneHref: "tel:+37126564867",
  whatsappHref: "https://wa.me/37126564867",
  facebookHref: "https://m.facebook.com/Restaurant.Italissimo/",
  email: "info@italissimo.lv",
  emailHref: "mailto:info@italissimo.lv",
  mapsHref:
    "https://maps.google.com/?q=Bazn%C4%ABcas+iela+27-29,+Centra+rajons,+R%C4%ABga,+LV-1010",
  googleReviewsHref:
    "https://www.google.com/maps/search/?api=1&query=Italissimo%2C%20Bazn%C4%ABcas%20iela%2027-29%2C%20R%C4%ABga",
  mapsDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Bazn%C4%ABcas+iela+27-29%2C+R%C4%ABga",
  wazeHref:
    "https://waze.com/ul?q=Bazn%C4%ABcas%20iela%2027-29%2C%20R%C4%ABga&navigate=yes",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=Bazn%C4%ABcas%20iela%2027-29%2C%20R%C4%ABga&z=16&output=embed",
  mapQuery: "Baznīcas iela 27-29, Rīga",
  rating: 4.8,
  reviewCount: 3431,
  averageCheck: "20–45 €",
  hours: {
    daily: "12:00–23:00",
    confirmed: false,
  },
  bookingConfirmed: false,
  images: {
    hero: "/images/hero.jpg",
    interior: "/images/interior.jpg",
    dish: "/images/dish.jpg",
  },
  concept: {
    lv: "Restorāns Italissimo ir burvīga un kaislīga itāļu virtuve, kas atrodas Rīgas sirdī. Šī ir vieta, kur jūs varat iegrimt itāļu ēdienu pasaulē un izbaudīt itāļu virtuves garšas nianses. Šeit pavāri savu mīlestību un aizraušanos par itāļu virtuvi pārvērš skaistos un garšīgos ēdienos, kas pārsteidz jūsu gaumes kārpiņas.",
    ru: "Ресторан Italissimo — это обаятельная и страстная итальянская кухня в самом сердце Риги. Место, где можно погрузиться в мир итальянских блюд и прочувствовать тонкости вкуса. Здесь повара превращают любовь к итальянской кухне в красивые, насыщенные блюда, которые удивляют с первого кусочка.",
    en: "Italissimo is a charming, passionate Italian restaurant in the heart of Riga — a place to immerse yourself in Italian dining and savor every nuance of flavor, where chefs turn their craft into dishes that surprise the palate.",
  } satisfies LocalizedText,
  bookingPolicy: {
    lv: "Galds tiek rezervēts uz 2 stundām. Lai pagarinātu viesošanos vai uzdotu jautājumus, zvaniet +371 26 564 867 vai rakstiet uz info@italissimo.lv.",
    ru: "Стол резервируется на 2 часа. Для продления визита или вопросов звоните +371 26 564 867 или пишите на info@italissimo.lv.",
    en: "The table is reserved for 2 hours. To extend your visit or ask a question, call +371 26 564 867 or write to info@italissimo.lv.",
  } satisfies LocalizedText,
  hoursNote: {
    lv: "Svētku dienās darba laiks var mainīties.",
    ru: "В праздничные дни часы работы могут меняться.",
    en: "Hours may change on public holidays.",
  } satisfies LocalizedText,
} as const;

export function getTableinWidgetUrl(locale: Locale) {
  return `${TABLEIN_WIDGET_URL}&language=${locale}`;
}

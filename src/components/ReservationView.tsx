"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import {
  TABLEIN_FALLBACK_URL,
  getTableinWidgetUrl,
  restaurant,
} from "@/data/restaurant";

export function ReservationView() {
  const { locale } = useLanguage();
  const widgetUrl = getTableinWidgetUrl(locale);

  return (
    <div className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.24em] text-gold">
          {t(ui.reservation.kicker, locale)}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          {t(ui.reservation.title, locale)}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-ink/75">
          {t(ui.reservation.intro, locale)}
        </p>

        <section className="mt-10 overflow-hidden rounded-[2rem] border border-gold/30 bg-card">
          <div className="border-b border-gold/20 px-6 py-4">
            <h2 className="font-serif text-2xl">
              {t(ui.reservation.widgetTitle, locale)}
            </h2>
          </div>
          <iframe
            title={t(ui.reservation.widgetTitle, locale)}
            src={widgetUrl}
            className="h-[760px] w-full bg-cream"
            loading="lazy"
          />
        </section>

        <section className="mt-8 rounded-[2rem] border border-gold/30 bg-card-alt p-5 sm:p-8">
          <h2 className="font-serif text-3xl">
            {t(ui.reservation.policyTitle, locale)}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink/80">
            {t(restaurant.bookingPolicy, locale)}
          </p>
        </section>

        <section className="mt-8 rounded-[2rem] border border-gold/30 bg-card p-5 sm:p-8">
          <h2 className="font-serif text-3xl">
            {t(ui.reservation.fallbackTitle, locale)}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink/75">
            {t(ui.reservation.fallbackText, locale)}
          </p>
          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
            <a
              href={TABLEIN_FALLBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {t(ui.cta.openTablein, locale)}
            </a>
            <a
              href={restaurant.phoneHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {restaurant.phoneDisplay}
            </a>
            <a
              href={restaurant.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              WhatsApp
            </a>
            <a
              href={restaurant.emailHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {restaurant.email}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

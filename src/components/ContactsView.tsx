"use client";

import { LocationCard } from "@/components/LocationCard";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { restaurant } from "@/data/restaurant";

export function ContactsView() {
  const { locale } = useLanguage();

  return (
    <div className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.24em] text-gold">
          {t(ui.contacts.kicker, locale)}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          {t(ui.contacts.pageTitle, locale)}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-ink/75">
          {t(ui.contacts.pageIntro, locale)}
        </p>
        <div className="mt-10">
          <LocationCard />
        </div>
        {restaurant.bookingConfirmed ? (
          <p className="mt-8 text-sm leading-7 text-ink/70">
            {t(restaurant.bookingPolicy, locale)}
          </p>
        ) : null}
      </div>
    </div>
  );
}

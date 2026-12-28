"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="mt-auto border-t border-gold/30 bg-card-alt">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-serif text-3xl">{restaurant.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-7 text-ink/75">
            {t(ui.footer.tagline, locale)}
          </p>
        </div>
        <div className="space-y-2 text-sm leading-7 text-ink/80">
          <p>{restaurant.address}</p>
          <p>
            <a href={restaurant.phoneHref} className="hover:text-accent">
              {restaurant.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={restaurant.emailHref} className="hover:text-accent">
              {restaurant.email}
            </a>
          </p>
          <p>
            {restaurant.hours.confirmed
              ? `${t(ui.contacts.daily, locale)} ${restaurant.hours.daily}`
              : t(ui.contacts.hoursPending, locale)}
          </p>
          {restaurant.hours.confirmed ? (
            <p className="text-ink/60">{t(restaurant.hoursNote, locale)}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <Link href="/menu" className="hover:text-accent">
            {t(ui.nav.menu, locale)}
          </Link>
          <Link href="/contacts" className="hover:text-accent">
            {t(ui.nav.contacts, locale)}
          </Link>
          <Link href="/reservation" className="hover:text-accent">
            {t(ui.nav.reservation, locale)}
          </Link>
          <Link href="/privacy" className="hover:text-accent">
            {t(ui.nav.privacy, locale)}
          </Link>
          <a
            href={restaurant.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            Facebook
          </a>
          <a
            href={restaurant.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="gold-line" />
      <p className="px-5 py-5 text-center text-xs tracking-wide text-ink/55">
        © {restaurant.name}. {t(ui.footer.rights, locale)}
      </p>
    </footer>
  );
}

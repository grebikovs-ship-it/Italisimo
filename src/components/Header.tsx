"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { LOCALES, restaurant, type Locale } from "@/data/restaurant";

const links = [
  { href: "/", key: "home" as const, hash: false },
  { href: "/#about", key: "about" as const, hash: true },
  { href: "/menu", key: "menu" as const, hash: false },
  { href: "/#atmosphere", key: "atmosphere" as const, hash: true },
  { href: "/#reviews", key: "reviews" as const, hash: true },
  { href: "/contacts", key: "contacts" as const, hash: false },
];

export function Header() {
  const { locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link
          href="/"
          className="font-serif text-2xl tracking-wide text-ink transition-colors hover:text-accent sm:text-3xl"
          onClick={() => setOpen(false)}
        >
          {restaurant.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const active = !link.hash && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors hover:text-accent ${
                  active ? "text-accent" : "text-ink/80"
                }`}
              >
                {t(ui.nav[link.key], locale)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitch locale={locale} onChange={setLocale} />
          <Link
            href="/reservation"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            {t(ui.cta.book, locale)}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitch locale={locale} onChange={setLocale} />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/50 px-3 py-2 text-sm"
            aria-expanded={open}
            aria-label={open ? t(ui.cta.menuClose, locale) : t(ui.cta.menuOpen, locale)}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-gold/20 bg-cream px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base text-ink"
                onClick={() => setOpen(false)}
              >
                {t(ui.nav[link.key], locale)}
              </Link>
            ))}
            <Link
              href="/reservation"
              className="text-base text-accent"
              onClick={() => setOpen(false)}
            >
              {t(ui.nav.reservation, locale)}
            </Link>
          </nav>
          <div className="mt-5">
            <Link
              href="/reservation"
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 py-2 text-sm text-white"
              onClick={() => setOpen(false)}
            >
              {t(ui.cta.book, locale)}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSwitch({
  locale,
  onChange,
}: {
  locale: Locale;
  onChange: (locale: Locale) => void;
}) {
  return (
    <div className="flex items-center gap-1 text-xs tracking-[0.18em]">
      {LOCALES.map((item, index) => (
        <span key={item} className="flex items-center gap-1">
          {index > 0 ? <span className="text-gold">|</span> : null}
          <button
            type="button"
            onClick={() => onChange(item)}
            className={`inline-flex min-h-11 items-center px-1 uppercase transition-colors ${
              locale === item ? "text-accent" : "text-ink/60 hover:text-ink"
            }`}
          >
            {item}
          </button>
        </span>
      ))}
    </div>
  );
}

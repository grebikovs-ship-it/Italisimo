"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { restaurant } from "@/data/restaurant";

export function LocationCard() {
  const { locale } = useLanguage();
  const [toast, setToast] = useState<"address" | "phone" | "failed" | null>(
    null,
  );
  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    if (mapReady || mapFailed) {
      return;
    }
    const timer = window.setTimeout(() => {
      setMapFailed(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [mapReady, mapFailed]);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function copyValue(value: string, success: "address" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setToast(success);
    } catch {
      setToast("failed");
    }
  }

  const toastMessage =
    toast === "address"
      ? t(ui.contacts.copiedAddress, locale)
      : toast === "phone"
        ? t(ui.contacts.copiedPhone, locale)
        : toast === "failed"
          ? t(ui.contacts.copyFailed, locale)
          : null;

  return (
    <article className="overflow-hidden rounded-[2rem] border border-gold/30 bg-card">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="p-5 sm:p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-gold">
            {t(ui.contacts.kicker, locale)}
          </p>
          <h2 className="mt-3 font-serif text-4xl">{restaurant.name}</h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-ink/75">
            {t(ui.contacts.cardIntro, locale)}
          </p>

          <dl className="mt-8 space-y-5 text-sm leading-7">
            <div>
              <dt className="text-gold">{t(ui.contacts.address, locale)}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <span>{restaurant.address}</span>
                <button
                  type="button"
                  onClick={() => copyValue(restaurant.address, "address")}
                  className="rounded-full border border-gold/40 px-3 py-1 text-xs tracking-wide text-ink/80 transition-colors hover:border-accent hover:text-accent"
                >
                  {t(ui.contacts.copyAddress, locale)}
                </button>
              </dd>
            </div>
            <div>
              <dt className="text-gold">{t(ui.contacts.phone, locale)}</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <a href={restaurant.phoneHref} className="hover:text-accent">
                  {restaurant.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(restaurant.phoneDisplay, "phone")}
                  className="rounded-full border border-gold/40 px-3 py-1 text-xs tracking-wide text-ink/80 transition-colors hover:border-accent hover:text-accent"
                >
                  {t(ui.contacts.copyPhone, locale)}
                </button>
              </dd>
            </div>
            <div>
              <dt className="text-gold">{t(ui.contacts.hours, locale)}</dt>
              <dd className="mt-1">
                {restaurant.hours.confirmed ? (
                  <>
                    {t(ui.contacts.daily, locale)} {restaurant.hours.daily}
                    <span className="mt-1 block text-ink/60">
                      {t(restaurant.hoursNote, locale)}
                    </span>
                  </>
                ) : (
                  t(ui.contacts.hoursPending, locale)
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <p className="text-sm text-gold">{t(ui.contacts.route, locale)}</p>
            <div className="mt-3 grid gap-3 sm:flex sm:flex-wrap">
              <a
                href={restaurant.phoneHref}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
              >
                {t(ui.cta.call, locale)}
              </a>
              <a
                href={restaurant.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.contacts.googleMaps, locale)}
              </a>
              <a
                href={restaurant.wazeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.contacts.waze, locale)}
              </a>
              <Link
                href="/reservation"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.contacts.bookTable, locale)}
              </Link>
              <a
                href={restaurant.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.cta.whatsapp, locale)}
              </a>
              <a
                href={restaurant.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.cta.facebook, locale)}
              </a>
            </div>
            {restaurant.bookingConfirmed ? null : (
              <p className="mt-4 text-sm leading-7 text-ink/70">
                {t(ui.contacts.bookingPending, locale)}
              </p>
            )}
          </div>
        </div>

        <div className="relative min-h-[320px] bg-card-alt">
          <iframe
            title={t(ui.contacts.mapTitle, locale)}
            src={restaurant.mapsEmbedSrc}
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => {
              setMapReady(true);
              setMapFailed(false);
            }}
          />
          {mapFailed ? (
            <div className="absolute inset-0 flex flex-col justify-center gap-4 bg-card-alt p-8">
              <p className="font-serif text-2xl">{restaurant.name}</p>
              <p className="text-sm leading-7 text-ink/75">{restaurant.address}</p>
              <p className="text-sm leading-7 text-ink/70">
                {t(ui.contacts.mapFallback, locale)}
              </p>
              <a
                href={restaurant.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white"
              >
                {t(ui.contacts.openMap, locale)}
              </a>
            </div>
          ) : null}
          <a
            href={restaurant.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 rounded-full bg-cream/95 px-4 py-2 text-xs tracking-wide text-ink shadow-sm transition-colors hover:text-accent"
          >
            {t(ui.contacts.openMap, locale)}
          </a>
        </div>
      </div>

      {toastMessage ? (
        <div
          role="status"
          className="border-t border-gold/20 bg-card-alt px-8 py-3 text-sm text-ink"
        >
          {toastMessage}
        </div>
      ) : null}
    </article>
  );
}

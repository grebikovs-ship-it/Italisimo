"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CategoryImage } from "@/components/CategoryImage";
import { LocationCard } from "@/components/LocationCard";
import { Stars } from "@/components/Stars";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { menuCategories } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { reviews } from "@/data/reviews";

export function HomeView() {
  const { locale } = useLanguage();

  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden">
        <Image
          src={restaurant.images.hero}
          alt={t(ui.alts.hero, locale)}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-20 pt-32 lg:px-8">
          <p className="text-sm uppercase tracking-[0.28em] text-gold">
            {t(ui.hero.kicker, locale)}
          </p>
          <h1 className="mt-4 font-serif text-6xl text-white md:text-8xl">
            {restaurant.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/90">
            {t(ui.hero.subtitle, locale)}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/reservation"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {t(ui.cta.book, locale)}
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {t(ui.cta.viewMenu, locale)}
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-gold">
              {t(ui.about.kicker, locale)}
            </p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              {t(ui.about.title, locale)}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/80">
              {t(restaurant.concept, locale)}
            </p>
            <div className="mt-10 grid gap-5">
              {ui.about.cards.map((card, index) => (
                <article
                  key={card.title.en}
                  className={`rounded-2xl border border-gold/30 p-6 ${
                    index === 1 ? "bg-card-alt" : "bg-card"
                  }`}
                >
                  <h3 className="font-serif text-2xl">{t(card.title, locale)}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/75">
                    {t(card.text, locale)}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-gold/30">
            <Image
              src={restaurant.images.interior}
              alt={t(ui.alts.interior, locale)}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="menu" className="scroll-mt-24 bg-card-alt px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-gold">
                {t(ui.menu.kicker, locale)}
              </p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                {t(ui.menu.title, locale)}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-ink/75">
                {t(ui.menu.intro, locale)}
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex w-fit rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {t(ui.cta.fullMenu, locale)}
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {menuCategories.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="flex items-start gap-4 rounded-2xl border border-gold/30 bg-card p-4 transition-colors hover:border-accent"
              >
                <CategoryImage
                  src={category.image}
                  alt={t(category.name, locale)}
                  className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-xl"
                  sizes="72px"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl leading-7">
                    {t(category.name, locale)}
                  </h3>
                  <p className="mt-1 line-clamp-3 text-sm leading-6 text-ink/70">
                    {t(category.description, locale)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="atmosphere" className="relative isolate min-h-[70vh] scroll-mt-24">
        <Image
          src={restaurant.images.dish}
          alt={t(ui.alts.dish, locale)}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/45" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl items-center px-5 py-24 lg:px-8">
          <blockquote className="max-w-3xl">
            <p className="font-serif text-4xl leading-tight text-white md:text-6xl">
              {t(ui.atmosphere.quote, locale)}
            </p>
            <footer className="mt-6 text-sm uppercase tracking-[0.24em] text-gold">
              {t(ui.atmosphere.caption, locale)}
            </footer>
          </blockquote>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-24 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.24em] text-gold">
            {t(ui.reviews.kicker, locale)}
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            {t(ui.reviews.title, locale)}
          </h2>
          <article className="mt-8 rounded-[2rem] border border-gold/30 bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card-alt px-3 py-1 text-xs uppercase tracking-[0.18em] text-gold">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  {t(ui.reviews.ratingLabel, locale)}
                </p>
                <p className="mt-4 font-serif text-3xl sm:text-4xl">{restaurant.name}</p>
                <p className="mt-2 text-sm leading-7 text-ink/70">
                  Baznīcas iela 27-29, Rīga
                </p>
              </div>
              <div className="md:text-right">
                {restaurant.rating && restaurant.reviewCount ? (
                  <>
                    <p className="font-serif text-5xl text-accent sm:text-6xl">
                      {restaurant.rating.toFixed(1)}
                    </p>
                    <div className="mt-2 flex items-center gap-3 md:justify-end">
                      <Stars value={restaurant.rating} />
                      <span className="text-sm text-ink/70">
                        {restaurant.reviewCount.toLocaleString("lv-LV")}{" "}
                        {t(ui.reviews.reviewsCount, locale)}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="max-w-xs text-sm leading-7 text-ink/70">
                    {t(ui.reviews.ratingPending, locale)}
                  </p>
                )}
              </div>
            </div>
          </article>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} reviewId={review.id} />
            ))}
          </div>
          <div className="mt-8">
            <a
              href={restaurant.googleReviewsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {t(ui.reviews.allReviews, locale)}
            </a>
          </div>
        </div>
      </section>

      <section id="reservation" className="scroll-mt-24 bg-card-alt px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.24em] text-gold">
            {t(ui.contacts.kicker, locale)}
          </p>
          <h2 className="mt-3 font-serif text-4xl">
            {t(ui.contacts.title, locale)}
          </h2>
          <div className="mt-10">
            <LocationCard />
          </div>
          <div className="mt-8 rounded-[2rem] border border-gold/30 bg-card p-8">
            <h2 className="font-serif text-4xl">
              {t(ui.contacts.reservationTitle, locale)}
            </h2>
            <p className="mt-4 text-base leading-8 text-ink/75">
              {restaurant.bookingConfirmed
                ? t(ui.contacts.reservationText, locale)
                : t(ui.contacts.bookingPending, locale)}
            </p>
            {restaurant.bookingConfirmed ? (
              <p className="mt-6 text-sm leading-7 text-ink/70">
                {t(restaurant.bookingPolicy, locale)}
              </p>
            ) : null}
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Link
                href="/reservation"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
              >
                {t(ui.cta.book, locale)}
              </Link>
              <a
                href={restaurant.phoneHref}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/50 px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t(ui.cta.call, locale)}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ReviewCard({ reviewId }: { reviewId: string }) {
  const { locale } = useLanguage();
  const review = reviews.find((item) => item.id === reviewId);
  const [expanded, setExpanded] = useState(false);

  if (!review) {
    return null;
  }

  const text = t(review.text, locale);
  const preview = text.length > 140 ? `${text.slice(0, 140).trim()}…` : text;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-gold/20 bg-card-alt p-5">
      <Stars value={review.rating} />
      <p className="mt-3 flex-1 text-sm leading-7 text-ink/75">
        {expanded ? text : preview}
      </p>
      {text.length > 140 ? (
        <button
          type="button"
          className="mt-4 self-start text-sm text-accent"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? t(ui.cta.collapse, locale) : t(ui.cta.expand, locale)}
        </button>
      ) : null}
      <p className="mt-5 text-xs uppercase tracking-[0.16em] text-ink/50">
        {t(review.period, locale)} · {t(ui.reviews.checkLabel, locale)}{" "}
        {t(review.check, locale)}
      </p>
    </article>
  );
}

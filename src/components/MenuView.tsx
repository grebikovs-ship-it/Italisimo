"use client";

import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CategoryImage } from "@/components/CategoryImage";
import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";
import { menuCategories } from "@/data/menu";

function resolveCategory(value: string | null) {
  if (value && menuCategories.some((category) => category.id === value)) {
    return value;
  }
  return "all";
}

export function MenuView() {
  const { locale } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = resolveCategory(searchParams.get("category"));

  const visible = useMemo(() => {
    if (active === "all") {
      return menuCategories;
    }
    return menuCategories.filter((category) => category.id === active);
  }, [active]);

  useEffect(() => {
    if (active === "all") {
      return;
    }
    const section = document.getElementById(active);
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active]);

  function selectCategory(id: string) {
    const href = id === "all" ? "/menu" : `/menu?category=${id}`;
    router.replace(href, { scroll: false });
  }

  return (
    <div className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.24em] text-gold">
          {t(ui.menu.kicker, locale)}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">{t(ui.menu.pageTitle, locale)}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-ink/75">
          {t(ui.menu.pageIntro, locale)}
        </p>
        <p className="mt-2 text-sm text-ink/55">{t(ui.menu.pricesNote, locale)}</p>

        <div className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          <FilterTab
            active={active === "all"}
            onClick={() => selectCategory("all")}
            label={t(ui.menu.all, locale)}
          />
          {menuCategories.map((category) => (
            <FilterTab
              key={category.id}
              active={active === category.id}
              onClick={() => selectCategory(category.id)}
              label={t(category.name, locale)}
            />
          ))}
        </div>

        <div className="mt-12 space-y-12">
          {visible.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-28">
              <div className="overflow-hidden rounded-[1.5rem] border border-gold/30">
                <CategoryImage
                  src={category.image}
                  alt={t(category.name, locale)}
                  className="aspect-[16/9] md:aspect-[21/9]"
                  sizes="(max-width: 768px) 100vw, 72rem"
                />
              </div>
              <h2 className="mt-5 font-serif text-3xl">{t(category.name, locale)}</h2>
              <div className="gold-line mt-4" />
              <div className="mt-6 grid gap-4">
                {category.dishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="rounded-2xl border border-gold/30 bg-card p-5 md:flex md:items-start md:justify-between md:gap-8"
                  >
                    <div>
                      <h3 className="font-serif text-2xl">{t(dish.name, locale)}</h3>
                      {dish.description ? (
                        <p className="mt-2 text-sm leading-7 text-ink/70">
                          {t(dish.description, locale)}
                        </p>
                      ) : null}
                    </div>
                    <p className="mt-3 shrink-0 text-accent md:mt-1">{dish.price}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? "border-accent bg-accent text-white"
          : "border-gold/40 bg-card text-ink hover:border-accent hover:text-accent"
      }`}
    >
      {label}
    </button>
  );
}

"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { t, ui } from "@/data/i18n";

export function PrivacyView() {
  const { locale } = useLanguage();

  return (
    <div className="px-5 py-16 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-serif text-5xl">{t(ui.privacy.title, locale)}</h1>
        <p className="mt-3 text-sm text-ink/55">{t(ui.privacy.updated, locale)}</p>
        <div className="mt-10 space-y-8">
          {ui.privacy.sections.map((section) => (
            <section
              key={section.title.en}
              className="rounded-2xl border border-gold/30 bg-card p-6"
            >
              <h2 className="font-serif text-2xl">{t(section.title, locale)}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/75">
                {t(section.text, locale)}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

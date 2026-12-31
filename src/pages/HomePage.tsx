import { ArrowRight, MessageCircle } from 'lucide-react';
import { BrandMark, PWAInstallButton } from '../components/BrandMark';
import { ServiceIcon, ServiceVisual } from '../components/ServiceVisual';
import { COMPANY, MEDIA_ASSETS } from '../config/company';
import { LANGUAGE_OPTIONS, type TranslationDict } from '../lib/i18n';
import type { AppRoute, LanguageCode, ServiceType } from '../types';

const SERVICE_KEYS: ServiceType[] = ['website', 'mobile', 'design', 'ai', 'marketing'];

export function HomePage({
  t,
  lang,
  onLangChange,
  onNavigate,
  onSelectServiceRequest,
}: {
  t: TranslationDict;
  lang: LanguageCode;
  onLangChange: (l: LanguageCode) => void;
  onNavigate: (route: AppRoute) => void;
  onSelectServiceRequest: (svc: ServiceType) => void;
}) {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-[#262626]">
        <div className="absolute inset-0">
          <img
            src={MEDIA_ASSETS.heroStudio}
            alt="DNS Creative digital studio in Addis Ababa at dusk"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-45 lg:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/88 to-[#0A0A0A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandMark size={38} />
              <div className="text-xs font-medium text-[#D4D4D4]">{t.hero.locationLine}</div>
            </div>

            {/* Interactive language switcher (placed inside Hero, keeping Top Bar clean) */}
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center gap-1 rounded-xl border border-[#262626] bg-[#141414]/90 p-1 backdrop-blur-md"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onLangChange(option.code)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    lang === option.code
                      ? 'bg-[#FF5A00] text-white'
                      : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
                  }`}
                >
                  {option.native}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 max-w-2xl">
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-[#FAFAFA]">
              DNS <span className="text-[#FF5A00]">Creative</span>
            </h1>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[#FAFAFA] sm:text-2xl">
              {t.hero.slogan}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D4D4]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('request')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FF5A00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF7024] whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#262626] bg-[#141414]/90 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#FAFAFA]/40 whitespace-nowrap shrink-0"
              >
                {t.hero.secondaryCta}
              </button>
              <PWAInstallButton label={t.nav.installApp} />
            </div>
          </div>
        </div>
      </section>

      {/* Ethiopian market focus strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-[#262626] pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {t.trust.items.map((item, idx) => (
            <div key={item.title} className="space-y-2">
              <div className="font-mono text-xs tabular-nums text-[#FF5A00]">
                0{idx + 1}
              </div>
              <h2 className="text-base font-semibold text-[#FAFAFA]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#A3A3A3]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
              {t.services.heading}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              {t.services.lead}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#FF5A00] hover:underline whitespace-nowrap shrink-0"
          >
            {t.hero.secondaryCta}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map((key) => {
            const svc = t.services.list[key];
            return (
              <article
                key={key}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] transition-colors hover:border-[#404040]"
              >
                <ServiceVisual type={key} title={svc.title} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span className="font-mono tabular-nums text-[#FF5A00]">{svc.num}</span>
                    <span>{svc.timeline}</span>
                  </div>
                  <h3 className="mt-2 flex items-center gap-2 text-lg font-bold text-[#FAFAFA]">
                    <ServiceIcon type={key} className="h-4 w-4 text-[#FF5A00]" />
                    <span>{svc.title}</span>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">{svc.short}</p>
                  <button
                    type="button"
                    onClick={() => onSelectServiceRequest(key)}
                    className="mt-5 inline-flex min-h-[44px] items-center justify-between rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
                  >
                    <span>{t.services.requestThis}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Direct contact band */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-[#FAFAFA]">{t.contact.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{t.contact.lead}</p>
            <p className="mt-3 text-xs text-[#D4D4D4]">
              {COMPANY.district} · {COMPANY.workingHours}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FF5A00] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF7024] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contact.whatsappAction}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#262626] bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#FAFAFA]/40 whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

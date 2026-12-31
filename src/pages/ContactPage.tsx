import { Clock, Mail, MapPin, MessageCircle, Phone, Smartphone } from 'lucide-react';
import { PWAInstallButton } from '../components/BrandMark';
import { COMPANY } from '../config/company';
import type { TranslationDict } from '../lib/i18n';

export function ContactPage({ t }: { t: TranslationDict }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl">
          {t.contact.heading}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">{t.contact.lead}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col justify-between rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-colors hover:border-[#FF5A00]"
        >
          <div>
            <MessageCircle className="h-6 w-6 text-[#FF5A00]" />
            <h2 className="mt-4 text-lg font-bold text-[#FAFAFA]">{t.contact.whatsappTitle}</h2>
            <p className="mt-1 font-mono text-sm tabular-nums text-[#D4D4D4]">
              {COMPANY.phoneDisplay}
            </p>
          </div>
          <span className="mt-6 text-xs font-semibold text-[#FF5A00]">
            {t.contact.whatsappAction} →
          </span>
        </a>

        <a
          href={COMPANY.phoneHref}
          className="flex flex-col justify-between rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-colors hover:border-[#FF5A00]"
        >
          <div>
            <Phone className="h-6 w-6 text-[#FF5A00]" />
            <h2 className="mt-4 text-lg font-bold text-[#FAFAFA]">{t.contact.phoneTitle}</h2>
            <p className="mt-1 font-mono text-sm tabular-nums text-[#D4D4D4]">
              {COMPANY.phoneDisplay}
            </p>
          </div>
          <span className="mt-6 text-xs font-semibold text-[#FF5A00]">
            {t.contact.phoneAction} →
          </span>
        </a>

        <a
          href={COMPANY.emailHref}
          className="flex flex-col justify-between rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-colors hover:border-[#FF5A00]"
        >
          <div>
            <Mail className="h-6 w-6 text-[#FF5A00]" />
            <h2 className="mt-4 text-lg font-bold text-[#FAFAFA]">{t.contact.emailTitle}</h2>
            <p className="mt-1 break-all text-sm text-[#D4D4D4]">{COMPANY.email}</p>
          </div>
          <span className="mt-6 text-xs font-semibold text-[#FF5A00]">
            {t.contact.emailAction} →
          </span>
        </a>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A00]" />
            <div>
              <h3 className="text-sm font-semibold text-[#FAFAFA]">{t.contact.officeTitle}</h3>
              <p className="mt-1 text-sm text-[#A3A3A3]">{COMPANY.district}</p>
            </div>
          </div>
          <div className="border-t border-[#262626] pt-4 flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A00]" />
            <div>
              <h3 className="text-sm font-semibold text-[#FAFAFA]">{t.contact.hoursTitle}</h3>
              <p className="mt-1 text-sm text-[#A3A3A3]">{COMPANY.workingHours}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-5 w-5 text-[#FF5A00]" />
              <h3 className="text-base font-bold text-[#FAFAFA]">{t.contact.apkTitle}</h3>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">{t.contact.apkBody}</p>
          <ol className="mt-4 space-y-2 text-xs leading-relaxed text-[#D4D4D4]">
            <li>{t.contact.apkStep1}</li>
            <li>{t.contact.apkStep2}</li>
            <li>{t.contact.apkStep3}</li>
          </ol>
          <div className="mt-5">
            <PWAInstallButton label={t.nav.installApp} />
          </div>
        </div>
      </div>
    </div>
  );
}

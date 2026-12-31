import { ArrowRight, Check } from 'lucide-react';
import { ServiceIcon, ServiceVisual } from '../components/ServiceVisual';
import type { TranslationDict } from '../lib/i18n';
import type { ServiceType } from '../types';

const SERVICE_KEYS: ServiceType[] = ['website', 'mobile', 'design', 'ai', 'marketing'];

export function ServicesPage({
  t,
  onSelectServiceRequest,
}: {
  t: TranslationDict;
  onSelectServiceRequest: (svc: ServiceType) => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl">
          {t.services.heading}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">{t.services.lead}</p>
      </div>

      <div className="mt-12 space-y-12">
        {SERVICE_KEYS.map((key, index) => {
          const svc = t.services.list[key];
          const reverse = index % 2 === 1;
          return (
            <article
              key={key}
              className="group grid items-stretch gap-6 overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                <ServiceVisual type={key} title={svc.title} aspectClass="aspect-[4/3] lg:h-full" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#A3A3A3]">
                    <span className="font-mono tabular-nums text-[#FF5A00]">{svc.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.services.timelineLabel}: {svc.timeline}
                    </span>
                  </div>

                  <h2 className="mt-3 flex items-center gap-2.5 text-2xl font-bold text-[#FAFAFA]">
                    <ServiceIcon type={key} className="h-5 w-5 text-[#FF5A00]" />
                    <span>{svc.title}</span>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                    {svc.description}
                  </p>

                  <div className="mt-6 border-t border-[#262626] pt-5">
                    <h3 className="text-xs font-semibold text-[#A3A3A3]">
                      {t.services.deliverablesLabel}
                    </h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {svc.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#FAFAFA]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectServiceRequest(key)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FF5A00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF7024]"
                  >
                    {t.services.requestThis}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

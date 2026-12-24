import {useState} from 'react';
import {Check, ChevronDown, ChevronUp} from 'lucide-react';
import {type CopyContent, IMAGE_ASSETS} from '../content/copy';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  copy: CopyContent;
}

export function ServicesSection({copy}: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('day-to-day');
  const [primary, secondaryA, secondaryB] = copy.services.items;

  const toggleExpand = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="services" className="bg-[#F6F8FB] py-20 lg:py-24 border-b border-[#DCE4EC]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-[680px]">
          <p className="text-[0.875rem] font-semibold text-[#2D5F94] mb-3">
            {copy.services.sectionLabel}
          </p>
          <h2 className="font-display font-bold text-[#132234] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em]">
            {copy.services.heading}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#435669]">
            {copy.services.subheading}
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Service 01: spans full width as a refined split panel */}
          <article className="lg:col-span-12 bg-white rounded-xl border border-[#DCE4EC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[300px] bg-[#EEF2F6]">
              <SafeImage
                src={IMAGE_ASSETS.serviceDesk}
                alt={copy.services.imageAlt}
                fallbackLabel={primary.title}
                loading="lazy"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-[0.875rem] text-[#5F7387]">
                  <span className="font-semibold text-[#2D5F94] tabular-nums">{primary.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{primary.detailHeading}</span>
                </div>
                <h3 className="mt-3 font-display font-bold text-[#132234] text-[1.5rem] sm:text-[1.75rem] leading-[1.2] tracking-[-0.02em]">
                  {primary.title}
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.65] text-[#435669] max-w-[60ch]">
                  {primary.summary}
                </p>
                <p className="mt-3 text-[0.9375rem] font-medium text-[#132234]">
                  {primary.outcome}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EEF2F6]">
                <button
                  type="button"
                  onClick={() => toggleExpand(primary.id)}
                  aria-expanded={expandedId === primary.id}
                  className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[#2D5F94] hover:text-[#132234] transition-colors cursor-pointer"
                >
                  <span>
                    {expandedId === primary.id ? copy.services.toggleHide : copy.services.toggleShow}
                  </span>
                  {expandedId === primary.id ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                {expandedId === primary.id && (
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {primary.included.map((line) => (
                      <div key={line} className="flex items-start gap-2.5 text-[0.9rem] text-[#435669] leading-[1.5]">
                        <Check className="w-4 h-4 text-[#558BC3] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Services 02 & 03: Asymmetric 7 / 5 split below for editorial rhythm */}
          {[
            {service: secondaryA, span: 'lg:col-span-6', accentRule: 'bg-[#CA2128]'},
            {service: secondaryB, span: 'lg:col-span-6', accentRule: 'bg-[#558BC3]'},
          ].map(({service, span, accentRule}) => {
            const isOpen = expandedId === service.id;
            return (
              <article
                key={service.id}
                className={`${span} bg-white rounded-xl border border-[#DCE4EC] p-7 sm:p-9 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-[0.875rem] text-[#5F7387]">
                      <span className="font-semibold text-[#2D5F94] tabular-nums">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.detailHeading}</span>
                    </div>
                    <span className={`w-6 h-[3px] rounded-full ${accentRule}`} aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display font-bold text-[#132234] text-[1.45rem] leading-[1.2] tracking-[-0.02em]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-[1.65] text-[#435669]">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-[0.9375rem] font-medium text-[#132234]">
                    {service.outcome}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EEF2F6]">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[#2D5F94] hover:text-[#132234] transition-colors cursor-pointer"
                  >
                    <span>{isOpen ? copy.services.toggleHide : copy.services.toggleShow}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <ul className="mt-4 space-y-2.5">
                      {service.included.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-[0.9rem] text-[#435669] leading-[1.5]"
                        >
                          <Check className="w-4 h-4 text-[#558BC3] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

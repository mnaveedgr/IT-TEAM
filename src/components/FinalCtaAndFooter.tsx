import {ArrowRight, Mail, Phone, Clock} from 'lucide-react';
import {type CopyContent} from '../content/copy';
import {Logo} from './Logo';

interface FinalCtaAndFooterProps {
  copy: CopyContent;
  onToggleLocale: () => void;
  onOpenBooking: (presetTopic?: string) => void;
  onOpenPrivacy: () => void;
}

export function FinalCtaAndFooter({
  copy,
  onToggleLocale,
  onOpenBooking,
  onOpenPrivacy,
}: FinalCtaAndFooterProps) {
  return (
    <>
      <section id="contact" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-2xl bg-[#EBF2F9] border border-[#CFDFF0] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display font-bold text-[#132234] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.14] tracking-[-0.025em]">
                {copy.finalCta.heading}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#435669] max-w-[54ch]">
                {copy.finalCta.intro}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2 h-[50px] px-7 rounded-lg bg-[#CA2128] hover:bg-[#A9191F] text-white text-[0.96875rem] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.finalCta.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#C5D8EC] lg:pl-10 space-y-5">
              <p className="text-[0.875rem] font-medium text-[#435669]">
                {copy.finalCta.secondaryNote}
              </p>

              <dl className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#2D5F94] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[0.8125rem] text-[#5F7387]">{copy.finalCta.phoneLabel}</dt>
                    <dd className="text-[1rem] font-semibold text-[#132234] tabular-nums">
                      <a
                        href="tel:+15145550194"
                        className="hover:text-[#2D5F94] transition-colors"
                      >
                        {copy.finalCta.phoneValue}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#2D5F94] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[0.8125rem] text-[#5F7387]">{copy.finalCta.emailLabel}</dt>
                    <dd className="text-[1rem] font-semibold text-[#132234]">
                      <a
                        href={`mailto:${copy.finalCta.emailValue}`}
                        className="hover:text-[#2D5F94] transition-colors"
                      >
                        {copy.finalCta.emailValue}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#2D5F94] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[0.8125rem] text-[#5F7387]">{copy.finalCta.hoursLabel}</dt>
                    <dd className="text-[0.9375rem] font-medium text-[#132234]">
                      {copy.finalCta.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#132234] text-white py-12 border-t border-[#1E334B]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/15">
            <div>
              <a href="#top" className="inline-flex items-center rounded-xl">
                <Logo variant="full" />
              </a>
              <p className="mt-4 text-[0.9rem] text-[#B8C7D6] max-w-[44ch]">
                {copy.footer.tagline}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.9375rem] text-[#DCE6F0]"
            >
              <a href="#services" className="hover:text-white transition-colors whitespace-nowrap">
                {copy.footer.services}
              </a>
              <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap">
                {copy.footer.pricing}
              </a>
              <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
                {copy.footer.about}
              </a>
              <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
                {copy.footer.contact}
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.footer.privacy}
              </button>
              <button
                type="button"
                onClick={onToggleLocale}
                className="font-semibold text-[#8BB6E0] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.footer.langLink}
              </button>
            </nav>
          </div>

          <p className="mt-6 text-[0.8125rem] text-[#9BB0C5]">
            {copy.footer.copyright}
          </p>
        </div>
      </footer>
    </>
  );
}

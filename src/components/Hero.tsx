import {ArrowRight} from 'lucide-react';
import {type CopyContent, IMAGE_ASSETS} from '../content/copy';
import {SafeImage} from './SafeImage';

interface HeroProps {
  copy: CopyContent;
  onOpenBooking: (presetTopic?: string) => void;
}

export function Hero({copy, onOpenBooking}: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-[#DCE4EC]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[0.875rem] font-semibold text-[#2D5F94] tracking-[-0.005em] mb-4">
              {copy.hero.eyebrow}
            </p>
            <h1 className="font-display font-bold text-[#132234] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.09] tracking-[-0.028em]">
              {copy.hero.headline}
            </h1>
            <p className="mt-6 text-[1.0625rem] sm:text-[1.125rem] leading-[1.65] text-[#435669] max-w-[54ch]">
              {copy.hero.intro}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-2 h-[50px] px-7 rounded-lg bg-[#CA2128] hover:bg-[#A9191F] text-white text-[0.96875rem] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center h-[50px] px-6 rounded-lg border border-[#C6D3DF] bg-white hover:bg-[#F6F8FB] hover:border-[#558BC3] text-[#132234] text-[0.96875rem] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            <p className="mt-6 text-[0.875rem] text-[#5F7387]">
              {copy.hero.caption}
            </p>
          </div>

          {/* Right column: Full-height aligned documentary photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#DCE4EC] bg-[#EEF2F6] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
              <SafeImage
                src={IMAGE_ASSETS.heroOffice}
                alt={copy.hero.imageAlt}
                fallbackLabel={copy.brandName}
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip underneath the split */}
        <dl className="mt-12 lg:mt-16 pt-8 border-t border-[#DCE4EC] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {copy.hero.strip.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[0.8125rem] font-medium text-[#5F7387]">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-[1.0625rem] font-semibold text-[#132234] tracking-[-0.015em]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

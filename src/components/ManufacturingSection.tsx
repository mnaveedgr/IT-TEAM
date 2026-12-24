import {ArrowRight} from 'lucide-react';
import {type CopyContent, IMAGE_ASSETS} from '../content/copy';
import {SafeImage} from './SafeImage';

interface ManufacturingSectionProps {
  copy: CopyContent;
  onOpenBooking: (presetTopic?: string) => void;
}

export function ManufacturingSection({copy, onOpenBooking}: ManufacturingSectionProps) {
  return (
    <section className="bg-[#132234] text-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial content */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[0.875rem] font-semibold text-[#8BB6E0] tracking-[0.005em] mb-3">
                {copy.manufacturing.sectionLabel}
              </p>
              <h2 className="font-display font-bold text-white text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.15] tracking-[-0.02em]">
                {copy.manufacturing.heading}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#CBD6E2]">
                {copy.manufacturing.intro}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-[0.875rem] font-semibold text-[#8BB6E0]">
                {copy.manufacturing.otherIndustriesLead}
              </p>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[#CBD6E2]">
                {copy.manufacturing.otherIndustriesList}
              </p>

              <button
                type="button"
                onClick={() => onOpenBooking(copy.manufacturing.heading)}
                className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-white hover:text-[#8BB6E0] transition-colors cursor-pointer"
              >
                <span>{copy.manufacturing.cta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Documentary photograph */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-white/15 bg-[#1D3047] min-h-[270px] sm:min-h-[340px]">
              <SafeImage
                src={IMAGE_ASSETS.manufacturingWarehouse}
                alt={copy.manufacturing.imageAlt}
                fallbackLabel={copy.manufacturing.heading}
                loading="lazy"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </div>

        {/* 3 clean operational pillars separated by hairlines */}
        <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {copy.manufacturing.pillars.map((pillar) => (
            <div key={pillar.number} className="min-w-0">
              <span className="font-display text-[0.875rem] font-semibold text-[#8BB6E0] tabular-nums">
                {pillar.number}.
              </span>
              <h3 className="mt-2 font-display font-semibold text-white text-[1.2rem] tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[0.96875rem] leading-[1.65] text-[#CBD6E2]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

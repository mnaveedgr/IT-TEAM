import {type CopyContent, IMAGE_ASSETS} from '../content/copy';
import {SafeImage} from './SafeImage';

interface AboutAndProcessSectionProps {
  copy: CopyContent;
}

export function AboutAndProcessSection({copy}: AboutAndProcessSectionProps) {
  return (
    <section id="about" className="bg-[#F6F8FB] py-20 lg:py-24 border-b border-[#DCE4EC]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* How to get started: 3 calm steps */}
        <div>
          <div className="max-w-[660px]">
            <p className="text-[0.875rem] font-semibold text-[#2D5F94] mb-3">
              {copy.processAndAbout.processLabel}
            </p>
            <h2 className="font-display font-bold text-[#132234] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.025em]">
              {copy.processAndAbout.processHeading}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#435669]">
              {copy.processAndAbout.processIntro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-8 border-t border-[#DCE4EC]">
            {copy.processAndAbout.steps.map((step) => (
              <div key={step.number} className="min-w-0">
                <div className="flex items-center gap-3 text-[0.875rem]">
                  <span className="font-display font-bold text-[#CA2128] tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-[#5F7387]" aria-hidden="true">·</span>
                  <span className="font-medium text-[#5F7387]">{step.timeframe}</span>
                </div>
                <h3 className="mt-2.5 font-display font-bold text-[#132234] text-[1.25rem] tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.96875rem] leading-[1.65] text-[#435669]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Who you are working with: Team portrait + approachable story + quote */}
        <div className="mt-20 lg:mt-24 pt-16 lg:pt-20 border-t border-[#DCE4EC] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#DCE4EC] bg-[#EEF2F6] min-h-[280px] sm:min-h-[340px]">
              <SafeImage
                src={IMAGE_ASSETS.teamPortrait}
                alt={copy.processAndAbout.imageAlt}
                fallbackLabel={copy.brandName}
                loading="lazy"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[0.875rem] font-semibold text-[#2D5F94] mb-3">
                {copy.processAndAbout.aboutLabel}
              </p>
              <h2 className="font-display font-bold text-[#132234] text-[clamp(1.65rem,2.8vw,2.2rem)] leading-[1.16] tracking-[-0.02em]">
                {copy.processAndAbout.aboutHeading}
              </h2>
              <div className="mt-5 space-y-4 text-[1rem] leading-[1.7] text-[#435669]">
                {copy.processAndAbout.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Clean attributable client quote without thick left accent border */}
            <figure className="mt-8 pt-6 border-t border-[#DCE4EC]">
              <blockquote className="text-[0.96875rem] leading-[1.65] text-[#132234]">
                “{copy.processAndAbout.quoteText}”
              </blockquote>
              <figcaption className="mt-3">
                <span className="font-semibold text-[0.9375rem] text-[#132234]">
                  {copy.processAndAbout.quoteAuthor}
                </span>
                <span className="text-[#5F7387] mx-2" aria-hidden="true">·</span>
                <span className="text-[0.875rem] text-[#435669]">
                  {copy.processAndAbout.quoteRole}
                </span>
                <p className="mt-1 text-[0.8125rem] text-[#5F7387]">
                  {copy.processAndAbout.quoteMeta}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

import {useState} from 'react';
import {Check} from 'lucide-react';
import {type CopyContent, type Locale} from '../content/copy';

interface PricingSectionProps {
  copy: CopyContent;
  locale: Locale;
  onOpenBooking: (presetTopic?: string) => void;
}

export function PricingSection({copy, locale, onOpenBooking}: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [teamSize, setTeamSize] = useState<number>(22);

  const recommendedPlanId =
    teamSize <= 14 ? 'core' : teamSize <= 34 ? 'complete' : 'operations';

  const formatCad = (amount: number) => {
    const formatted = new Intl.NumberFormat(locale === 'fr' ? 'fr-CA' : 'en-CA', {
      maximumFractionDigits: 0,
    }).format(amount);
    return locale === 'fr' ? `${formatted} $` : `$${formatted}`;
  };

  const activePlan =
    copy.pricing.plans.find((p) => p.id === recommendedPlanId) ?? copy.pricing.plans[1];
  const unitRate =
    billing === 'annual' ? activePlan.annualPerUser : activePlan.monthlyPerUser;
  const estimatedTotal = unitRate * teamSize;

  return (
    <section id="pricing" className="bg-white py-20 lg:py-24 border-b border-[#DCE4EC]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Heading + interactive billing toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[0.875rem] font-semibold text-[#2D5F94] mb-3">
              {copy.pricing.sectionLabel}
            </p>
            <h2 className="font-display font-bold text-[#132234] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em]">
              {copy.pricing.heading}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#435669]">
              {copy.pricing.intro}
            </p>
          </div>

          <div
            role="group"
            aria-label={copy.pricing.billingLabel}
            className="inline-flex items-center p-1 rounded-lg bg-[#EEF2F6] self-start shrink-0"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`h-10 px-4 rounded-md text-[0.875rem] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-white text-[#132234] shadow-xs'
                  : 'text-[#435669] hover:text-[#132234]'
              }`}
            >
              {copy.pricing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`h-10 px-4 rounded-md text-[0.875rem] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                billing === 'annual'
                  ? 'bg-white text-[#132234] shadow-xs'
                  : 'text-[#435669] hover:text-[#132234]'
              }`}
            >
              {copy.pricing.annual}
            </button>
          </div>
        </div>

        {/* Calm interactive team-size estimator strip */}
        <div className="mt-10 rounded-xl bg-[#F6F8FB] border border-[#DCE4EC] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <label
                htmlFor="team-size-slider"
                className="font-display font-semibold text-[#132234] text-[1.0625rem]"
              >
                {copy.pricing.estimatorTitle}
              </label>
              <span className="font-display font-bold text-[#2D5F94] text-[1.125rem] tabular-nums">
                {teamSize} {copy.pricing.employeesSuffix}
              </span>
            </div>
            <p className="mt-1 text-[0.9rem] text-[#5F7387]">
              {copy.pricing.estimatorSubtitle}
            </p>
            <div className="mt-5">
              <input
                id="team-size-slider"
                type="range"
                min={10}
                max={50}
                step={1}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="team-slider"
              />
              <div className="mt-2 flex justify-between text-[0.8125rem] text-[#5F7387] tabular-nums">
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40</span>
                <span>50</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#DCE4EC] lg:pl-8 flex flex-col justify-center">
            <p className="text-[0.8125rem] font-medium text-[#5F7387]">
              {copy.pricing.estimatedTotalLabel} · {activePlan.name}
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display font-bold text-[#132234] text-[2rem] sm:text-[2.25rem] leading-none tracking-[-0.025em] tabular-nums">
                {formatCad(estimatedTotal)}
              </span>
              <span className="text-[0.9375rem] text-[#5F7387]">{copy.pricing.perMonth}</span>
            </div>
            <p className="mt-2 text-[0.875rem] text-[#435669] tabular-nums">
              {formatCad(unitRate)} {copy.pricing.perUserMonth}
              {billing === 'annual' ? ` · ${copy.pricing.annualNote}` : ''}
            </p>
          </div>
        </div>

        {/* 3 straightforward monthly plans */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {copy.pricing.plans.map((plan) => {
            const isRecommended = plan.id === recommendedPlanId;
            const rate = billing === 'annual' ? plan.annualPerUser : plan.monthlyPerUser;
            return (
              <div
                key={plan.id}
                className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isRecommended
                    ? 'bg-white border-2 border-[#558BC3]'
                    : 'bg-white border border-[#DCE4EC]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 min-h-[24px]">
                    <span className="text-[0.8125rem] font-medium text-[#5F7387]">
                      {plan.recommendedFor}
                    </span>
                    {isRecommended && (
                      <span className="text-[0.8125rem] font-semibold text-[#2D5F94] whitespace-nowrap shrink-0">
                        {copy.pricing.recommendedTag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display font-bold text-[#132234] text-[1.35rem] tracking-[-0.02em]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[#435669] min-h-[3.2rem]">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#EEF2F6] flex items-baseline gap-1.5">
                    <span className="font-display font-bold text-[#132234] text-[2rem] tracking-[-0.025em] tabular-nums">
                      {formatCad(rate)}
                    </span>
                    <span className="text-[0.875rem] text-[#5F7387]">
                      {copy.pricing.perUserMonth}
                    </span>
                  </div>

                  <p className="mt-5 text-[0.8125rem] font-semibold text-[#132234]">
                    {copy.pricing.includedHeading}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[0.92rem] text-[#435669] leading-[1.5]"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isRecommended ? 'text-[#2D5F94]' : 'text-[#558BC3]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking(`${plan.name} (${teamSize} ${copy.pricing.employeesSuffix})`)}
                  className={`mt-8 w-full h-[46px] px-5 rounded-lg text-[0.9375rem] font-semibold transition-colors duration-150 cursor-pointer ${
                    isRecommended
                      ? 'bg-[#CA2128] hover:bg-[#A9191F] text-white'
                      : 'bg-white hover:bg-[#F6F8FB] text-[#132234] border border-[#C6D3DF] hover:border-[#558BC3]'
                  }`}
                >
                  {isRecommended ? copy.pricing.primaryCta : copy.pricing.secondaryCta}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[0.875rem] text-[#5F7387] max-w-[78ch]">
          {copy.pricing.finePrint}
        </p>
      </div>
    </section>
  );
}

import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {type CopyContent, type Locale} from '../content/copy';

interface BookingModalProps {
  open: boolean;
  copy: CopyContent;
  locale: Locale;
  initialTopic?: string;
  onClose: () => void;
}

export function BookingModal({
  open,
  copy,
  locale,
  initialTopic = '',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('15–30');
  const [preferredLang, setPreferredLang] = useState<Locale>(locale);
  const [selectedDay, setSelectedDay] = useState(copy.booking.days[0]);
  const [selectedTime, setSelectedTime] = useState(copy.booking.times[1]);
  const [topic, setTopic] = useState(initialTopic);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setPreferredLang(locale);
      setSelectedDay(copy.booking.days[0]);
      setSelectedTime(copy.booking.times[1]);
      setTopic(initialTopic);
      setError('');
      setSubmitted(false);
    }
  }, [open, locale, initialTopic, copy.booking.days, copy.booking.times]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !email.trim()) {
      setError(copy.booking.validationError);
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError(copy.booking.emailError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#132234]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-[#DCE4EC] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display font-bold text-[#132234] text-[1.45rem] tracking-[-0.02em]"
            >
              {submitted ? copy.booking.confirmTitle : copy.booking.title}
            </h2>
            {!submitted && (
              <p className="mt-1.5 text-[0.9375rem] text-[#435669] leading-[1.55]">
                {copy.booking.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.booking.cancel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#5F7387] hover:text-[#132234] hover:bg-[#EEF2F6] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div className="rounded-xl bg-[#EBF2F9] border border-[#CFDFF0] p-5 flex items-start gap-3.5">
              <CheckCircle2 className="w-6 h-6 text-[#2D5F94] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[0.96875rem] leading-[1.6] text-[#132234]">
                  {copy.booking.confirmBody}
                </p>
                <dl className="mt-4 pt-4 border-t border-[#C5D8EC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.875rem]">
                  <div>
                    <dt className="text-[#5F7387]">{copy.booking.confirmSummaryDay}</dt>
                    <dd className="font-semibold text-[#132234]">
                      {selectedDay} · {selectedTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5F7387]">{copy.booking.confirmSummaryLang}</dt>
                    <dd className="font-semibold text-[#132234]">
                      {preferredLang === 'fr' ? 'Français' : 'English'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full h-[46px] rounded-lg bg-[#132234] hover:bg-[#1E334B] text-white text-[0.9375rem] font-semibold transition-colors cursor-pointer"
            >
              {copy.booking.confirmDone}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-lg bg-[#FCEEEF] border border-[#F0C2C5] px-4 py-3 text-[0.875rem] text-[#8E151B] font-medium"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-name" className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.nameLabel}
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.booking.namePlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#C6D3DF] bg-white text-[#132234] text-[0.9375rem] placeholder:text-[#8697A8] focus:border-[#2D5F94]"
                />
              </div>

              <div>
                <label htmlFor="bk-company" className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.companyLabel}
                </label>
                <input
                  id="bk-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={copy.booking.companyPlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#C6D3DF] bg-white text-[#132234] text-[0.9375rem] placeholder:text-[#8697A8] focus:border-[#2D5F94]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-email" className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.emailLabel}
                </label>
                <input
                  id="bk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.booking.emailPlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#C6D3DF] bg-white text-[#132234] text-[0.9375rem] placeholder:text-[#8697A8] focus:border-[#2D5F94]"
                />
              </div>

              <div>
                <label htmlFor="bk-size" className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.teamSizeLabel}
                </label>
                <select
                  id="bk-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#C6D3DF] bg-white text-[#132234] text-[0.9375rem] focus:border-[#2D5F94]"
                >
                  <option value="10–15">10–15</option>
                  <option value="15–30">15–30</option>
                  <option value="30–50">30–50</option>
                  <option value="50+">50+</option>
                </select>
              </div>
            </div>

            {/* Day picker */}
            <div>
              <span className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                {copy.booking.dayLabel}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {copy.booking.days.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`h-10 px-2.5 rounded-lg border text-[0.85rem] font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                      selectedDay === day
                        ? 'bg-[#EBF2F9] border-[#558BC3] text-[#132234]'
                        : 'bg-white border-[#DCE4EC] text-[#435669] hover:border-[#558BC3]'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Time + Language */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <span className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.timeLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {copy.booking.times.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`h-10 px-2 rounded-lg border text-[0.85rem] font-medium tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                        selectedTime === slot
                          ? 'bg-[#EBF2F9] border-[#558BC3] text-[#132234]'
                          : 'bg-white border-[#DCE4EC] text-[#435669] hover:border-[#558BC3]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                  {copy.booking.languageLabel}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#EEF2F6] h-10">
                  <button
                    type="button"
                    onClick={() => setPreferredLang('en')}
                    className={`rounded-md text-[0.85rem] font-semibold transition-colors cursor-pointer ${
                      preferredLang === 'en' ? 'bg-white text-[#132234] shadow-xs' : 'text-[#435669]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreferredLang('fr')}
                    className={`rounded-md text-[0.85rem] font-semibold transition-colors cursor-pointer ${
                      preferredLang === 'fr' ? 'bg-white text-[#132234] shadow-xs' : 'text-[#435669]'
                    }`}
                  >
                    FR
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="bk-topic" className="block text-[0.875rem] font-medium text-[#132234] mb-1.5">
                {copy.booking.topicLabel}
              </label>
              <textarea
                id="bk-topic"
                rows={2}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={copy.booking.topicPlaceholder}
                className="w-full p-3 rounded-lg border border-[#C6D3DF] bg-white text-[#132234] text-[0.9375rem] placeholder:text-[#8697A8] focus:border-[#2D5F94] resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="h-[46px] px-5 rounded-lg border border-[#C6D3DF] bg-white hover:bg-[#F6F8FB] text-[#132234] text-[0.9375rem] font-semibold transition-colors cursor-pointer"
              >
                {copy.booking.cancel}
              </button>
              <button
                type="submit"
                className="h-[46px] px-6 rounded-lg bg-[#CA2128] hover:bg-[#A9191F] text-white text-[0.9375rem] font-semibold transition-colors cursor-pointer"
              >
                {copy.booking.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

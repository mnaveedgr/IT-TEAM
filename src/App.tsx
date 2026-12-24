import {useEffect, useState} from 'react';
import {COPY, type Locale} from './content/copy';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ServicesSection} from './components/ServicesSection';
import {ManufacturingSection} from './components/ManufacturingSection';
import {PricingSection} from './components/PricingSection';
import {AboutAndProcessSection} from './components/AboutAndProcessSection';
import {FinalCtaAndFooter} from './components/FinalCtaAndFooter';
import {BookingModal} from './components/BookingModal';
import {PrivacyModal} from './components/PrivacyModal';

const LOCALE_STORAGE_KEY = 'your-it-team-locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const copy = COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.metaTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, copy.metaTitle]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'fr' : 'en'));
  };

  const handleOpenBooking = (presetTopic = '') => {
    setBookingTopic(presetTopic);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#132234]">
      <Header
        copy={copy}
        locale={locale}
        onToggleLocale={handleToggleLocale}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1">
        <Hero copy={copy} onOpenBooking={handleOpenBooking} />
        <ServicesSection copy={copy} />
        <ManufacturingSection copy={copy} onOpenBooking={handleOpenBooking} />
        <PricingSection
          copy={copy}
          locale={locale}
          onOpenBooking={handleOpenBooking}
        />
        <AboutAndProcessSection copy={copy} />
        <FinalCtaAndFooter
          copy={copy}
          onToggleLocale={handleToggleLocale}
          onOpenBooking={handleOpenBooking}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <BookingModal
        open={bookingOpen}
        copy={copy}
        locale={locale}
        initialTopic={bookingTopic}
        onClose={() => setBookingOpen(false)}
      />

      <PrivacyModal
        open={privacyOpen}
        copy={copy}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}

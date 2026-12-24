export const BRAND_LOGO_SRC =
  `${import.meta.env.BASE_URL}assets/aistudio/Modern_IT_Support_Logo_with_Security_Shield_cef510e1.png`;

interface LogoProps {
  variant?: 'header' | 'full';
  className?: string;
}

export function Logo({variant = 'header', className = ''}: LogoProps) {
  if (variant === 'full') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 shadow-xs ${className}`}
      >
        <img
          src={BRAND_LOGO_SRC}
          alt="IT Support — Manage, Secure, Thrive"
          className="block w-[240px] sm:w-[270px] h-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden shrink-0 h-[44px] sm:h-[54px] w-[144px] sm:w-[177px] ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="IT Support — Manage, Secure, Thrive"
        className="pointer-events-none absolute top-0 left-0 max-w-none w-[104.2%] h-auto -translate-x-[2%] -translate-y-[15%] mix-blend-multiply"
      />
    </span>
  );
}

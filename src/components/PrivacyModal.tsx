import {useEffect} from 'react';
import {X} from 'lucide-react';
import {type CopyContent} from '../content/copy';

interface PrivacyModalProps {
  open: boolean;
  copy: CopyContent;
  onClose: () => void;
}

export function PrivacyModal({open, copy, onClose}: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#132234]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] rounded-xl bg-white border border-[#DCE4EC] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="privacy-modal-title"
              className="font-display font-bold text-[#132234] text-[1.4rem] tracking-[-0.02em]"
            >
              {copy.privacyModal.title}
            </h2>
            <p className="mt-1 text-[0.8125rem] text-[#5F7387]">{copy.privacyModal.updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.privacyModal.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#5F7387] hover:text-[#132234] hover:bg-[#EEF2F6] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          {copy.privacyModal.paragraphs.map((item) => (
            <div key={item.heading}>
              <h3 className="font-display font-semibold text-[#132234] text-[1rem]">
                {item.heading}
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.65] text-[#435669]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-[42px] px-6 rounded-lg bg-[#132234] hover:bg-[#1E334B] text-white text-[0.9rem] font-semibold transition-colors cursor-pointer"
          >
            {copy.privacyModal.close}
          </button>
        </div>
      </div>
    </div>
  );
}

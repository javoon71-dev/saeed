import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface SlideOverDrawerProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

export function SlideOverDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: SlideOverDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-30 flex justify-end transition-opacity duration-200 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      aria-hidden={!open}
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close panel"
        onClick={onClose}
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px] cursor-pointer border-0"
      />

      {/* Drawer surface */}
      <div
        className={`relative z-10 flex h-full w-full max-w-[680px] flex-col bg-white text-black transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between gap-6 border-b border-black/10 px-6 py-6 sm:px-10 sm:py-7 shrink-0">
          <div className="min-w-0">
            <h2 className="font-heading text-[26px] sm:text-[32px] leading-tight tracking-[-0.02em] text-black">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1.5 text-[15px] leading-snug text-neutral-600 max-w-[52ch]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black cursor-pointer transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-8">
          {children}
        </div>
      </div>
    </div>
  );
}

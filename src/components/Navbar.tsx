import { Fragment, useEffect } from 'react';
import type { PanelId } from '../types';

interface NavbarProps {
  activePanel: PanelId;
  mobileMenuOpen: boolean;
  cartCount: number;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenPanel: (panel: PanelId) => void;
  onGoHome: () => void;
}

const NAV_ITEMS: { id: Exclude<PanelId, null | 'contact'>; label: string }[] = [
  { id: 'labs', label: 'Labs' },
  { id: 'studio', label: 'Studio' },
  { id: 'openings', label: 'Openings' },
  { id: 'shop', label: 'Shop' },
];

export function Navbar({
  activePanel,
  mobileMenuOpen,
  cartCount,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenPanel,
  onGoHome,
}: NavbarProps) {
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobileMenu();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen, onCloseMobileMenu]);

  const handleSelect = (panel: PanelId) => {
    onCloseMobileMenu();
    onOpenPanel(panel);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5"
        aria-label="Primary navigation"
      >
        <button
          type="button"
          onClick={() => {
            onCloseMobileMenu();
            onGoHome();
          }}
          className="flex items-center gap-3 text-black cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4 rounded-sm"
        >
          <span className="font-heading text-[21px] sm:text-[26px] tracking-[-0.02em] leading-none">
            Mainframe®
          </span>
          <span
            className="text-[25px] sm:text-[30px] leading-none select-none tracking-[-0.02em]"
            aria-hidden="true"
          >
            &#10035;&#65038;
          </span>
        </button>

        <div className="hidden md:flex items-center text-[23px] text-black">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activePanel === item.id;
            const showCount = item.id === 'shop' && cartCount > 0;
            return (
              <Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`cursor-pointer whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4 rounded-sm ${
                    isActive ? 'underline underline-offset-4' : ''
                  }`}
                >
                  {item.label}
                  {showCount && (
                    <span className="ml-1 text-[16px] tabular-nums opacity-70">
                      ({cartCount})
                    </span>
                  )}
                </button>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="opacity-40 select-none" aria-hidden="true">
                    ,&nbsp;
                  </span>
                )}
              </Fragment>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleSelect('contact')}
          aria-current={activePanel === 'contact' ? 'page' : undefined}
          className="hidden md:block text-[23px] text-black underline underline-offset-[2px] cursor-pointer whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4 rounded-sm"
        >
          Get in touch
        </button>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Toggle menu'}
          aria-expanded={mobileMenuOpen}
          className="flex md:hidden flex-col justify-center items-center gap-[5px] w-10 h-10 -mr-1 cursor-pointer bg-transparent border-0 shrink-0 focus-visible:outline-2 focus-visible:outline-black rounded-sm"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-transform duration-300 origin-center ${
              mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-opacity duration-300 ${
              mobileMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-transform duration-300 origin-center ${
              mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile full-screen overlay menu */}
      <div
        className={`fixed inset-0 z-[19] flex md:hidden flex-col items-start justify-center px-8 gap-8 bg-white/95 backdrop-blur-sm transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => handleSelect(item.id)}
            className="text-[32px] font-medium text-black text-left cursor-pointer transition-opacity duration-200 hover:opacity-50 focus-visible:outline-2 focus-visible:outline-black rounded-sm"
          >
            {item.label}
            {item.id === 'shop' && cartCount > 0 && (
              <span className="ml-2 text-[22px] tabular-nums opacity-60">
                ({cartCount})
              </span>
            )}
          </button>
        ))}
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => handleSelect('contact')}
          className="text-[32px] font-medium text-black underline underline-offset-4 text-left cursor-pointer transition-opacity duration-200 hover:opacity-50 focus-visible:outline-2 focus-visible:outline-black rounded-sm"
        >
          Get in touch
        </button>
      </div>
    </>
  );
}

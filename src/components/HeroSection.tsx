import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { STUDIO_EMAIL, TYPEWRITER_MESSAGE } from '../data/mainframeData';
import type { ContactMode, PanelId } from '../types';

interface HeroSectionProps {
  onOpenPanel: (panel: PanelId) => void;
  onOpenContact: (mode: ContactMode) => void;
}

export function HeroSection({ onOpenPanel, onOpenContact }: HeroSectionProps) {
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedText(TYPEWRITER_MESSAGE);
      setButtonsVisible(true);
      return;
    }

    const buttonTimer = window.setTimeout(() => {
      setButtonsVisible(true);
    }, 400);

    let charIndex = 0;
    let intervalId: number | undefined;

    const startTimer = window.setTimeout(() => {
      setShowCursor(true);
      intervalId = window.setInterval(() => {
        charIndex += 1;
        setTypedText(TYPEWRITER_MESSAGE.slice(0, charIndex));
        if (charIndex >= TYPEWRITER_MESSAGE.length) {
          if (intervalId !== undefined) window.clearInterval(intervalId);
          setShowCursor(false);
        }
      }, 38);
    }, 600);

    return () => {
      window.clearTimeout(buttonTimer);
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = STUDIO_EMAIL;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      className="relative z-10 h-screen flex flex-col justify-end md:justify-center px-5 pb-12 sm:px-8 md:px-10 md:pb-0 overflow-hidden"
      aria-label="Mainframe introduction"
    >
      <div className="relative z-10 w-full max-w-[576px]">
        <div
          className="pointer-events-none select-none mb-5 sm:mb-6 text-black font-normal leading-[1.3] blur-[4px]"
          style={{ fontSize: 'clamp(18px, 4vw, 26px)' }}
          aria-hidden="true"
        >
          <span>Hey there, meet A.R.I.A,</span>
          <br />
          <span>Mainframe&apos;s Adaptive Response Interface Agent</span>
        </div>

        <p
          className="text-black mb-5 sm:mb-6 font-normal leading-[1.35] min-h-[54px] [text-wrap:balance]"
          style={{ fontSize: 'clamp(18px, 4vw, 26px)' }}
        >
          {typedText}
          {showCursor && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-cursor-blink"
              aria-hidden="true"
            />
          )}
        </p>

        <div
          className={`flex flex-wrap gap-y-1 transition-[opacity,transform] duration-[400ms] ease-out ${
            buttonsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenContact('pitch')}
            className="inline-flex items-center justify-center rounded-full text-[13px] sm:text-[15px] py-[0.3em] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] whitespace-nowrap shrink-0 cursor-pointer border border-black/10 bg-white text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            Pitch us an idea
          </button>

          <button
            type="button"
            onClick={() => onOpenPanel('openings')}
            className="inline-flex items-center justify-center rounded-full text-[13px] sm:text-[15px] py-[0.3em] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] whitespace-nowrap shrink-0 cursor-pointer border border-black/10 bg-white text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            Come work here
          </button>

          <button
            type="button"
            onClick={() => onOpenContact('hello')}
            className="inline-flex items-center justify-center rounded-full text-[13px] sm:text-[15px] py-[0.3em] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] whitespace-nowrap shrink-0 cursor-pointer border border-black/10 bg-white text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            Send a brief hello
          </button>

          <button
            type="button"
            onClick={() => onOpenPanel('studio')}
            className="inline-flex items-center justify-center rounded-full text-[13px] sm:text-[15px] py-[0.3em] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] whitespace-nowrap shrink-0 cursor-pointer border border-black/10 bg-white text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            See how we operate
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${STUDIO_EMAIL}`}
            className="inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full text-[13px] sm:text-[15px] py-[0.3em] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] whitespace-nowrap shrink-0 cursor-pointer border border-white bg-black/15 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none text-white transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <span>
              {copied ? 'Copied: ' : 'Reach us: '}
              <span className="underline underline-offset-[1px]">{STUDIO_EMAIL}</span>
            </span>
            {copied ? (
              <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Copy className="w-3 h-3 shrink-0" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

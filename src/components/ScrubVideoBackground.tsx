import { useEffect, useRef, useState } from 'react';
import { HERO_VIDEO_URL } from '../data/mainframeData';

interface ScrubVideoBackgroundProps {
  /** Pause scrubbing while a slide-over drawer is open so video stays calm */
  scrubDisabled: boolean;
}

const SENSITIVITY = 0.8;

export function ScrubVideoBackground({ scrubDisabled }: ScrubVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const prevXRef = useRef(-1);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (Math.abs(targetTimeRef.current - video.currentTime) > 0.01) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const scrubByDelta = (deltaX: number) => {
      if (scrubDisabled || !video.duration || Number.isNaN(video.duration)) return;
      const offset = (deltaX / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.min(Math.max(targetTimeRef.current + offset, 0), video.duration);
      if (!isSeekingRef.current) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (scrubDisabled) {
        prevXRef.current = -1;
        return;
      }
      const x = e.clientX;
      if (prevXRef.current < 0) {
        prevXRef.current = x;
        return;
      }
      const delta = x - prevXRef.current;
      prevXRef.current = x;
      scrubByDelta(delta);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        prevXRef.current = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1 || scrubDisabled) return;
      const x = e.touches[0].clientX;
      if (prevXRef.current < 0) {
        prevXRef.current = x;
        return;
      }
      const delta = x - prevXRef.current;
      prevXRef.current = x;
      scrubByDelta(delta);
    };

    const handleTouchEnd = () => {
      prevXRef.current = -1;
    };

    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [scrubDisabled]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 72% 46%, #ececec 0%, #d4d4d4 48%, #bcbcbc 100%)',
      }}
      aria-hidden="true"
    >
      {!hasError && (
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-[70%_center]"
          muted
          playsInline
          preload="auto"
          src={HERO_VIDEO_URL}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}

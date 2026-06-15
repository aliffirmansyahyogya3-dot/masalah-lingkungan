import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface FlashbangProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

export default function Flashbang({ triggerRef }: FlashbangProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const overlay = overlayRef.current;
    if (!trigger || !overlay) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger,
        start: 'top 20%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.to(overlay, {
      scaleX: 1,
      duration: 0.2,
      ease: 'power1.inOut',
    })
      .to(overlay, {
        duration: 0.1,
      })
      .to(overlay, {
        scaleX: 0,
        duration: 0.2,
        ease: 'power1.inOut',
        onStart: () => {
          gsap.set(overlay, { transformOrigin: 'right center' });
        },
      });

    return () => {
      tl.kill();
    };
  }, [triggerRef]);

  return (
    <div
      ref={overlayRef}
      className="flashbang"
      style={{ transformOrigin: 'left center' }}
    />
  );
}
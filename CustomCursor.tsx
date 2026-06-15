import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
        ease: 'power2.out',
      });
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
      });
    };

    const onMouseEnterInteractive = () => {
      isHovering.current = true;
      gsap.to(cursor, { scale: 0.5, duration: 0.2 });
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 });
    };

    const onMouseLeaveInteractive = () => {
      isHovering.current = false;
      gsap.to(cursor, { scale: 1, duration: 0.2 });
      gsap.to(ring, { scale: 0.5, opacity: 0.5, duration: 0.3 });
    };

    window.addEventListener('mousemove', onMouseMove);

    const interactives = document.querySelectorAll('a, button, [data-cursor-hover], input, textarea, .pixel-border');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[99999]"
        style={{
          backgroundColor: 'var(--magenta)',
          boxShadow: '0 0 10px var(--magenta), 0 0 20px var(--magenta)',
          transform: 'translate(-50%, -50%)',
          marginLeft: '-4px',
          marginTop: '-4px',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[99998] opacity-50"
        style={{
          border: '2px dashed var(--magenta)',
          transform: 'translate(-50%, -50%) scale(0.5)',
          marginLeft: '-20px',
          marginTop: '-20px',
          transition: 'none',
        }}
      />
    </>
  );
}
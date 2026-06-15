import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function IntroArcade() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const frame = frameRef.current;
    if (!section || !title || !subtitle || !frame) return;

    // Entrance animation
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      frame,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
    )
      .fromTo(
        title,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        subtitle,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

    // Scroll-based exit animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.5,
      },
    });

    scrollTl
      .to(frame, { scale: 1.1, opacity: 0.5, duration: 0.5 }, 0.5)
      .to(title, { y: -100, opacity: 0, duration: 0.5 }, 0.5)
      .to(subtitle, { y: -80, opacity: 0, duration: 0.5 }, 0.55);

    return () => {
      tl.kill();
      scrollTl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div
        ref={frameRef}
        className="pixel-border p-12 md:p-20 text-center relative"
        style={{ borderWidth: '4px' }}
      >
        <h1
          ref={titleRef}
          className="font-display text-5xl md:text-8xl lg:text-9xl text-white tracking-tighter"
          style={{
            textShadow:
              '0 0 40px rgba(102, 205, 170, 0.8), 0 0 80px rgba(102, 205, 170, 0.4), 0 0 120px rgba(102, 205, 170, 0.2)',
          }}
        >
          ENVIROMINATE
        </h1>
        <div ref={subtitleRef} className="mt-6 md:mt-8">
          <div className="liquid-glass inline-block px-8 py-4 rounded-lg">
            <span
              className="font-body text-lg md:text-xl text-white/90 tracking-widest uppercase"
              style={{
                textShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
              }}
            >
              The Environmental Experience
            </span>
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-sage/40" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-sage/40" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-sage/40" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-sage/40" />
    </section>
  );
}
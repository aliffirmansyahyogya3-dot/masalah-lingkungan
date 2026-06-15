import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Rotunda() {
  const sectionRef = useRef<HTMLElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);
  const bottomTextRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topText = topTextRef.current;
    const bottomText = bottomTextRef.current;
    const flash = flashRef.current;
    if (!section || !topText || !bottomText || !flash) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.5,
      },
    });

    tl.to(topText, { y: '-100vh', opacity: 0, duration: 0.4 }, 0)
      .to(bottomText, { y: '100vh', opacity: 0, duration: 0.4 }, 0)
      .to(
        flash,
        {
          opacity: 1,
          duration: 0.1,
          onComplete: () => {
            gsap.to(flash, { opacity: 0, duration: 0.2 });
          },
        },
        0.35
      );

    // Play video when section enters
    const videoTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      },
      onLeaveBack: () => {
        if (videoRef.current) {
          videoRef.current.pause();
        }
      },
    });

    return () => {
      tl.kill();
      videoTrigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ zIndex: 2 }}
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/rotunda-nature.mp4"
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-void/40" />

      {/* Split text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div
          ref={topTextRef}
          className="font-display text-6xl md:text-9xl text-white overflow-hidden"
          style={{ clipPath: 'inset(0 0 50% 0)' }}
        >
          <span className="block text-glow">WHAT'S</span>
        </div>
        <div
          ref={bottomTextRef}
          className="font-display text-6xl md:text-9xl text-white overflow-hidden"
          style={{ clipPath: 'inset(50% 0 0 0)', marginTop: '-0.15em' }}
        >
          <span className="block text-glow">NEXT?</span>
        </div>
      </div>

      {/* Flash overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 bg-white pointer-events-none"
        style={{ opacity: 0 }}
      />
    </section>
  );
}
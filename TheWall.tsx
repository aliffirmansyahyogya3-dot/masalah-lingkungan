import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TheWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cracksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;
    const cracks = cracksRef.current;
    if (!section || !text || !overlay || !cracks) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.5,
      },
    });

    // Flashbang transition
    tl.to(overlay, { opacity: 1, duration: 0.05 }, 0)
      .to(overlay, { opacity: 0, duration: 0.15 }, 0.05);

    // Text scales up and fades
    tl.fromTo(
      text,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
      0.1
    );

    // Cracks appear
    tl.fromTo(
      cracks,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 },
      0.3
    );

    // Wall peels away - overlay fades to reveal video
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
      },
      0.5
    );

    // Play video
    const videoTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      onEnter: () => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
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
      style={{ zIndex: 7 }}
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/wall-mural.mp4"
        muted
        loop
        playsInline
      />

      {/* Concrete wall overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #2a2a2e 0%, #1a1a1e 50%, #2a2a2e 100%)',
          opacity: 1,
        }}
      >
        {/* Concrete texture */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />
      </div>

      {/* Crack effect */}
      <div
        ref={cracksRef}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{ zIndex: 3 }}
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M20,0 Q25,30 20,50 Q15,70 25,100"
            stroke="rgba(102, 205, 170, 0.3)"
            strokeWidth="0.3"
            fill="none"
          />
          <path
            d="M50,0 Q45,40 55,60 Q50,80 48,100"
            stroke="rgba(102, 205, 170, 0.2)"
            strokeWidth="0.2"
            fill="none"
          />
          <path
            d="M80,0 Q75,25 85,45 Q80,65 82,100"
            stroke="rgba(102, 205, 170, 0.25)"
            strokeWidth="0.25"
            fill="none"
          />
          <path
            d="M0,30 Q30,35 50,30 Q70,25 100,35"
            stroke="rgba(102, 205, 170, 0.15)"
            strokeWidth="0.15"
            fill="none"
          />
        </svg>
      </div>

      {/* Center text */}
      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 4 }}
      >
        <div className="text-center px-6">
          <h2
            className="font-display text-5xl md:text-8xl lg:text-9xl text-white"
            style={{
              textShadow:
                '0 0 60px rgba(102, 205, 170, 0.6), 0 0 120px rgba(102, 205, 170, 0.3), 0 4px 30px rgba(0,0,0,0.9)',
            }}
          >
            IT'S TIME
            <br />
            <span className="text-sage">TO ACT</span>
          </h2>
        </div>
      </div>

      {/* Flash overlay */}
      <div
        className="absolute inset-0 bg-white pointer-events-none"
        style={{ opacity: 0, zIndex: 10 }}
        ref={(el) => {
          if (el) {
            gsap.set(el, { opacity: 0 });
          }
        }}
      />
    </section>
  );
}
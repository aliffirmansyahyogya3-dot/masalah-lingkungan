import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function JoinMovement() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const form = formRef.current;
    if (!section || !title || !form) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      title,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    ).fromTo(
      form,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center py-24 md:py-32 overflow-hidden"
      style={{ zIndex: 8, backgroundColor: 'var(--void)' }}
    >
      {/* Decorative gradient orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--sage), transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--magenta), transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Main CTA */}
        <h2
          ref={titleRef}
          className="font-display text-5xl md:text-7xl lg:text-9xl text-white mb-8"
        >
          <span className="block text-glow">DON'T WATCH.</span>
          <span
            className="block text-glow-gold mt-2"
            style={{ color: 'var(--gold)' }}
          >
            ACT.
          </span>
        </h2>

        <p className="font-body text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          The data is clear. The time is now. Join thousands of environmental
          guardians making a measurable difference every single day.
        </p>

        {/* Email signup form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto"
        >
          <div className="relative flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-6 py-4 bg-transparent text-white font-body text-lg outline-none transition-all duration-300"
              style={{
                border: '2px dashed rgba(255, 255, 255, 0.4)',
              }}
              onFocus={(e) => {
                e.target.style.border = '2px solid var(--gold)';
                e.target.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.border = '2px dashed rgba(255, 255, 255, 0.4)';
                e.target.style.boxShadow = 'none';
              }}
              required
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 font-display text-lg tracking-wider transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: 'var(--gold)',
              color: 'var(--void)',
              boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
            }}
            data-cursor-hover
          >
            {submitted ? 'JOINED!' : 'JOIN NOW'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-24 pt-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="font-display text-2xl text-white/80">ENVIROMINATE</div>
            <div className="flex gap-8">
              {['About', 'Data', 'Action', 'Contact'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-sm text-white/50 hover:text-sage transition-colors duration-300 tracking-wider"
                  data-cursor-hover
                >
                  {link.toUpperCase()}
                </a>
              ))}
            </div>
            <div className="font-data text-xs text-white/30">
              © 2025 ENVIROMINATE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
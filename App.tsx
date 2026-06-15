import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import BackgroundShader from './components/BackgroundShader';
import IntroArcade from './sections/IntroArcade';
import Rotunda from './sections/Rotunda';
import ExposureIndex from './sections/ExposureIndex';
import BigBreath from './sections/BigBreath';
import PollutionParticles from './sections/PollutionParticles';
import EcoGrid from './sections/EcoGrid';
import TheWall from './sections/TheWall';
import JoinMovement from './sections/JoinMovement';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Pulse animation for UI elements every 4 seconds
    const pulseInterval = setInterval(() => {
      const glowingElements = document.querySelectorAll('[data-pulse]');
      glowingElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 1 },
          { opacity: 1.2, duration: 0.3, yoyo: true, repeat: 1 }
        );
      });
    }, 4000);

    return () => {
      lenis.destroy();
      clearInterval(pulseInterval);
      gsap.ticker.remove((time: number) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <BackgroundShader />

      <main ref={mainRef} className="relative" style={{ backgroundColor: 'var(--void)' }}>
        <IntroArcade />
        <Rotunda />
        <ExposureIndex />
        <BigBreath />
        <PollutionParticles />
        <EcoGrid />
        <TheWall />
        <JoinMovement />
      </main>
    </>
  );
}
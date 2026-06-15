import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PARTICLE_COUNT = 15000;
const CHARS = 'ABCDXYZPOLUTION';

export default function PollutionParticles() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const clickRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const container = canvasContainerRef.current;
    if (!section || !container) return;

    // Create text atlas
    const textCanvas = document.createElement('canvas');
    textCanvas.width = 1024;
    textCanvas.height = 1024;
    const ctx = textCanvas.getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const glyphMap: Record<string, number> = {};
    for (let i = 0; i < CHARS.length; i++) {
      const char = CHARS[i];
      ctx.font = 'bold 60px "Space Mono"';
      ctx.fillText(char, i * 64 + 32, 512);
      glyphMap[char] = i;
    }
    const imageData = ctx.getImageData(0, 0, 1024, 1024).data;

    // Create texture from canvas
    const texture = new THREE.CanvasTexture(textCanvas);
    texture.needsUpdate = true;

    // Setup Three.js
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Create instanced mesh with simple box geometry
    const geometry = new THREE.BoxGeometry(0.08, 0.12, 0.02);
    const material = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      transparent: true,
      opacity: 0.8,
    });

    const instancedMesh = new THREE.InstancedMesh(
      geometry,
      material,
      PARTICLE_COUNT
    );
    instancedMesh.frustumCulled = false;
    scene.add(instancedMesh);

    // Allocate arrays
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const glyphIndices = new Uint8Array(PARTICLE_COUNT);
    const dummy = new THREE.Object3D();
    const colorFront = new THREE.Color(0xff6600);
    const colorBack = new THREE.Color(0x050508);
    const colorGold = new THREE.Color(0xffd700);

    // Spawn particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const sx = Math.random() * 1024;
      const sy = Math.random() * 1024;
      const alphaIdx = (Math.floor(sy) * 1024 + Math.floor(sx)) * 4 + 3;

      if (imageData[alphaIdx] > 128) {
        const charIndex = Math.floor(sx / 64);
        glyphIndices[i] = charIndex % 15;
        positions[i * 3] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      } else {
        positions[i * 3 + 1] = -1000;
      }
    }

    // Mouse tracking
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onClick = () => {
      clickRef.current = !clickRef.current;
    };

    window.addEventListener('mousemove', onMouseMove);
    container.addEventListener('click', onClick);

    // Visibility observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(section);

    // Animation loop
    let frameId: number;
    const time = { value: 0 };

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!isVisibleRef.current) {
        renderer.render(scene, camera);
        return;
      }

      time.value += 0.016;

      // Mouse damping
      mouseRef.current.x +=
        (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y +=
        (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;
      const isClicking = clickRef.current;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        if (positions[ix + 1] < -500) continue;

        const dx = positions[ix] - mouseX * 5.0;
        const dy = positions[ix + 1] - mouseY * 5.0;
        const dz = positions[ix + 2] - (-2.0);
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.01;

        const force = (0.4 + Math.sin(time.value * 2.0) * 0.1) / dist;
        const dir = isClicking ? -1 : 1;

        velocities[ix] += dx * force * 0.02 * dir;
        velocities[ix + 1] += dy * force * 0.02 * dir;
        velocities[ix + 2] += dz * force * 0.02 * dir;

        velocities[ix] *= 0.96;
        velocities[ix + 1] *= 0.96;
        velocities[ix + 2] *= 0.96;

        positions[ix] += velocities[ix] * 0.01;
        positions[ix + 1] += velocities[ix + 1] * 0.01;
        positions[ix + 2] += velocities[ix + 2] * 0.01;

        // Depth-based color
        const fogDensity = Math.max(
          0.0,
          Math.min(1.0, (positions[ix + 2] + 5.0) / 10.0)
        );

        const c = colorFront.clone().lerp(colorBack, fogDensity);
        if (fogDensity > 0.7) {
          c.lerp(colorGold, (fogDensity - 0.7) / 0.3);
        }
        colors[ix] = c.r;
        colors[ix + 1] = c.g;
        colors[ix + 2] = c.b;

        dummy.position.set(positions[ix], positions[ix + 1], positions[ix + 2]);
        dummy.rotation.z = velocities[ix] * 0.1;
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
        instancedMesh.setColorAt(i, c);
      }

      instancedMesh.instanceMatrix.needsUpdate = true;
      if (instancedMesh.instanceColor) {
        instancedMesh.instanceColor.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // ScrollTrigger for text reveal
    const text = textRef.current;
    if (text) {
      gsap.fromTo(
        text,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ zIndex: 5, backgroundColor: 'var(--void)' }}
    >
      {/* Three.js canvas container */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0"
        style={{ zIndex: 1 }}
      />

      {/* Overlay text */}
      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 2 }}
      >
        <div className="text-center">
          <h2
            className="font-display text-6xl md:text-9xl text-white"
            style={{
              textShadow:
                '0 0 60px rgba(255, 102, 0, 0.8), 0 0 120px rgba(255, 102, 0, 0.4), 0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            CLEAN AIR
          </h2>
          <p className="mt-6 font-body text-white/60 text-lg max-w-lg mx-auto px-6">
            Move your cursor to blow away the pollution particles. Click to reverse
            the airflow.
          </p>
        </div>
      </div>

      {/* Fog overlay at edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(5,5,8,0.8) 100%)',
          zIndex: 3,
        }}
      />
    </section>
  );
}
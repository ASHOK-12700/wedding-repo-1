import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { scrollStore } from '../state/scrollStore';

function createEmberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 246, 214, 0.95)');
    grad.addColorStop(0.35, 'rgba(230, 207, 163, 0.55)');
    grad.addColorStop(1, 'rgba(197, 155, 67, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface Props {
  enabled: boolean;
  reducedMotion: boolean;
}

/**
 * Featherweight ambient Three.js canvas (`~72` drifting golden embers).
 * Zero blocky procedural geometry, zero shadows, zero post-processing;
 * automatically pauses when hidden or scrolled away from hero to preserve 60fps on integrated GPUs.
 */
export const HeroAmbientCanvas: React.FC<Props> = ({ enabled, reducedMotion }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled || reducedMotion || !hostRef.current) return;

    const host = hostRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId: number | null = null;
    let disposed = false;

    try {
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'default',
        depth: false,
        stencil: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);

      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        scrollStore.setRenderMode('2d', 'Switched smoothly to Pure CSS/Image view.');
      });

      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        (host.clientWidth || 1) / Math.max(1, host.clientHeight || 1),
        0.1,
        30,
      );
      camera.position.z = 8;

      const count = 72;
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        speeds[i] = 0.25 + Math.random() * 0.45;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const emberTex = createEmberTexture();
      const mat = new THREE.PointsMaterial({
        map: emberTex,
        size: 0.22,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      let heroInView = true;
      const observer = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 },
      );
      observer.observe(host);

      const onResize = () => {
        if (!renderer || !host) return;
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      let last = performance.now();
      const tick = (now: number) => {
        if (disposed || !renderer) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        if (heroInView && !document.hidden) {
          const posAttr = geo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < count; i++) {
            let y = posAttr.getY(i) + speeds[i] * dt;
            const x = posAttr.getX(i) + Math.sin(now * 0.0008 + i) * 0.08 * dt;
            if (y > 4.2) y = -4.2;
            posAttr.setXY(i, x, y);
          }
          posAttr.needsUpdate = true;
          renderer.render(scene, camera);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      return () => {
        disposed = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener('resize', onResize);
        geo.dispose();
        mat.dispose();
        emberTex.dispose();
        renderer?.dispose();
        if (canvas.parentElement === host) host.removeChild(canvas);
      };
    } catch {
      scrollStore.setRenderMode('2d');
      return undefined;
    }
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return <div ref={hostRef} className="hero-ambient-canvas" aria-hidden="true" />;
};

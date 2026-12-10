'use client';

import { useEffect, useRef, useState } from 'react';
import { createCatRenderer } from './cat-model';

export default function OrangeCat() {
  const catRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cat = catRef.current;
    const hero = cat?.closest('.hero');
    if (!canvas || !cat || !hero) return;

    const catElement = cat;
    const heroElement = hero;
    let renderer: ReturnType<typeof createCatRenderer> | undefined;
    try {
      renderer = createCatRenderer(canvas);
    } catch {
      // Keep the fallback visible and let it move along the same path.
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let contextLost = false;
    let frame = 0;
    let current = 0;
    let target = 0;
    let lastFrame = 0;
    let position = 0;
    let targetPosition = 0;
    function render(time: number) {
      frame = 0;
      if (document.hidden) return;
      // Limit rendering to 30 fps; stop entirely once the scroll pose settles.
      if (time - lastFrame < 32) {
        frame = requestAnimationFrame(render);
        return;
      }
      lastFrame = time;
      current = motion.matches ? 0 : current + (target - current) * 0.2;
      position = motion.matches
        ? 0
        : position + (targetPosition - position) * 0.2;
      if (
        !catElement.hasAttribute('data-following') &&
        heroElement.getBoundingClientRect().bottom <= 0
      )
        return;
      catElement.style.setProperty('--cat-travel', String(position));
      if (renderer && !contextLost) {
        renderer.draw(current);
        setReady(true);
      }
      if (
        !motion.matches &&
        Math.max(
          Math.abs(target - current),
          Math.abs(targetPosition - position),
        ) > 0.001
      ) {
        frame = requestAnimationFrame(render);
      }
    }
    function requestRender() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function scroll() {
      const rect = heroElement.getBoundingClientRect();
      const followStart = Math.min(240, window.innerHeight * 0.35);
      const following = !motion.matches && rect.bottom <= followStart;
      catElement.toggleAttribute('data-following', following);
      if (following) {
        const page = document.documentElement;
        const remaining = Math.max(
          1,
          page.scrollHeight -
            window.innerHeight -
            (window.scrollY + rect.bottom - followStart),
        );
        target =
          0.75 + 0.25 * Math.min(1, (followStart - rect.bottom) / remaining);
      } else {
        targetPosition = Math.max(0, Math.min(1, -rect.top / rect.height));
        target = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight - rect.top) /
              (window.innerHeight + rect.height),
          ),
        );
      }
      requestRender();
    }
    const resize = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      scroll();
    });
    resize.observe(canvas);
    function lost(event: Event) {
      event.preventDefault();
      contextLost = true;
      setReady(false);
    }
    function restored() {
      renderer?.dispose();
      try {
        renderer = createCatRenderer(canvas!);
        contextLost = false;
        requestRender();
      } catch {
        setReady(false);
      }
    }
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', requestRender);
    motion.addEventListener('change', scroll);
    scroll();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', requestRender);
      motion.removeEventListener('change', scroll);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={catRef}
      className="orange-cat"
      role="img"
      aria-label="A cute orange 3D tabby cat waving its paw as you scroll"
    >
      <canvas
        ref={canvasRef}
        className="orange-cat-canvas"
        aria-hidden="true"
      />
      {!ready && (
        <span className="orange-cat-fallback" aria-hidden="true">
          🐈
        </span>
      )}
    </div>
  );
}

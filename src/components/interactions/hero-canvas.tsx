"use client";

import { useEffect, useRef } from "react";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Three.js hero backdrop: a field of points rippling like a topographic
 * surface, tinted by the site's ink/accent tokens and reacting gently to
 * the pointer. Deliberately lightweight:
 * - three is dynamically imported (code-split; nothing blocks first paint)
 * - DPR capped at 1.5, particle count scaled to viewport area
 * - pauses when the hero is off-screen (IntersectionObserver)
 * - renders nothing under reduced-motion or without WebGL
 */
export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const mount = mountRef.current;
    if (!mount) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const THREE = await import("three");
      if (cancelled || !mount.isConnected) return;

      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          powerPreference: "low-power",
        });
      } catch {
        return; // WebGL unavailable — hero stays typographic.
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
      camera.position.set(0, 3.2, 11);
      camera.lookAt(0, 0, 0);

      // Theme-aware colours read once from CSS custom properties.
      const styles = getComputedStyle(document.documentElement);
      const ink = new THREE.Color(styles.getPropertyValue("--foreground").trim() || "#171512");
      const accent = new THREE.Color(styles.getPropertyValue("--accent").trim() || "#d93a0e");

      const cols = Math.min(110, Math.max(48, Math.round(width / 16)));
      const rows = Math.min(64, Math.max(28, Math.round(height / 16)));
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const spreadX = 26;
      const spreadZ = 15;
      let p = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          positions[p] = (x / (cols - 1) - 0.5) * spreadX;
          positions[p + 1] = 0;
          positions[p + 2] = (y / (rows - 1) - 0.5) * spreadZ;
          const mixAccent = Math.random() < 0.14;
          const c = mixAccent ? accent : ink;
          colors[p] = c.r;
          colors[p + 1] = c.g;
          colors[p + 2] = c.b;
          p += 3;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      });
      const points = new THREE.Points(geometry, material);
      points.rotation.x = -0.42;
      scene.add(points);

      let pointerX = 0;
      let pointerY = 0;
      let targetX = 0;
      let targetY = 0;
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        targetX = (event.clientX / window.innerWidth - 0.5) * 0.35;
        targetY = (event.clientY / window.innerHeight - 0.5) * 0.22;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      let raf = 0;
      let visible = true;
      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        const pos = geometry.getAttribute("position") as InstanceType<typeof THREE.BufferAttribute>;
        for (let i = 0; i < count; i++) {
          const x = positions[i * 3] ?? 0;
          const z = positions[i * 3 + 2] ?? 0;
          pos.setY(i, Math.sin(x * 0.45 + t * 0.9) * 0.22 + Math.cos(z * 0.55 + t * 0.7) * 0.18);
        }
        pos.needsUpdate = true;
        pointerX += (targetX - pointerX) * 0.045;
        pointerY += (targetY - pointerY) * 0.045;
        points.rotation.y = pointerX;
        points.rotation.x = -0.42 - pointerY;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      const io =
        "IntersectionObserver" in window
          ? new IntersectionObserver(([e]) => {
              visible = e?.isIntersecting ?? true;
            })
          : null;
      if (io) io.observe(mount);

      const onResize = () => {
        const w = mount.clientWidth || window.innerWidth;
        const h = mount.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        io?.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pointerFine, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="animate-enter pointer-events-none absolute inset-0 overflow-hidden opacity-45 [mask-image:radial-gradient(75%_65%_at_50%_38%,black,transparent)]"
    />
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

function PrismBackgroundComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseTarget = useRef<[number, number]>([0, 0]);
  const lastTime = useRef<number>(0);
  const isFirstMove = useRef<boolean>(true);
  const cachedRect = useRef<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDestroyed = false;
    let isVisible = true;
    let rafId: number | null = null;

    // Cap DPR at 1.25 for background shader: delivers identical visual fidelity
    // while reducing fragment shader evaluations by up to 60% on Retina/4K screens.
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 1.25);

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr,
        alpha: true,
        antialias: false, // background blur/noise doesn't need MSAA antialias
        powerPreference: "low-power",
      });
    } catch (e) {
      console.warn("WebGL not supported or context creation failed:", e);
      return;
    }

    const gl = renderer.gl;

    const canvas = gl.canvas;
    if (!(canvas instanceof HTMLCanvasElement)) return;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const vertexShader = `
      attribute vec2 position;
      attribute vec2 uv;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentShader = `
      #ifdef GL_ES
      precision mediump float;
      #endif

      uniform vec3 iResolution;
      uniform vec2 iMouse;
      uniform float iTime;

      uniform float uAngle;
      uniform float uNoise;
      uniform float uBlindCount;
      uniform float uSpotlightRadius;
      uniform float uSpotlightSoftness;
      uniform float uSpotlightOpacity;
      uniform float uMirror;
      uniform float uDistort;
      uniform float uShineFlip;
      uniform vec3 uColor0;
      uniform vec3 uColor1;
      uniform vec3 uColor2;

      varying vec2 vUv;

      float rand(vec2 co){
        return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453);
      }

      vec2 rotate2D(vec2 p, float a){
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c) * p;
      }

      vec3 getGradientColor(float t){
        float tt = clamp(t, 0.0, 1.0);
        float scaled = tt * 2.0;
        float f = fract(scaled);

        if (scaled < 1.0) return mix(uColor0, uColor1, f);
        return mix(uColor1, uColor2, f);
      }

      void mainImage( out vec4 fragColor, in vec2 fragCoord ) {
        vec2 uv0 = fragCoord.xy / iResolution.xy;

        float aspect = iResolution.x / iResolution.y;
        vec2 p = uv0 * 2.0 - 1.0;
        p.x *= aspect;
        vec2 pr = rotate2D(p, uAngle);
        pr.x /= aspect;
        vec2 uv = pr * 0.5 + 0.5;

        vec2 uvMod = uv;
        if (uDistort > 0.0) {
          float a = uvMod.y * 6.0;
          float b = uvMod.x * 6.0;
          float w = 0.01 * uDistort;
          uvMod.x += sin(a) * w;
          uvMod.y += cos(b) * w;
        }
        float t = uvMod.x;
        if (uMirror > 0.5) {
          t = 1.0 - abs(1.0 - 2.0 * fract(t));
        }
        vec3 base = getGradientColor(t);

        vec2 offset = vec2(iMouse.x / iResolution.x, iMouse.y / iResolution.y);
        float d = length(uv0 - offset);
        float r = max(uSpotlightRadius, 1e-4);
        float dn = d / r;
        float spot = (1.0 - 2.0 * pow(dn, uSpotlightSoftness)) * uSpotlightOpacity;
        vec3 cir = vec3(spot);
        float stripe = fract(uvMod.x * max(uBlindCount, 1.0));
        if (uShineFlip > 0.5) stripe = 1.0 - stripe;
        vec3 ran = vec3(stripe);

        vec3 col = cir + base - ran;
        col += (rand(gl_FragCoord.xy + iTime) - 0.5) * uNoise;

        fragColor = vec4(col, 1.0);
      }

      void main() {
        vec4 color;
        mainImage(color, vUv * iResolution.xy);
        gl_FragColor = color;
      }
    `;

    // #30af5b -> [0.188, 0.686, 0.357]
    // #09090b -> [0.035, 0.035, 0.043]
    // #27272a -> [0.153, 0.153, 0.165]
    const uniforms = {
      iResolution: { value: [gl.drawingBufferWidth || 1, gl.drawingBufferHeight || 1, 1] },
      iMouse: { value: [(gl.drawingBufferWidth || 1) * 0.5, (gl.drawingBufferHeight || 1) * 0.5] },
      iTime: { value: 0 },
      uAngle: { value: (45 * Math.PI) / 180 },
      uNoise: { value: 0.3 },
      uBlindCount: { value: 12 },
      uSpotlightRadius: { value: 0.62 },
      uSpotlightSoftness: { value: 0.82 },
      uSpotlightOpacity: { value: 0.6 },
      uMirror: { value: 0 },
      uDistort: { value: 0.2 },
      uShineFlip: { value: 1 },
      uColor0: { value: [0.188, 0.686, 0.357] },
      uColor1: { value: [0.035, 0.035, 0.043] },
      uColor2: { value: [0.153, 0.153, 0.165] },
    };

    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms,
    });

    const geometry = new Triangle(gl);
    const mesh = new Mesh(gl, { geometry, program });

    const updateCachedRect = () => {
      if (!container || isDestroyed) return;
      const rect = container.getBoundingClientRect();
      cachedRect.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    };

    const handleResize = () => {
      if (!container || isDestroyed || !renderer || !gl) return;
      updateCachedRect();
      const { width, height } = cachedRect.current;
      if (width <= 0 || height <= 0) return;

      renderer.setSize(width, height);
      uniforms.iResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight, 1];

      if (isFirstMove.current && gl.drawingBufferWidth > 0 && gl.drawingBufferHeight > 0) {
        isFirstMove.current = false;
        const centerX = gl.drawingBufferWidth * 0.5;
        const centerY = gl.drawingBufferHeight * 0.5;
        uniforms.iMouse.value = [centerX, centerY];
        mouseTarget.current = [centerX, centerY];
      }
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // High performance pointer movement: Uses cached rect to avoid getBoundingClientRect layout thrashing
    const updateMouseCoords = (clientX: number, clientY: number) => {
      if (isDestroyed || !gl) return;
      const { left, top, width, height } = cachedRect.current;
      if (width <= 0 || height <= 0) return;

      const activeDpr = renderer?.dpr || 1;
      const x = (clientX - left) * activeDpr;
      const y = (height - (clientY - top)) * activeDpr;

      mouseTarget.current = [x, y];
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateMouseCoords(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        updateMouseCoords(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const render = (time: number) => {
      if (isDestroyed || !renderer) return;

      // If offscreen or tab hidden, pause RAF loop to free CPU & GPU
      if (!isVisible) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(render);

      uniforms.iTime.value = time * 0.001;

      if (lastTime.current === 0) lastTime.current = time;
      const dt = (time - lastTime.current) / 1000;
      lastTime.current = time;

      // Smooth exponential lerp dampening
      const factor = Math.min(1, 1 - Math.exp(-dt / Math.max(1e-4, 0.15)));
      const target = mouseTarget.current;
      const current = uniforms.iMouse.value;

      current[0] += (target[0] - current[0]) * factor;
      current[1] += (target[1] - current[1]) * factor;

      try {
        renderer.render({ scene: mesh });
      } catch (err) {
        // Silently swallow render error during context loss
      }
    };

    // IntersectionObserver: Pause RAF when hero section is scrolled out of viewport
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;

        if (isVisible && !wasVisible && !isDestroyed) {
          lastTime.current = performance.now();
          if (rafId === null) {
            rafId = requestAnimationFrame(render);
          }
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Tab visibility change: Pause RAF when user switches browser tabs
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isVisible = false;
      } else if (!isDestroyed && containerRef.current) {
        isVisible = true;
        lastTime.current = performance.now();
        if (rafId === null) {
          rafId = requestAnimationFrame(render);
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Start render loop
    rafId = requestAnimationFrame(render);

    return () => {
      isDestroyed = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      // Clean WebGL context destruction to eliminate memory leak on route change
      if (gl) {
        const loseContextExt = gl.getExtension("WEBGL_lose_context");
        if (loseContextExt) {
          loseContextExt.loseContext();
        }
      }

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 opacity-40 overflow-hidden hidden dark:block pointer-events-none">
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden relative"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}

export const PrismBackground = React.memo(PrismBackgroundComponent);

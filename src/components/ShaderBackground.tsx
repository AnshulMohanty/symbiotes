"use client";

/**
 * ShaderBackground — the page's ONE WebGL moment (hero only).
 *
 * A single full-screen fragment shader: slow drifting "fields" that glow lime
 * over black — generative, brand-colored, GPU-cheap (raw WebGL, no three.js, no
 * deps). Dynamically imported with ssr:false by the Hero so it never blocks
 * first paint.
 *
 * Perf/a11y guards:
 *  - rAF only runs while the canvas is on-screen (IntersectionObserver).
 *  - prefers-reduced-motion → render a single static frame, no loop.
 *  - DPR capped at 1.5; context + listeners cleaned up on unmount.
 */

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

// Dark futuristic "energy field": thin lime filaments + soft bloom flowing over
// deep black. Mostly dark (keeps text readable, no whitish wash) — the lime only
// shows as bright thin veins, never a flat glow.
const FRAG = `precision highp float;
uniform vec2 u_res; uniform float u_time;
const vec3 LIME = vec3(0.667, 1.0, 0.012); // #aaff03
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c, -s, s, c); }
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_res.x / u_res.y;
  float t = u_time * 0.06;

  // domain-warped flow field
  vec2 q = p * 1.25 * rot(t * 0.2);
  float f = 0.0;
  f += sin(q.x * 2.0 + t) * 0.5;
  f += sin(q.y * 1.7 - t * 1.2 + sin(q.x * 1.3)) * 0.5;
  f += sin((q.x + q.y) * 1.1 + t * 0.7) * 0.4;

  float vein = smoothstep(0.11, 0.0, abs(f));        // sharp bright filament
  float halo = smoothstep(0.95, 0.0, abs(f)) * 0.16; // soft wide bloom

  vec3 col = vec3(0.0);
  col += LIME * vein * 0.7;
  col += LIME * halo;
  col += LIME * 0.012 * (1.0 - uv.y);                // barely-there base tint

  // vignette biased toward the headline side → keeps it darkest/most readable
  col *= 1.0 - 0.62 * length(uv - vec2(0.34, 0.42));
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // Full-screen triangle.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = (timeMs: number) => {
      gl.uniform1f(uTime, timeMs / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let raf = 0;
    let visible = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = (t: number) => {
      resize();
      draw(t);
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };

    // Pause the loop when the hero scrolls out of view.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduce && !raf) raf = requestAnimationFrame(loop);
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    window.addEventListener("resize", resize);

    if (reduce) {
      // One static frame only.
      resize();
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="block h-full w-full" />;
}

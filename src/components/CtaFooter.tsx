import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Hls from "hls.js";

function FlowingWaves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { depth: false, antialias: false });
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    const attach = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    };
    attach(gl.VERTEX_SHADER, `
      attribute vec2 position;
      varying mediump vec2 uv;
      void main() {
        uv = position * .5 + .5;
        gl_Position = vec4(position, 0., 1.);
      }`);
    attach(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying mediump vec2 uv;
      uniform float time;
      uniform float pixel;
      void main() {
        float x = uv.x;
        float t = time;
        vec3 light = vec3(0.);
        for (int i = 0; i < 3; i++) {
          float k = float(i);
          float phase = x * 6.28 + k * 1.9 + t * (.32 + .08*k);
          float y = .5 + .19*sin(phase) + .07*cos(phase*2.0 - t);
          float width = .02 + .12*abs(sin(phase + t*.4));
          float d = abs(uv.y-y);
          float lines = abs(fract(d/width*7.)-.5);
          float edge = 1.-smoothstep(.02, .02+min(.47, pixel*7./width), lines);
          float veil = 1.-smoothstep(0., width, d);
          vec3 hue = mix(vec3(.12,.67,1.),vec3(.75,.28,1.),.5+.5*sin(phase+k));
          light += hue * (veil*(.19+.52*edge) + .24*exp(-35.*d));
        }
        float mask = smoothstep(.08,.53,length((uv-.5)*vec2(1.1,1.45)));
        gl_FragColor = vec4(light*(.2+.8*mask),1.);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "time");
    const pixel = gl.getUniformLocation(program, "pixel");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = -Infinity;
    const draw = (now: number) => {
      if (now - last >= 32) {
        gl.uniform1f(time, reduced.matches ? 0 : (now / 1000) % (Math.PI * 50));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        last = now;
      }
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = -Infinity;
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(canvas.clientWidth, 1));
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(pixel, 1 / canvas.height);
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 z-0 h-full w-full pointer-events-none mix-blend-screen" />;
}

const CtaFooter = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    let hls: Hls | undefined;
    video.muted = true;

    const play = () => {
      if (video.paused) void video.play().catch(() => {
        // Autoplay may require a user gesture.
      });
    };

    video.addEventListener("canplay", play);
    window.addEventListener("pointerup", play);
    window.addEventListener("keydown", play);

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (Hls.isSupported()) {
      hls = new Hls();
      hls.attachMedia(video);
      hls.loadSource(src);
    }

    return () => {
      window.removeEventListener("pointerup", play);
      window.removeEventListener("keydown", play);
      video.removeEventListener("canplay", play);
      hls?.destroy();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return (
    <section className="relative py-32 px-6 md:px-16 lg:px-24 text-center overflow-hidden">
      {/* Background HLS Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <FlowingWaves />

      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: '200px', background: 'linear-gradient(to bottom, black, transparent)' }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: '200px', background: 'linear-gradient(to top, black, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.85] max-w-3xl mx-auto mb-4">
          Libreo.
        </h2>
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          We don't just build software.{" "}
          <br className="hidden sm:inline" />
          We give souls to software through creativity, purpose, and innovation.
        </p>
        <div className="flex items-center justify-center">
          <a
            href="https://github.com/Devfacticons"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-strong rounded-full px-8 py-3.5 text-sm md:text-base font-medium text-white inline-flex items-center gap-2.5 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all font-body cursor-pointer"
          >
            Join with us
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        {/* Footer */}
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 font-body font-light text-xs">
            &copy; 2026 Libreo. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a key={link} href="#" className="text-white/40 hover:text-white/70 font-body font-light text-xs transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;

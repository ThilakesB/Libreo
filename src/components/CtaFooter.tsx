import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Hls from "hls.js";

const CtaFooter = () => {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.on(Hls.Events.ERROR, (_, error) => {
        if (error.fatal) setPlaying(false);
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  return (
    <section className="relative py-32 px-6 md:px-16 lg:px-24 text-center overflow-hidden">
      {!playing && (
        <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none">
          {[0, 1].map(layer => (
            <g key={layer} className="hero-wave" fill="none" stroke="#a9d6ee">
              {Array.from({ length: 36 }, (_, i) => {
                const y = 350 + i * 3;
                const amplitude = 290 - i * 9;
                const cycle = `c400 ${-amplitude} 800 ${amplitude} 1200 0`;
                return (
                  <path key={i} opacity={0.38 - i * 0.009}
                    d={`M0 ${y} ${cycle} ${cycle}`} />
                );
              })}
            </g>
          ))}
        </svg>
      )}
      <video
        ref={videoRef}
        onPlaying={() => setPlaying(true)}
        onWaiting={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
        style={{ opacity: playing ? 1 : 0 }}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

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

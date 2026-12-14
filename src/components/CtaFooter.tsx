import { ArrowUpRight } from "lucide-react";
import { CloudShader } from "@/components/ui/cloud-shader";

const CtaFooter = () => {
  return (
    <section className="relative py-32 px-6 md:px-16 lg:px-24 text-center overflow-hidden">
      {/* Background Cloud Shader */}
      <CloudShader className="!absolute inset-0 h-full w-full z-0" />

      {/* Subtle dark scrim for text contrast */}
      <div className="absolute inset-0 bg-black/35 z-[1] pointer-events-none" />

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

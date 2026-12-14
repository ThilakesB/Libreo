import founderPhoto from "../../Thefounderoflibreo.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactLenis from "lenis/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export interface CardData {
  id: number | string;
  image: string;
  fallbackImage?: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export interface StickyCard002Props {
  cards?: CardData[];
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
}

const defaultCardsData: CardData[] = [
  {
    id: 1,
    image: founderPhoto,
    fallbackImage: `${import.meta.env.BASE_URL}Thefounderoflibreo.png`,
    alt: "The Founder of Libreo",
    title: "The Founder of Libreo",
    subtitle: "01 / Founder & Lead",
  },
  {
    id: 2,
    image: `${import.meta.env.BASE_URL}2nd-card.jpeg`,
    fallbackImage: `${import.meta.env.BASE_URL}2nd card.jpeg`,
    alt: "Full Stack Engineer",
    title: "Full Stack Engineer",
    subtitle: "02 / Full Stack",
  },
  {
    id: 3,
    image: `${import.meta.env.BASE_URL}3rd-card.jpeg`,
    fallbackImage: `${import.meta.env.BASE_URL}3rd card.jpeg`,
    alt: "UI/UX Designer",
    title: "UI/UX Designer",
    subtitle: "03 / UI & UX",
  },
  {
    id: 4,
    image: `${import.meta.env.BASE_URL}4th-card.png`,
    fallbackImage: `${import.meta.env.BASE_URL}4th card.png`,
    alt: "DevOps Engineer",
    title: "DevOps Engineer",
    subtitle: "04 / DevOps & Cloud",
  },
  {
    id: 5,
    image: `${import.meta.env.BASE_URL}5th-card.png`,
    fallbackImage: `${import.meta.env.BASE_URL}5th card.png`,
    alt: "Hardware Engineer",
    title: "Hardware Engineer",
    subtitle: "05 / Hardware & IoT",
  },
  {
    id: 6,
    image: `${import.meta.env.BASE_URL}6th-card.png`,
    fallbackImage: `${import.meta.env.BASE_URL}6th card.png`,
    alt: "Systems Architect",
    title: "Systems Architect",
    subtitle: "06 / Systems & Backend",
  },
  {
    id: 7,
    image: `${import.meta.env.BASE_URL}7th-card.png`,
    fallbackImage: `${import.meta.env.BASE_URL}7th card.png`,
    alt: "AI & Product Engineer",
    title: "AI & Product Engineer",
    subtitle: "07 / AI & Product",
  },
];

const StickyCard002 = ({
  cards = defaultCardsData,
  className,
  containerClassName,
  imageClassName,
}: StickyCard002Props) => {
  const container = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const imageElements = imageRefs.current.slice(0, cards.length);
      const totalCards = imageElements.length;

      if (!imageElements[0]) return;

      // Float photos independently of the scroll transforms and captions.
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pillar-photo",
          { scale: 0.94, yPercent: -3 },
          {
            scale: 0.94,
            yPercent: 3,
            duration: 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
        );
      }, container.current!);

      if (totalCards === 1) return () => media.revert();

      gsap.set(imageElements[0], { yPercent: 0, scale: 1, rotation: 0 });

      for (let i = 1; i < totalCards; i++) {
        if (!imageElements[i]) continue;
        gsap.set(imageElements[i], { yPercent: 100, scale: 1, rotation: 0 });
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".sticky-cards",
          start: "top top",
          end: () => `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < totalCards - 1; i++) {
        const currentImage = imageElements[i];
        const nextImage = imageElements[i + 1];
        const position = i;
        if (!currentImage || !nextImage) continue;

        scrollTimeline.to(
          currentImage,
          {
            scale: 0.7,
            rotation: 5,
            duration: 1,
            ease: "none",
          },
          position,
        );

        scrollTimeline.to(
          nextImage,
          {
            yPercent: 0,
            duration: 1,
            ease: "none",
          },
          position,
        );
      }

      // useGSAP reverts this component's timeline and pin on cleanup.
      return () => media.revert();
    },
    { scope: container, dependencies: [cards], revertOnUpdate: true },
  );

  return (
    <div className={cn("relative min-h-screen w-full bg-black text-white", className)} ref={container}>
      <div className="sticky-cards relative flex h-screen w-full flex-col items-center justify-center overflow-hidden p-4 lg:p-8">
        <div className="mb-6 text-center">
          <span className="text-xs uppercase tracking-widest text-white/50 font-body">The Pillars</span>
          <h2 className="text-3xl md:text-5xl font-heading italic text-white mt-1">The Pillars of Libreo</h2>
        </div>

        <div
          className={cn(
            "relative h-[min(70svh,115vw)] w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl overflow-hidden rounded-2xl shadow-2xl border border-white/10",
            containerClassName,
          )}
        >
          {cards.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
              className={cn(
                "absolute inset-0 h-full w-full overflow-hidden rounded-2xl bg-black",
                imageClassName,
              )}
            >
              <img
                src={card.image}
                onError={(event) => {
                  const photo = event.currentTarget;
                  if (card.fallbackImage && photo.getAttribute("src") !== card.fallbackImage) {
                    photo.src = card.fallbackImage;
                  }
                }}
                alt={card.alt || ""}
                className="pillar-photo h-full w-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
              {(card.title || card.subtitle) && (
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  {card.subtitle && (
                    <p className="text-xs font-body uppercase tracking-wider text-white/60 mb-1">
                      {card.subtitle}
                    </p>
                  )}
                  {card.title && (
                    <h3 className="text-2xl md:text-3xl font-heading italic text-white">
                      {card.title}
                    </h3>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/40 font-body animate-pulse">
          Scroll down to reveal cards ↓
        </p>
      </div>
    </div>
  );
};

const Skiper17 = () => {
  return (
    <ReactLenis root>
      <div className="min-h-screen w-full bg-black">
        <StickyCard002 />
      </div>
    </ReactLenis>
  );
};

export { Skiper17, StickyCard002 };
export default Skiper17;

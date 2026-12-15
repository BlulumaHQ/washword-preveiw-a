import type { ReactNode } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import richmondImg from "@/assets/hero-richmond.webp";
import chilliwackImg from "@/assets/hero-chilliwack.webp";
import abbotsfordImg from "@/assets/hero-abbotsford.webp";
import surreyImg from "@/assets/hero-surrey.webp";

// H03 Kinetic Statement — one giant statement per slide.
// Fixed header is h-16 / md:h-20, so the hero sits below it (mt) and the heights subtract it.
// phone: 100svh-64-120 · tablet portrait: min(70svh,640) · laptop/desktop: min(80svh,750, 100svh-80-64), never <460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-144px)))]";

type CopyProps = {
  eyebrow: string;
  statement: ReactNode;
  body: string;
  main?: boolean;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

function Statement({ eyebrow, statement, body, main = false, primary, secondary }: CopyProps) {
  const H = main ? "h1" : "h2";
  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-4 pb-14 md:px-8 md:pb-16">
      <p data-hero-in className="text-[11px] font-bold uppercase tracking-[0.24em] text-wash-sky md:text-xs">
        {eyebrow}
      </p>
      <H
        data-hero-title
        className={`mt-4 font-black uppercase leading-[0.86] tracking-[-0.04em] text-white ${
          main ? "text-[clamp(52px,9.6vw,148px)]" : "text-[clamp(60px,12.5vw,196px)]"
        }`}
      >
        {statement}
      </H>
      <div className="mt-6 flex flex-col gap-6 md:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <p data-hero-in className="max-w-md text-base leading-relaxed text-white/85 md:text-lg">
          {body}
        </p>
        <div data-hero-in className="flex flex-wrap gap-3">
          <a
            href={primary.href}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-wash-blue-dark md:px-7 md:py-4 md:text-base"
          >
            <MapPin className="h-5 w-5" />
            {primary.label}
          </a>
          <a
            href={secondary.href}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20 md:px-7 md:py-4 md:text-base"
          >
            {secondary.label}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
}

const find = { label: "Find a Location", href: "#locations" };

const SLIDES: HeroSlide[] = [
  {
    kind: "designed",
    canvas: "dots",
    reveal: "fade",
    textFx: "chars",
    content: (
      <Statement
        main
        eyebrow="Washworld · 5 locations across BC"
        statement={
          <>
            Clean car.
            <br />
            Fast stop.
            <br />
            <span className="text-wash-blue">Open 24/7.</span>
          </>
        }
        body="Find your nearest Washworld, choose the right wash in seconds, and get back on the road with a cleaner, shinier car."
        primary={find}
        secondary={{ label: "Compare Wash Packages", href: "#pricing" }}
      />
    ),
  },
  {
    kind: "photo",
    src: richmondImg,
    alt: "Washworld touchless car wash in Richmond, BC",
    reveal: "shutters",
    textFx: "words",
    content: (
      <Statement
        eyebrow="01 · Touchless wash"
        statement={
          <>
            Touch
            <span className="text-wash-blue">less.</span>
          </>
        }
        body="A fast, no-contact clean with high-pressure water. Best for light dirt and quick maintenance washes."
        primary={find}
        secondary={{ label: "Which wash is right?", href: "#wash-types" }}
      />
    ),
  },
  {
    kind: "photo",
    src: chilliwackImg,
    alt: "Washworld soft cloth automatic car wash in Chilliwack, BC",
    reveal: "circle",
    textFx: "blur",
    content: (
      <Statement
        eyebrow="02 · Soft cloth wash"
        statement={
          <>
            Soft
            <br />
            <span className="text-wash-blue">cloth.</span>
          </>
        }
        body="A more thorough clean for mud, road grime and buildup, with a polished finish when you drive out."
        primary={find}
        secondary={{ label: "See Wash Packages", href: "/bundle-promotions" }}
      />
    ),
  },
  {
    kind: "photo",
    src: abbotsfordImg,
    alt: "Washworld car wash bays in Abbotsford, BC",
    reveal: "diagonal",
    textFx: "lines",
    content: (
      <Statement
        eyebrow="03 · Open 24 hours"
        statement={
          <>
            Any
            <br />
            <span className="text-wash-blue">hour.</span>
          </>
        }
        body="Early shift or late drive home, the bays are open. No appointment, no waiting for us to open."
        primary={find}
        secondary={{ label: "Car wash FAQ", href: "#faq" }}
      />
    ),
  },
  {
    kind: "photo",
    src: surreyImg,
    alt: "Washworld car wash in Newton, Surrey, BC",
    reveal: "zoom",
    textFx: "words",
    content: (
      <Statement
        eyebrow="04 · Newton · Richmond · Abbotsford · Maple Ridge · Chilliwack"
        statement={
          <>
            <span className="text-wash-blue">5</span> stops.
          </>
        }
        body="One is on your way. There is a Washworld near you across the Lower Mainland and the Fraser Valley. Pick the closest and go."
        primary={find}
        secondary={{ label: "Compare Wash Packages", href: "#pricing" }}
      />
    ),
  },
];

const HeroSection = () => (
  <HeroStage
    slides={SLIDES}
    className={`mt-16 bg-wash-navy md:mt-20 ${HERO_H}`}
    overlay="linear-gradient(90deg, rgba(12,26,48,.88) 0%, rgba(12,26,48,.68) 55%, rgba(12,26,48,.5) 100%)"
    designedBg="radial-gradient(110% 90% at 85% 20%, #1f4f93 0%, #163259 45%, #0f2240 100%)"
    canvasColor="#8cc4ff"
    accent="#3b8bea"
  />
);

export default HeroSection;

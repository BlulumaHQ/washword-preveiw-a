import type React from "react";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import richmondImg from "@/assets/hero/washworld-richmond-touchless-car-wash.webp";
import chilliwackImg from "@/assets/hero/washworld-chilliwack-soft-cloth-car-wash.webp";
import mapleRidgeImg from "@/assets/hero/washworld-maple-ridge-touchless-car-wash.webp";

// H03 Kinetic Statement — one giant statement per slide.
// Header is fixed (64px mobile / 80px desktop), so the hero sits below it.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(480px,min(80svh,750px,calc(100svh-140px)))]";

type Cta = { label: string; href: string; icon?: "pin" | "phone" };

function Statement({
  eyebrow,
  title,
  body,
  main = false,
  ctas,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  main?: boolean;
  ctas: [Cta, Cta];
}) {
  const H = main ? "h1" : "h2";
  const [a, b] = ctas;
  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-4 pb-12 md:px-8">
      <p data-hero-in className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8cc0ff] md:text-xs">
        <span className="h-px w-8 bg-[#8cc0ff]" />
        {eyebrow}
      </p>
      <H
        data-hero-title
        className="mt-4 font-black uppercase leading-[0.86] tracking-[-0.045em] text-white text-[clamp(40px,10.5vw,124px)]"
      >
        {title}
      </H>
      <p data-hero-in className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:mt-7 md:text-xl">
        {body}
      </p>
      <div data-hero-in className="mt-6 flex flex-wrap gap-3 md:mt-9 md:gap-4">
        <a
          href={a.href}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-wash-blue-dark md:px-8 md:py-4 md:text-base"
        >
          {a.icon === "pin" && <MapPin className="h-5 w-5" />}
          {a.icon === "phone" && <Phone className="h-5 w-5" />}
          {a.label}
        </a>
        <a
          href={b.href}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20 md:px-8 md:py-4 md:text-base"
        >
          {b.icon === "phone" && <Phone className="h-5 w-5" />}
          {b.label}
          {!b.icon && <ArrowRight className="h-5 w-5" />}
        </a>
      </div>
    </div>
  );
}

const Blue = ({ children }: { children: React.ReactNode }) => <span className="text-[#4a9bff]">{children}</span>;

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
        title={
          <>
            Clean car.
            <br />
            Fast stop.
            <br />
            <Blue>Open 24/7.</Blue>
          </>
        }
        body="Find your nearest Washworld, choose the right wash in seconds, and get back on the road with a cleaner, shinier car."
        ctas={[
          { label: "Find a Location", href: "#locations", icon: "pin" },
          { label: "Compare Wash Packages", href: "#pricing" },
        ]}
      />
    ),
  },
  {
    kind: "photo",
    src: richmondImg,
    alt: "Washworld Richmond touchless car wash bays",
    reveal: "shutters",
    textFx: "blur",
    content: (
      <Statement
        eyebrow="Touchless wash · Richmond"
        title={
          <>
            No brushes.
            <br />
            <Blue>No scratches.</Blue>
          </>
        }
        body="High-pressure water and foam do the work. Nothing touches your paint."
        ctas={[
          { label: "Compare Wash Packages", href: "#pricing" },
          { label: "Touchless vs Soft Cloth", href: "#wash-types" },
        ]}
      />
    ),
  },
  {
    kind: "photo",
    src: chilliwackImg,
    alt: "Washworld Chilliwack soft cloth automatic car wash",
    reveal: "circle",
    textFx: "chars",
    content: (
      <Statement
        eyebrow="Soft cloth automatic · Chilliwack"
        title={
          <>
            Deep clean.
            <br />
            <Blue>Gentle touch.</Blue>
          </>
        }
        body="Soft cloth lifts road grime the spray can't reach. Pick the wash that suits your car."
        ctas={[
          { label: "See Wash Packages", href: "/bundle-promotions" },
          { label: "Compare Prices", href: "#pricing" },
        ]}
      />
    ),
  },
  {
    kind: "photo",
    src: mapleRidgeImg,
    alt: "Washworld Maple Ridge touchless automatic car wash and polisher",
    reveal: "diagonal",
    textFx: "words",
    content: (
      <Statement
        eyebrow="Surrey · Richmond · Abbotsford · Maple Ridge · Chilliwack"
        title={
          <>
            Always one
            <br />
            <Blue>nearby.</Blue>
          </>
        }
        body="Five locations, open around the clock. Pull in whenever it suits you."
        ctas={[
          { label: "Find a Location", href: "#locations", icon: "pin" },
          { label: "604-507-0829", href: "tel:604-507-0829", icon: "phone" },
        ]}
      />
    ),
  },
];

const HeroSection = () => (
  <div className="bg-wash-navy pt-16 md:pt-20">
    <HeroStage
      slides={SLIDES}
      className={`bg-wash-navy ${HERO_H}`}
      overlay="linear-gradient(90deg, rgba(12,27,46,0.9) 0%, rgba(12,27,46,0.72) 55%, rgba(12,27,46,0.45) 100%)"
      designedBg="radial-gradient(110% 90% at 85% 30%, #1f6fd6 0%, #14407f 38%, #0c1b2e 100%)"
      canvasColor="#7fb8ff"
      accent="#2f80ed"
    />
  </div>
);

export default HeroSection;

import Image from "next/image";

interface HeroProps {
  mobileWorkMenuOpen?: boolean;
}

const heroLetters = [
  { char: "D", className: "text-foreground/80" },
  { char: "A", className: "text-foreground/70" },
  { char: "Y", className: "text-foreground/60" },
  { char: "D", className: "text-foreground/70" },
  { char: "R", className: "text-foreground/80" },
  { char: "E", className: "text-foreground/70" },
  { char: "A", className: "text-foreground/60" },
  { char: "M", className: "text-foreground/50" },
  { char: "T", className: "text-foreground/45" },
  { char: "E", className: "text-foreground/40" },
  { char: "A", className: "text-foreground/35" },
  { char: "M", className: "text-foreground/30" },
];

export function Hero({ mobileWorkMenuOpen = false }: HeroProps) {
  return (
    <section id="home" className="relative h-svh overflow-hidden">
      <Image
        src="/background.webp"
        alt="Background image"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-background/5" />

      <h1
        aria-hidden={mobileWorkMenuOpen}
        className="title absolute left-6 top-[30vh] z-10 text-left text-lg uppercase tracking-[0.4em] text-foreground/90 sm:left-10 lg:left-12 lg:text-xl"
      >
        {heroLetters.map(({ char, className }, index) => (
          <span
            key={`closed-${index}`}
            className={`${className} inline-block hero-letter transition-opacity duration-200 ease-out`}
            style={{
              opacity: mobileWorkMenuOpen ? 0 : 1,
              transitionDelay: mobileWorkMenuOpen
                ? `${index * 20}ms`
                : `${220 + index * 25}ms`,
            }}
          >
            {char}
          </span>
        ))}
      </h1>

      <h1
        aria-hidden={!mobileWorkMenuOpen}
        className="title absolute left-[calc(50%-8.75rem)] top-[3vh] z-10 text-center text-2xl uppercase tracking-[0.4em] text-foreground/90"
      >
        {heroLetters.map(({ char, className }, index) => (
          <span
            key={`open-${index}`}
            className={`${className} inline-block hero-letter transition-opacity duration-200 ease-out`}
            style={{
              opacity: mobileWorkMenuOpen ? 1 : 0,
              transitionDelay: mobileWorkMenuOpen
                ? `${220 + index * 25}ms`
                : `${index * 20}ms`,
            }}
          >
            {char}
          </span>
        ))}
      </h1>
    </section>
  );
}

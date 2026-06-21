"use client";

import { SITE } from "@/lib/constants";

export default function Hero() {
  const letters = SITE.name.split("");
  const taglineDelay = letters.length * 60 + 300;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1
        aria-label={SITE.name}
        className="text-6xl sm:text-7xl md:text-8xl leading-tight mb-6"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {letters.map((char, i) => (
          <span
            key={i}
            className="letter-animate"
            aria-hidden="true"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {char === " " ? " " : char}
          </span>
        ))}
      </h1>
      <p
        className="text-base md:text-lg tracking-wide tagline-fade"
        style={{
          color: "var(--color-fg-muted)",
          animationDelay: `${taglineDelay}ms`,
          letterSpacing: "0.05em",
        }}
      >
        {SITE.tagline}
      </p>
    </section>
  );
}

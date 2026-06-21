"use client";

import { useEffect, useRef, useState } from "react";
import { LINKS } from "@/lib/constants";

function SocialLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center gap-3 py-3 text-sm md:text-base transition-all duration-300"
      style={{
        color: hovered ? "var(--color-accent)" : "var(--color-fg)",
        transform: hovered ? "translateX(4px)" : "translateX(0)",
        transitionTimingFunction: "ease",
      }}
    >
      <span
        className="transition-all duration-300"
        style={{
          color: "var(--color-accent)",
          opacity: hovered ? 1 : 0.5,
          fontFamily: "var(--font-playfair)",
        }}
      >
        —
      </span>
      <span className="tracking-wide">{label}</span>
    </a>
  );
}

export default function Links() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 px-8 md:px-16 flex justify-center">
      <div
        ref={ref}
        className={`max-w-xl w-full transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionTimingFunction: "ease" }}
      >
        <div className="flex flex-col">
          {LINKS.map((link, i) => (
            <div
              key={link.label}
              style={{
                borderTop: i === 0 ? "none" : "1px solid color-mix(in srgb, var(--color-fg-muted) 20%, transparent)",
              }}
            >
              <SocialLink {...link} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

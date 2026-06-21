"use client";

import { useEffect, useRef, useState } from "react";
import { BIO } from "@/lib/constants";

export default function Bio() {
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
        <p className="text-base md:text-lg mb-6" style={{ lineHeight: "1.9" }}>
          {BIO.body}
        </p>
        <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
          {BIO.currently}
        </p>
      </div>
    </section>
  );
}

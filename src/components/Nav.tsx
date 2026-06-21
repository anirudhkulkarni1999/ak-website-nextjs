"use client";

import { SITE } from "@/lib/constants";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-5 flex items-center justify-between"
      style={{
        backgroundColor: "var(--color-nav-bg)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <span
        className="text-sm tracking-widest uppercase"
        style={{ color: "var(--color-fg-muted)", letterSpacing: "0.15em" }}
      >
        {SITE.initials}
      </span>
      <ThemeToggle />
    </nav>
  );
}

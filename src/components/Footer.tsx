import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="py-16 px-8 text-center">
      <p
        className="text-xs tracking-widest uppercase"
        style={{ color: "var(--color-fg-muted)", letterSpacing: "0.12em" }}
      >
        © {new Date().getFullYear()} {SITE.name}
      </p>
    </footer>
  );
}

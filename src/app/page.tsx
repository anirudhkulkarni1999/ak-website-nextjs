import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Bio from "@/components/sections/Bio";
import Links from "@/components/sections/Links";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Bio />
      <Links />
      <Footer />
    </main>
  );
}

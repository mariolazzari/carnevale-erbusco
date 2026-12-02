import { Navbar } from "@/components/navbar";
import {
  Footer,
  Gallery,
  Hero,
  Intro,
  Join,
  MarqueeBand,
  Parade,
  Program,
} from "@/components/sections";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <MarqueeBand />
        <Program />
        <Parade />
        <Gallery />
        <Join />
      </main>
      <Footer />
    </>
  );
}

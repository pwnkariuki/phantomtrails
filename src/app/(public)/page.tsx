"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Destinations from "@/components/Destinations";
import Partnerships from "@/components/Partnerships";
import Journal from "@/components/Journal";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <main>
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="destinations">
        <Destinations />
      </section>
      <section id="partnerships">
        <Partnerships />
      </section>
      <section id="journal">
        <Journal />
      </section>
      <section id="gallery">
        <Gallery />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}

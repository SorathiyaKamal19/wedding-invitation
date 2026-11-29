"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { weddingData } from "@/data/weddingData";
import { OpeningCover } from "@/components/wedding/OpeningCover";
import { MusicPlayer, MusicPlayerHandle } from "@/components/wedding/MusicPlayer";
import { ScrollProgress } from "@/components/wedding/ScrollProgress";
import { EdgeBorders } from "@/components/wedding/EdgeBorders";
import { SkyParticles } from "@/components/wedding/SkyParticles";
import { HeroSection } from "@/components/wedding/HeroSection";
import { GajaSection } from "@/components/wedding/GajaSection";
import { FamilySection } from "@/components/wedding/FamilySection";

const CountdownSection = dynamic(() =>
  import("@/components/wedding/CountdownSection").then((m) => m.CountdownSection)
);
const CoupleSection = dynamic(() =>
  import("@/components/wedding/CoupleSection").then((m) => m.CoupleSection)
);
const EventsSection = dynamic(() =>
  import("@/components/wedding/EventsSection").then((m) => m.EventsSection)
);
const StorySection = dynamic(() =>
  import("@/components/wedding/StorySection").then((m) => m.StorySection)
);
const FilmSection = dynamic(() =>
  import("@/components/wedding/FilmSection").then((m) => m.FilmSection)
);
const GallerySection = dynamic(() =>
  import("@/components/wedding/GallerySection").then((m) => m.GallerySection)
);
const VenueSection = dynamic(() =>
  import("@/components/wedding/VenueSection").then((m) => m.VenueSection)
);
const FooterSection = dynamic(() =>
  import("@/components/wedding/FooterSection").then((m) => m.FooterSection)
);

export default function WeddingPage() {
  const [isOpen, setIsOpen] = useState(false);
  const musicRef = useRef<MusicPlayerHandle | null>(null);

  const handleOpen = () => {
    setIsOpen(true);
    if (typeof document !== "undefined") {
      document.body.classList.add("is-open");
    }
    if (musicRef.current) {
      musicRef.current.playMusic();
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.classList.add("is-open");
    }

    // Universal IntersectionObserver for all .reveal elements (including dynamically loaded sections)
    let observer: IntersectionObserver | null = null;
    let mutObserver: MutationObserver | null = null;

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );

      const observeAll = () => {
        document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
          observer?.observe(el);
        });
      };

      observeAll();

      if (typeof MutationObserver !== "undefined") {
        mutObserver = new MutationObserver(() => observeAll());
        const pageEl = document.getElementById("page");
        if (pageEl) {
          mutObserver.observe(pageEl, { childList: true, subtree: true });
        }
      }
    }

    return () => {
      if (observer) observer.disconnect();
      if (mutObserver) mutObserver.disconnect();
    };
  }, []);

  return (
    <>
      <OpeningCover onOpen={handleOpen} isOpen={isOpen} />

      <MusicPlayer ref={musicRef} />

      <ScrollProgress />

      <EdgeBorders />

      <SkyParticles />

      <main id="page">
        <HeroSection data={weddingData} />

        <GajaSection />

        <FamilySection data={weddingData} />

        <CountdownSection data={weddingData} />

        <CoupleSection data={weddingData} />

        <EventsSection data={weddingData} />

        <StorySection data={weddingData} />

        <FilmSection data={weddingData} />

        <GallerySection data={weddingData} />

        <VenueSection data={weddingData} />

        <FooterSection data={weddingData} />
      </main>
    </>
  );
}

"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function Motion() {
  useEffect(() => {
    const year = document.getElementById("copyright-year");
    if (year) year.textContent = String(new Date().getFullYear());
    gsap.registerPlugin(ScrollTrigger);
    const header = document.querySelector(".navbar");
    const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entered = { y: 0, opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity" };
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
        ScrollTrigger.create({
          trigger: element,
          start: "top 92%",
          once: true,
          onEnter: () => gsap.fromTo(element, { y: 24, opacity: 0.65 }, entered),
        });
      });
      ScrollTrigger.create({
        trigger: ".process",
        start: "top 84%",
        once: true,
        onEnter: () => gsap.fromTo(".process li", { "--step-light": 0 }, { "--step-light": 1, duration: 0.35, stagger: 0.14 }),
      });
      ScrollTrigger.create({
        trigger: ".plan-grid",
        start: "top 88%",
        once: true,
        onEnter: () => gsap.fromTo(".plan", { y: 24, opacity: 0.7 }, { ...entered, stagger: 0.1 }),
      });
      gsap.fromTo(".tile", { y: 22, rotate: -8 }, {
        y: 0, rotate: 0, stagger: 0.12,
        scrollTrigger: { trigger: ".custom-art", start: "top bottom", end: "center center", scrub: 0.65 },
      });
      gsap.fromTo(".hero-content > *", { y: 12, opacity: 0.82 }, { ...entered, stagger: 0.06 });
    });

    media.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.55 } })
        .to(".hero-field .orbit", { scale: 1.19, y: 120, rotate: 9, duration: 0.7 }, 0)
        .to(".hero-brand", { scale: 1.08, y: 34, duration: 0.65 }, 0)
        .to(".hero-field", { opacity: 0.18, duration: 0.45 }, 0.55);

      const stage = document.querySelector<HTMLElement>(".service-stage");
      if (!stage) return;
      const cards = [...stage.querySelectorAll<HTMLElement>(".service-card")];
      const labels = [...stage.querySelectorAll<HTMLElement>(".service-progress span")];
      let current = -1;
      const visuals = cards.map(card => card.querySelector(".service-art .orbit"));
      const rotate = visuals.map(visual => visual && gsap.quickSetter(visual, "rotation", "deg"));
      const scale = visuals.map(visual => visual && gsap.quickSetter(visual, "scale"));

      function show(index: number) {
        if (!stage || index === current) return;
        current = index;
        stage.classList.toggle("overview", index === cards.length);
        cards.forEach((card, i) => {
          card.classList.toggle("current", i === index);
          labels[i].classList.toggle("current", i <= index);
        });
      }

      function update({ progress }: { progress: number }) {
        const position = progress * (cards.length + 1);
        const index = Math.min(cards.length, Math.floor(position));
        show(index);
        const local = position - index;
        rotate[index]?.([-13, 28, 64, -38][index] + local * 22);
        scale[index]?.(0.96 + local * 0.16);
      }

      show(0);
      stage.classList.add("pinned");
      ScrollTrigger.create({
        trigger: stage,
        start: "top 86px",
        end: () => "+=" + Math.round(window.innerHeight * 2.8),
        pin: true,
        anticipatePin: 1,
        onUpdate: update,
        onRefresh: update,
      });
      return () => {
        stage.classList.remove("pinned", "overview");
        visuals.forEach(visual => (visual as HTMLElement | null)?.style.removeProperty("transform"));
        [...cards, ...labels].forEach(element => element.classList.remove("current"));
      };
    });

    let active = true;
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
      media.revert();
      header?.classList.remove("scrolled");
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);

  return null;
}

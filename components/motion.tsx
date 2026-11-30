"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const desktopShowcase = "(min-width: 1024px) and (min-height: 760px)";
const stackedLayout = "(max-width: 767px)";
const motionAllowed = "(prefers-reduced-motion: no-preference)";

function slideCards(grid: HTMLElement) {
  const cards = Array.from(grid.children) as HTMLElement[];
  const setX = cards.map(card => gsap.quickSetter(card, "xPercent"));
  const setY = cards.map(card => gsap.quickSetter(card, "y", "px"));
  const clamp = gsap.utils.clamp(0, 1);
  let stops: { start: number; overflow: number; exit: number }[] = [];
  let distance = 0;
  let slideDistance = 0;
  let focusFrame = 0;

  grid.classList.add("scroll-slides");

  function measure() {
    distance = 0;
    slideDistance = grid.clientWidth * 0.65;
    const readingSpace = grid.clientHeight * 0.35;
    stops = cards.map((card, index) => {
      const start = distance;
      const overflow = Math.max(0, card.offsetHeight - grid.clientHeight);
      const exit = start + overflow + readingSpace;
      distance = exit + (index < cards.length - 1 ? slideDistance : 0);
      return { start, overflow, exit };
    });
    return "+=" + distance;
  }

  function update({ progress }: { progress: number }) {
    const position = progress * distance;
    const slide = stops.slice(0, -1).reduce((total, stop) =>
      total + clamp((position - stop.exit) / slideDistance), 0);

    stops.forEach(({ start, overflow }, index) => {
      setX[index](-100 * slide);
      setY[index](-Math.min(overflow, Math.max(0, position - start)));
    });
  }

  const trigger = ScrollTrigger.create({
    trigger: grid,
    start: "top 86px",
    end: measure,
    pin: true,
    anticipatePin: 1,
    refreshPriority: 1,
    onUpdate: update,
    onRefresh: update,
  });

  function revealFocus(event: FocusEvent) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    cancelAnimationFrame(focusFrame);
    focusFrame = requestAnimationFrame(() => bringIntoView(target));
  }

  function bringIntoView(target: HTMLElement) {
    const index = cards.findIndex(card => card.contains(target));
    if (index < 0 || document.activeElement !== target) return;
    const viewport = grid.getBoundingClientRect();
    const link = target.getBoundingClientRect();
    const horizontallyVisible = link.left >= viewport.left && link.right <= viewport.right;
    const verticallyVisible = link.top >= Math.max(86, viewport.top) && link.bottom <= Math.min(window.innerHeight, viewport.bottom);
    if (horizontallyVisible && verticallyVisible) return;

    const { start, overflow } = stops[index];
    const offset = link.bottom - cards[index].getBoundingClientRect().top - grid.clientHeight + 12;
    window.scrollTo({ top: trigger.start + start + Math.min(overflow, Math.max(0, offset)), behavior: "instant" });
    ScrollTrigger.update();
  }

  grid.addEventListener("focusin", revealFocus);
  return () => {
    cancelAnimationFrame(focusFrame);
    grid.removeEventListener("focusin", revealFocus);
    grid.classList.remove("scroll-slides");
    cards.forEach(card => card.style.removeProperty("transform"));
  };
}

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

    media.add(motionAllowed, () => {
      const entered = { y: 0, opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity" };
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
        ScrollTrigger.create({
          trigger: element,
          start: "top 92%",
          once: true,
          onEnter: () => gsap.fromTo(element, { y: 24, opacity: 0.65 }, entered),
        });
      });
      gsap.fromTo(".tile", { y: 22, rotate: -8 }, {
        y: 0, rotate: 0, stagger: 0.12,
        scrollTrigger: { trigger: ".custom-art", start: "top bottom", end: "center center", scrub: 0.65 },
      });
      gsap.fromTo(".hero-content > :not(.hero-brand), .hero-brand img", { y: 12, opacity: 0.82 }, { ...entered, stagger: 0.06 });
    });

    media.add({ desktop: desktopShowcase, stacked: stackedLayout, motion: motionAllowed }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const desktop = conditions.desktop;
      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.55 } })
        .to(".hero-field .orbit", { scale: 1.19, y: desktop ? 120 : 72, rotate: 9, duration: 0.7 }, 0)
        .to(".hero-brand", { scale: 1.08, transformOrigin: "center bottom", duration: 0.65 }, 0)
        .to(".hero-field", { opacity: 0.18, duration: 0.45 }, 0.55);

      const animateOnEntry = (group: string, item: string, start: string, animate: (target: string | HTMLElement) => void) => {
        const targets = conditions.stacked ? gsap.utils.toArray<HTMLElement>(item) : [group];
        targets.forEach(target => ScrollTrigger.create({
          trigger: target,
          start,
          once: true,
          onEnter: () => animate(typeof target === "string" ? item : target),
        }));
      };
      animateOnEntry(".process", ".process li", "top 84%", target => {
        gsap.fromTo(target, { "--step-light": 0 }, { "--step-light": 1, duration: 0.35, stagger: 0.14 });
      });
      if (!conditions.stacked) {
        animateOnEntry(".plan-grid", ".plan", "top 88%", target => {
          gsap.fromTo(target, { y: 24, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.65, ease: "power2.out", stagger: 0.1, clearProps: "transform,opacity" });
        });
      }
    });

    media.add(`${stackedLayout} and ${motionAllowed}`, () => {
      const cleanups = gsap.utils.toArray<HTMLElement>(".service-cards, .plan-grid").map(slideCards);
      return () => cleanups.forEach(cleanup => cleanup());
    });

    media.add({ desktop: desktopShowcase, stacked: stackedLayout, motion: motionAllowed }, ({ conditions }) => {
      if (!conditions?.motion || conditions.desktop || conditions.stacked) return;
      const stage = document.querySelector(".service-stage");
      if (!stage) return;
      const cards = [...stage.querySelectorAll<HTMLElement>(".service-card")];
      const labels = [...stage.querySelectorAll(".service-progress span")];
      stage.classList.add("scroll-showcase");

      cards.forEach((card, index) => {
        const art = card.querySelector(".service-art");
        const orbit = art?.querySelector(".orbit");
        if (!art || !orbit) return;

        gsap.fromTo(card, { y: 24, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          onEnter: () => labels[index]?.classList.add("current"),
          onLeaveBack: () => labels[index]?.classList.remove("current"),
        });
        gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "bottom 30%",
            scrub: 0.55,
          },
        })
          .fromTo(art, { opacity: 0.35 }, { opacity: 0.65, duration: 0.45 }, 0)
          .to(art, { opacity: 0.35, duration: 0.55 })
          .to(orbit, { rotation: "+=22", scale: 1.12, duration: 1 }, 0);
      });

      return () => {
        stage.classList.remove("scroll-showcase");
        labels.forEach(label => label.classList.remove("current"));
      };
    });

    media.add(`${desktopShowcase} and ${motionAllowed}`, () => {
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

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { runLoader } from "./loader";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const mm = gsap.matchMedia();
const ready = runLoader();

/* ---------- Scroll reveals + marquee ---------- */
mm.add("(prefers-reduced-motion: no-preference)", () => {
  try {
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 92%",
      once: true,
            onEnter: (batch) =>
        ready.then(() =>
          gsap.fromTo(
            batch,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, overwrite: true }
          )
        ),
    });

    const marquee = document.querySelector(".marquee");
    if (marquee) {
      gsap.to(marquee, { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
    }

        // Stacking process cards: shrink and dim each card as the next one covers it
    const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const shade = card.querySelector("[data-shade]");
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: next.parentElement,
            start: "top 85%",
            end: "top 20%",
            scrub: true,
          },
        })
        .to(card, { scale: 0.93, transformOrigin: "center top" }, 0)
        .to(shade, { opacity: 0.45 }, 0);
    });
  } catch (error) {
    root.classList.remove("js");
  }
});

/* ---------- Mouse interactions (mouse devices only) ---------- */
mm.add(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  () => {
    const ac = new AbortController();
    const { signal } = ac;
    root.classList.add("has-cursor");

    /* 1. Custom cursor */
    const ring = document.getElementById("cursor-ring");
    const dot = document.getElementById("cursor-dot");

    if (ring && dot) {
      gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
      const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

      let shown = false;

      window.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          if (!shown) {
            gsap.set([ring, dot], { x: e.clientX, y: e.clientY });
            gsap.to([ring, dot], { opacity: 1, duration: 0.3 });
            shown = true;
          }
          ringX(e.clientX);
          ringY(e.clientY);
          dotX(e.clientX);
          dotY(e.clientY);
        },
        { signal }
      );

      // Grow over links, buttons, or anything marked data-cursor
      document.addEventListener(
        "pointerover",
        (e) => {
          if (e.pointerType !== "mouse") return;
          const hit = (e.target as Element).closest("a, button, [data-cursor]");
          gsap.to(ring, { scale: hit ? 1.8 : 1, duration: 0.3, ease: "power3.out", overwrite: "auto" });
          gsap.to(dot, { scale: hit ? 0 : 1, duration: 0.3, ease: "power3.out", overwrite: "auto" });
        },
        { signal }
      );

      // Small squeeze on click
      window.addEventListener(
        "pointerdown",
        () => gsap.to(ring, { scale: 0.8, duration: 0.15, overwrite: "auto" }),
        { signal }
      );
      window.addEventListener(
        "pointerup",
        () => gsap.to(ring, { scale: 1, duration: 0.25, overwrite: "auto" }),
        { signal }
      );

      // Hide when the mouse leaves the window
      root.addEventListener(
        "mouseleave",
        () => {
          shown = false;
          gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
        },
        { signal }
      );
    }

    /* 2. Hero depth (parallax) */
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const layers = gsap.utils.toArray<HTMLElement>("[data-depth-x], [data-depth-y]");

    if (hero && layers.length) {
      const movers = layers.map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" }),
        dx: Number(el.dataset.depthX ?? 0),
        dy: Number(el.dataset.depthY ?? 0),
      }));

      hero.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          const r = hero.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width - 0.5) * 2; // -1 to 1
          const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          movers.forEach((m) => {
            m.x(nx * m.dx);
            m.y(ny * m.dy);
          });
        },
        { signal }
      );

      hero.addEventListener(
        "pointerleave",
        () =>
          movers.forEach((m) => {
            m.x(0);
            m.y(0);
          }),
        { signal }
      );
    }

    /* 3. Magnetic buttons */
    document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
      const strength = 0.35;

      btn.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          const r = btn.getBoundingClientRect();
          gsap.to(btn, {
            x: (e.clientX - (r.left + r.width / 2)) * strength,
            y: (e.clientY - (r.top + r.height / 2)) * strength,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
        { signal }
      );

      btn.addEventListener(
        "pointerleave",
        () =>
          gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" }),
        { signal }
      );
    });

    // Clean up if the device switches away from a mouse
    return () => {
      ac.abort();
      root.classList.remove("has-cursor");
    };
  }
);
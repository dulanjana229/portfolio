import { gsap } from "gsap";

export function runLoader(): Promise<void> {
  (window as any).__siteReady = true;
  const root = document.documentElement;
  const loader = document.getElementById("loader");

  const skip =
    !loader ||
    root.classList.contains("no-loader") ||
    getComputedStyle(loader).display === "none";

  if (skip) {
    root.classList.remove("loading");
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      loader.style.display = "none";
      root.classList.remove("loading");
      root.classList.add("no-loader");
      try {
        sessionStorage.setItem("loaded", "1");
      } catch {}
      resolve();
    };
    setTimeout(finish, 9000); // never block the page for long

    const variant = loader.dataset.variant;
    const content = loader.querySelector(".loader-content");
    const count = loader.querySelector<HTMLElement>("#loader-count");
    const bar = loader.querySelector<HTMLElement>("#loader-bar");
    const counter = { value: 0 };

    const loaded: Promise<void> =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", () => r(), { once: true }));

    /* ---- Intro: depends on the variant ---- */
    const intro = gsap.timeline();

    if (variant === "words") {
      const word = loader.querySelector<HTMLElement>("#loader-word")!;
      const words = ["UI", "UX", "Research", "Prototype", "Design"];
      const step = 0.24;
      words.forEach((w, i) => {
        intro.call(() => { word.textContent = w; }, [], i * step);
      });
      intro.call(
        () => {
          word.textContent = "Dulanjana";
          word.classList.add("text-accent");
        },
        [],
        words.length * step
      );
      intro.to({}, { duration: 0.9 }, words.length * step); // hold on the name
    } else {
      const chars = loader.querySelectorAll(".loader-char");
      gsap.set(chars, { yPercent: 110, opacity: 1 });
      intro.to(chars, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.07 });
      intro.to({}, { duration: 0.5 }); // hold
    }

    // Counter and progress bar run for the whole intro
    const total = intro.duration();
    intro.to(
      counter,
      {
        value: 100,
        duration: total,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count) count.textContent = String(Math.round(counter.value));
          if (bar) bar.style.transform = `scaleX(${counter.value / 100})`;
        },
      },
      0
    );

    /* ---- Outro: curtain lifts, then hand off to the page ---- */
    intro.eventCallback("onComplete", async () => {
      await loaded;
      const out = gsap.timeline({ onComplete: finish });
      out.to(content, { opacity: 0, y: -30, duration: 0.4, ease: "power2.in" }, 0);
      out.to(loader, { yPercent: -100, duration: 1, ease: "power4.inOut" }, 0.3);
      out.fromTo(
        loader,
        { borderBottomLeftRadius: "0% 0vh", borderBottomRightRadius: "0% 0vh" },
        { borderBottomLeftRadius: "50% 12vh", borderBottomRightRadius: "50% 12vh", duration: 1, ease: "power4.inOut" },
        0.3
      );
      // Start the hero animations while the curtain is still leaving
      out.call(() => resolve(), [], 0.9);
    });
  });
}
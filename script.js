"use strict";

const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");

function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}

menu.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  showMenu(open);
  // The links come before the mobile menu button in document order.
  if (open) nav.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("header")) showMenu(false);
});
document.documentElement.classList.add("js");

const lightbox = document.querySelector("#lightbox");
if (lightbox) {
  setupStudio(lightbox);
  setupDemo(document.querySelector(".hero"), lightbox);
}

function setupStudio(modal) {
  const photo = document.querySelector(".photo");
  const screens = photo.querySelectorAll("img");
  const steps = document.querySelectorAll("[data-step]");
  const viewport = modal.querySelector(".full");
  const image = viewport.querySelector("img");
  const magnify = modal.querySelector("#magnify");
  let current = 0;

  function zoom(on) {
    viewport.classList.toggle("enlarge", on);
    viewport.scrollTop = 0;
    // The narrative pane is at the right edge of Studio.
    viewport.scrollLeft = on && current === 0 ? viewport.scrollWidth : 0;
    magnify.setAttribute("aria-pressed", String(on));
  }

  function selectStep(index) {
    current = (index + steps.length) % steps.length;
    screens.forEach((screen, i) => {
      screen.hidden = i !== current;
      steps[i].setAttribute("aria-pressed", String(i === current));
    });
    photo.dataset.index = current;
    // The button's label is generic; the visible screenshot's alt text describes it.
    photo.setAttribute("aria-describedby", screens[current].id);
    if (modal.open) {
      image.src = screens[current].src;
      image.alt = screens[current].alt;
      const label = steps[current].querySelector("strong").textContent;
      modal.querySelector(".lighttools span").textContent =
        label + " · " + (current + 1) + " of " + steps.length;
      zoom(false);
    }
  }

  function openStudio() {
    modal.showModal();
    selectStep(current);
  }

  steps.forEach((button, i) => button.addEventListener("click", () => selectStep(i)));
  document.querySelector("#zoom").addEventListener("click", openStudio);
  photo.addEventListener("click", openStudio);
  modal.querySelector("#back").addEventListener("click", () => selectStep(current - 1));
  modal.querySelector("#forward").addEventListener("click", () => selectStep(current + 1));
  modal.querySelector("#close").addEventListener("click", () => modal.close());
  modal.addEventListener("keydown", (event) => {
    if (viewport.classList.contains("enlarge") && event.target === viewport) return;
    if (event.key === "ArrowLeft") selectStep(current - 1);
    if (event.key === "ArrowRight") selectStep(current + 1);
  });
  for (const target of [magnify, image]) {
    target.addEventListener("click", () => zoom(!viewport.classList.contains("enlarge")));
  }
}

function setupDemo(hero, modal) {
  const paper = hero.querySelector(".sheet");
  const sweep = hero.querySelector("#sweep");
  const samples = [...paper.querySelectorAll(".sample")];
  const dots = hero.querySelectorAll(".pages i");
  const label = hero.querySelector("#which");
  const spoken = hero.querySelector("#spoken");
  const wave = hero.querySelector(".wave");
  const bars = Array.from({ length: 69 }, () => wave.appendChild(document.createElement("i")));
  const toggle = hero.querySelector("#toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scanSeconds = 8.35;
  const cycleSeconds = 12;
  const fadeSeconds = 0.65;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (v) => {
    const x = clamp(v);
    return x * x * (3 - 2 * x);
  };

  let sampleIndex = 0;
  let fields, rows, scanStart, scanLength;
  let playing = !reduced.matches;
  let inView = false;
  let seconds = playing ? 0 : scanSeconds;
  let lastTime = null;
  let frameId = null;

  // Measure the text after wrapping. The line and each reveal use the same
  // sheet-relative coordinates so no text can appear ahead of the scan.
  function measure() {
    const top = paper.getBoundingClientRect().top + paper.clientTop;
    const sample = samples[sampleIndex];
    const bounds = sample.querySelector(".form-grid").getBoundingClientRect();
    scanStart = bounds.top - top;
    scanLength = bounds.height;
    fields = Array.from(sample.querySelectorAll(".value"), (value) => {
      const box = value.getBoundingClientRect();
      return { value, top: box.top - top, height: box.height };
    });
    rows = Array.from(sample.querySelectorAll("[data-narrative]"), (cell) => ({
      top: cell.getBoundingClientRect().top - top,
      phrase: cell.dataset.narrative,
    }));
    render();
  }

  function render() {
    const progress = clamp(seconds / scanSeconds);
    const y = scanStart + progress * scanLength;
    const end = 1 - ease((seconds - cycleSeconds + fadeSeconds) / fadeSeconds);
    sweep.style.top = y + "px";
    sweep.style.opacity = Math.min(ease(seconds * 3), ease((scanSeconds - seconds) * 4));
    for (const { value, top, height } of fields) {
      const passed = y - top;
      value.style.clipPath =
        passed <= 0
          ? "inset(0 0 100% 0)"
          : passed >= height
            ? "none"
            : "inset(0 -2px " + (height - passed) + "px -2px)";
      value.style.opacity = passed <= 0 ? 0 : end;
      value.style.setProperty("--swipe", ease(passed / height) * 100 + "%");
    }
    let phrase = rows[0].phrase;
    for (const row of rows) {
      if (y >= row.top) phrase = row.phrase;
    }
    if (progress === 1) phrase = "Sample filled · Ready for review";
    if (spoken.textContent !== phrase) spoken.textContent = phrase;

    bars.forEach((bar, i) => {
      const x = i / bars.length;
      const amplitude = Math.abs(Math.sin(i * 0.8) * Math.cos(i * 0.204) + 0.2 * Math.cos(i * 3));
      const pulse =
        0.48 +
        0.3 * Math.sin(seconds * 5 + i * 0.5) * (1 - ease(seconds - 8)) +
        0.22 * Math.exp(-((x - progress) ** 2) * 50);
      bar.style.transform = "scaleY(" + (0.1 + amplitude * pulse) + ")";
      bar.classList.toggle("lit", x <= progress);
    });
  }

  function tick(time) {
    if (lastTime !== null) {
      seconds = (seconds + Math.min(80, time - lastTime) / 1000) % cycleSeconds;
    }
    lastTime = time;
    render();
    frameId = requestAnimationFrame(tick);
  }

  function sync() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    lastTime = null;
    hero.classList.toggle("paused", !playing);
    toggle.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
    if (playing && inView && !document.hidden && !modal.open) {
      frameId = requestAnimationFrame(tick);
    }
  }

  function selectSample(index) {
    sampleIndex = (index + samples.length) % samples.length;
    samples.forEach((sample, i) => {
      sample.hidden = sampleIndex !== i;
      dots[i].classList.toggle("on", !sample.hidden);
    });
    label.textContent = samples[sampleIndex].dataset.form;
    seconds = playing ? 0 : scanSeconds;
    measure();
    sync();
  }

  hero.querySelector("#next").addEventListener("click", () => selectSample(sampleIndex + 1));
  hero.querySelector("#prev").addEventListener("click", () => selectSample(sampleIndex - 1));
  toggle.addEventListener("click", () => {
    playing = !playing;
    if (playing && seconds === scanSeconds) seconds = 0;
    sync();
  });
  hero.querySelector("#replay").addEventListener("click", () => {
    playing = true;
    selectSample(sampleIndex);
  });
  reduced.addEventListener("change", () => {
    playing = !reduced.matches;
    selectSample(sampleIndex);
  });
  document.addEventListener("visibilitychange", sync);
  new MutationObserver(sync).observe(modal, { attributes: true, attributeFilter: ["open"] });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }).observe(hero);
  selectSample(0);
  new ResizeObserver(measure).observe(paper);
  document.fonts.ready.then(measure);
}

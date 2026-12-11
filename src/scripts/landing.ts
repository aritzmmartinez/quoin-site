const html = document.documentElement;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const BARS = '<path d="M2 5h14M2 13h14"/>';
const CROSS = '<path d="M4 4l10 10M14 4L4 14"/>';

function menu() {
  const nav = document.querySelector<HTMLElement>(".nav");
  const toggle = nav?.querySelector<HTMLButtonElement>(".nav__toggle");
  const icon = toggle?.querySelector("svg");
  if (!nav || !toggle || !icon) return;
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.6");
  icon.setAttribute("stroke-linecap", "round");
  const setOpen = (open: boolean) => {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-locked", open);
    toggle.setAttribute("aria-expanded", String(open));
    icon.innerHTML = open ? CROSS : BARS;
  };
  const isOpen = () => nav.classList.contains("is-open");
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  nav.addEventListener("click", (e) => {
    if (isOpen() && (e.target as Element).closest("a[href]")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });
  matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

const EASE = "cubic-bezier(.22, 1, .36, 1)";

function splitWords(h1: HTMLElement) {
  const text = h1.textContent ?? "";
  h1.setAttribute("aria-label", text.replace(/\s+/g, " ").trim());
  const words = text
    .trim()
    .split(/\s+/)
    .map((w) => {
      const word = document.createElement("span");
      const inner = document.createElement("span");
      word.className = "word";
      word.setAttribute("aria-hidden", "true");
      inner.textContent = w;
      word.append(inner);
      return word;
    });
  h1.replaceChildren(...words.flatMap((w, i) => (i ? [" ", w] : [w])));
  const lines: HTMLElement[][] = [];
  let top: number | null = null;
  for (const w of words) {
    const t = w.getBoundingClientRect().top;
    if (top === null || Math.abs(t - top) > 3) lines.push([]);
    top = t;
    lines[lines.length - 1]!.push(w.firstChild as HTMLElement);
  }
  return {
    lines,
    restore() {
      h1.textContent = text;
      h1.removeAttribute("aria-label");
    },
  };
}

function enter() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const h1 = hero?.querySelector("h1");
  if (!hero || !h1) return;
  const done = (still = false) => {
    if (still) hero.classList.add("is-still");
    hero.classList.add("is-entered");
  };
  const late = () => setTimeout(done, 1150);
  if (
    !html.classList.contains("enter") ||
    reduced() ||
    hero.getBoundingClientRect().bottom < 0
  )
    return done(true);
  if (html.classList.contains("enter-late")) return late();

  const anims: { finished: Promise<unknown>; cancel(): void }[] = [];
  let words: ReturnType<typeof splitWords> | null = null;
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    anims.forEach((a) => a.cancel());
    words?.restore();
    hero.classList.remove("is-entering");
    done();
  };
  const fonts = Promise.race([
    document.fonts.ready,
    new Promise((r) => setTimeout(r, 250)),
  ]);
  fonts
    .then(() => {
      if (html.classList.contains("enter-late")) {
        over = true;
        late();
        return;
      }
      words = splitWords(h1);
      hero.classList.add("is-entering");
      const { lines } = words;
      const lineStep = Math.min(80, 240 / Math.max(1, lines.length - 1));
      lines.forEach((line, k) =>
        line.forEach((w) =>
          anims.push(
            w.animate(
              [
                { transform: "translateY(calc(100% + .2em))" },
                { transform: "none" },
              ],
              {
                duration: 700,
                delay: 80 + k * lineStep,
                easing: EASE,
                fill: "both",
              },
            ),
          ),
        ),
      );
      const after = 80 + (lines.length - 1) * lineStep + 220;
      const rest = [
        hero.querySelector(".hero__lead"),
        ...hero.querySelectorAll(".hero__head .btn"),
      ].filter((el): el is HTMLElement => !!el);
      rest.forEach((el, k) => {
        const timing = {
          duration: 520,
          delay: after + k * 60,
          easing: EASE,
          fill: "both" as const,
        };
        anims.push(
          el.animate([{ opacity: 0 }, { opacity: 1 }], timing),
          el.animate(
            [{ transform: "translateY(12px)" }, { transform: "none" }],
            { ...timing, composite: "add" },
          ),
        );
      });
      anims.push({
        finished: new Promise((r) => setTimeout(r, 1150)),
        cancel() {},
      });
      Promise.all(anims.map((a) => a.finished)).then(finish, finish);
    })
    .catch(finish);
  setTimeout(finish, 2400); // whatever stalls (a hidden tab), it stands by then
}

function chapters() {
  const root = document.getElementById("import");
  const frame = root?.querySelector(".chapters__frame");
  if (!root || !frame) return;
  const steps = [...root.querySelectorAll<HTMLElement>(".chapters__step")];
  const visuals = steps.map((s) => s.querySelector(".chapters__visual")!);
  // each step's lines in a span of their own, so a closed step can fold away
  steps.forEach((s) => {
    const p = s.querySelector("p");
    if (!p) return;
    const span = document.createElement("span");
    span.append(...p.childNodes);
    p.append(span);
  });

  let live = false;
  let current = -1;
  let raf = 0;
  const show = (i: number) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, n) => s.classList.toggle("is-on", n === i));
    visuals.forEach((v, n) => {
      v.classList.toggle("is-on", n === i);
      v.classList.toggle("is-past", n < i);
    });
  };
  const onScroll = () => {
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      show(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    });
  };
  const fits = () =>
    !reduced() &&
    matchMedia("(min-width: 1024px)").matches &&
    innerHeight >= 640;
  const sync = () => {
    if (fits() === live) return;
    live = !live;
    root.classList.toggle("is-live", live);
    if (live) {
      frame.append(...visuals);
      show(0);
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    } else {
      removeEventListener("scroll", onScroll);
      visuals.forEach((v, n) => {
        steps[n]!.append(v);
        v.classList.remove("is-on", "is-past");
      });
      steps.forEach((s) => s.classList.remove("is-on"));
      current = -1;
    }
  };
  sync();
  let t = 0;
  addEventListener("resize", () => {
    clearTimeout(t);
    t = window.setTimeout(sync, 120);
  });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
    "change",
    sync,
  );
}

function ripple() {
  const root = document.querySelector<HTMLElement>(".privacy-head");
  const type = root?.querySelector<HTMLElement>(".privacy-type");
  if (
    !root ||
    !type ||
    reduced() ||
    matchMedia("(pointer: coarse), (max-width: 639px)").matches
  )
    return;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "ripple-filter");
  svg.innerHTML =
    '<filter id="ripple" x="-5%" y="-20%" width="110%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.013" numOctaves="1" seed="7"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
  document.body.append(svg);
  const turb = svg.querySelector("feTurbulence")!;
  const disp = svg.querySelector("feDisplacementMap")!;
  let energy = 0;
  let raf = 0;
  let on = false;
  let last: { x: number; y: number } | null = null;
  let px = 0.5;
  const apply = (now: number) => {
    const scale = Math.min(44, energy);
    if (scale < 0.6) {
      if (on) type.style.filter = "";
      on = false;
      return false;
    }
    disp.setAttribute("scale", scale.toFixed(1));
    // the noise drifts with the pointer and the clock, so the ripple flows
    const fx = 0.006 + (px - 0.5) * 0.002;
    const fy = 0.013 + Math.sin(now / 700) * 0.003;
    turb.setAttribute("baseFrequency", `${fx.toFixed(4)} ${fy.toFixed(4)}`);
    if (!on) type.style.filter = "url(#ripple)";
    on = true;
    return true;
  };
  const tick = (now: number) => {
    raf = 0;
    energy *= 0.93;
    if (apply(now)) raf = requestAnimationFrame(tick);
    else energy = 0;
  };
  root.addEventListener(
    "pointermove",
    (e) => {
      const r = type.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside =
        x > -r.width * 0.04 &&
        x < r.width * 1.04 &&
        y > -r.height * 0.2 &&
        y < r.height * 1.2;
      if (!inside) {
        last = null;
        return;
      }
      px = clamp(x / r.width);
      // a faster pass pushes harder
      if (last) {
        const v = Math.hypot(e.clientX - last.x, e.clientY - last.y);
        energy = Math.min(44, energy + Math.min(9, v * 0.3) * 0.8);
      }
      last = { x: e.clientX, y: e.clientY };
      raf ||= requestAnimationFrame(tick);
    },
    { passive: true },
  );
  root.addEventListener("pointerleave", () => (last = null));
}

menu();
enter();
chapters();
ripple();

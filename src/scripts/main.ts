/**
 * La Gazette : le comportement du portfolio.
 *  - Lenis : défilement doux, synchronisé avec GSAP ScrollTrigger ;
 *  - l'ouverture : la une « sort des presses » (filets qui s'étirent, titre qui passe du flou à l'encre nette) ;
 *  - la barre compacte descend quand le grand titre sort de l'écran, le sommaire suit la rubrique lue ;
 *  - le bandeau « Édition spéciale » accélère avec la lecture ;
 *  - les photos passent du noir et blanc à la couleur en arrivant à l'écran ;
 *  - les détails à la demande : fenêtres latérales, émissions en plus, visionneuse, lecteur.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Défilement doux ---------- */

const lenis = new Lenis({
  lerp: 0.1,
  prevent: (node) => node.nodeName === 'DIALOG',
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// Les liens du sommaire : Lenis gère la glissade, avec la place du bandeau du haut sur mobile.
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { duration: reduce ? 0 : 1.3 });
    history.replaceState(null, '', `#${id}`);
  });
});

/* ---------- Sommaire et barre compacte ---------- */

const navLinks = gsap.utils.toArray<HTMLElement>('[data-nav]');
const setCurrent = (id: string) =>
  navLinks.forEach((l) => {
    if (l.dataset.nav !== id) return l.removeAttribute('aria-current');
    l.setAttribute('aria-current', 'true');
    // Sur petit écran, le sommaire défile : la rubrique en cours reste visible.
    const nav = l.closest('nav');
    if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: l.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
  });

document.querySelectorAll<HTMLElement>('[data-page]').forEach((page) => {
  ScrollTrigger.create({
    trigger: page,
    start: 'top 45%',
    end: 'bottom 45%',
    onToggle: (self) => self.isActive && setCurrent(page.dataset.page!),
  });
});
setCurrent('presentation');

const bar = document.querySelector<HTMLElement>('[data-bar]');
const mast = document.querySelector<HTMLElement>('[data-mast]');
if (bar && mast) {
  const show = gsap.to(bar, { y: 0, yPercent: 0, autoAlpha: 1, duration: reduce ? 0 : 0.35, ease: 'power2.out', paused: true });
  gsap.set(bar, { yPercent: -110, autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: mast,
    start: 'bottom top',
    onEnter: () => show.play(),
    onLeaveBack: () => show.reverse(),
  });
}

/* ---------- Mouvement (coupé si l'appareil demande moins d'animations) ---------- */

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  spinIn();
  colorize();
  ticker();
});
mm.add('(prefers-reduced-motion: reduce)', () => {
  html.classList.remove('spin');
});

grain();
strips();

/**
 * L'ouverture : la une « sort des presses ». Les filets s'étirent depuis le centre, le titre passe du flou
 * à l'encre nette, les encadrés et le sommaire se posent, le bandeau défile, puis l'article apparaît.
 * Sobre et court (≈ 1,6 s), sans rotation ni rebond.
 */
function spinIn() {
  const paper = document.querySelector<HTMLElement>('[data-paper]');
  if (!paper || !html.classList.contains('spin')) return;
  lenis.stop();
  const q = (sel: string) => paper.querySelectorAll<HTMLElement>(sel);
  const fromCenter = 'inset(0% 50% 0% 50%)';
  const open = 'inset(0% 0% 0% 0%)';
  const first = document.querySelector<HTMLElement>('[data-page]');
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      gsap.set([...q('.mast__top, .mast__title, .ear, .orn, .sommaire, .band'), first].filter(Boolean), { clearProps: 'all' });
      lenis.start();
      ScrollTrigger.refresh();
    },
  });
  gsap.set(q('.mast__top, .sommaire'), { clipPath: fromCenter });
  gsap.set(q('.mast__title'), { autoAlpha: 0, filter: 'blur(8px)', scale: 1.03 });
  gsap.set(q('.orn'), { autoAlpha: 0 });
  gsap.set(q('.ear--l'), { autoAlpha: 0, x: -14 });
  gsap.set(q('.ear--r'), { autoAlpha: 0, x: 14 });
  gsap.set(q('.band'), { clipPath: 'inset(0% 100% 0% 0%)' });
  if (first) gsap.set(first, { autoAlpha: 0, y: 18 });
  html.classList.remove('spin');
  tl.to(q('.mast__top'), { clipPath: open, duration: 0.7, ease: 'power2.inOut' }, 0)
    .to(q('.mast__title'), { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 0.9 }, 0.15)
    .to(q('.orn'), { autoAlpha: 1, duration: 0.5 }, 0.55)
    .to(q('.ear'), { autoAlpha: 1, x: 0, duration: 0.6 }, 0.5)
    .to(q('.sommaire'), { clipPath: open, duration: 0.7, ease: 'power2.inOut' }, 0.55)
    .to(q('.band'), { clipPath: open, duration: 0.6, ease: 'power2.inOut' }, 0.85);
  if (first) tl.to(first, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.05);
}

/** Séries photo : la bande défile sur place (glisser ou flèches), avec le compteur « Photos 1 à 4 sur 7 ». */
function strips() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('.serie').forEach((serie) => {
    const strip = serie.querySelector<HTMLElement>('[data-strip]');
    const nav = serie.querySelector<HTMLElement>('[data-strip-nav]');
    const prev = serie.querySelector<HTMLButtonElement>('[data-strip-prev]');
    const next = serie.querySelector<HTMLButtonElement>('[data-strip-next]');
    const count = serie.querySelector<HTMLElement>('[data-strip-count]');
    if (!strip || !nav || !prev || !next || !count) return;
    const items = Array.from(strip.children) as HTMLElement[];
    const step = () => {
      const a = items[0], b = items[1];
      return a && b ? b.offsetLeft - a.offsetLeft : strip.clientWidth;
    };
    const update = () => {
      const s = step();
      const visible = Math.max(1, Math.floor((strip.clientWidth + s - (items[0]?.offsetWidth ?? 0) + 2) / s));
      const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
      const first = atEnd ? Math.max(0, items.length - visible) : Math.min(items.length - 1, Math.round(strip.scrollLeft / s));
      const last = Math.min(items.length, first + visible);
      nav.hidden = items.length <= visible;
      count.textContent =
        visible > 1 ? `Photos ${first + 1} à ${last} sur ${items.length}` : `Photo ${first + 1} sur ${items.length}`;
      prev.disabled = strip.scrollLeft <= 2;
      next.disabled = atEnd;
    };
    const go = (dir: number) => {
      const s = step();
      const visible = Math.max(1, Math.floor((strip.clientWidth + s - (items[0]?.offsetWidth ?? 0) + 2) / s));
      strip.scrollBy({ left: dir * s * visible, behavior: reduce ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    strip.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });
}

/** Les photos prennent leurs couleurs en arrivant au milieu de l'écran. */
function colorize() {
  gsap.utils.toArray<HTMLElement>('.photo img').forEach((img) => {
    gsap.fromTo(
      img,
      { filter: 'grayscale(1) contrast(1.08)' },
      {
        filter: 'grayscale(0) contrast(1)',
        ease: 'none',
        scrollTrigger: { trigger: img, start: 'top 90%', end: 'top 45%', scrub: 0.5 },
      },
    );
  });
}

/** Le bandeau « Édition spéciale » : il avance seul et accélère avec la lecture (d'après ScrollVelocity, React Bits). */
function ticker() {
  const track = document.querySelector<HTMLElement>('[data-band] .band__track');
  if (!track) return;
  let x = 0;
  let dir = -1;
  const half = () => track.scrollWidth / 2;
  const tick = (_t: number, dt: number) => {
    const v = lenis.velocity || 0;
    if (Math.abs(v) > 0.2) dir = v > 0 ? -1 : 1;
    x += dir * (0.05 + Math.min(Math.abs(v) * 0.02, 1.2)) * dt;
    const w = half();
    if (w > 0) x = gsap.utils.wrap(-w, 0, x);
    track.style.transform = `translate3d(${x}px,0,0)`;
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

/** Grain de papier très léger (d'après Noise, React Bits). */
function grain() {
  const TILE = 220;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = TILE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(TILE, TILE);
  let seed = 1013904223;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.max(0, Math.min(255, (0.62 + (rand() + rand() - 1) * 0.7) * 255));
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const layer = document.createElement('div');
  layer.className = 'grain';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`;
  document.body.append(layer);
}

/* ---------- Fenêtres : ouvrir, fermer, couper le défilement derrière ---------- */

let opener: HTMLElement | null = null;

function openDialog(d: HTMLDialogElement, from: HTMLElement | null) {
  opener = from;
  d.setAttribute('data-lenis-prevent', '');
  d.showModal();
  lenis.stop();
}

document.querySelectorAll<HTMLDialogElement>('dialog').forEach((d) => {
  d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
  d.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t === d || t.classList.contains('lightbox__wrap') || t.classList.contains('player__wrap')) d.close();
  });
  d.addEventListener('close', () => {
    lenis.start();
    opener?.focus();
  });
});

document.querySelectorAll<HTMLElement>('[data-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const d = document.getElementById(btn.dataset.open!) as HTMLDialogElement | null;
    if (!d) return;
    openDialog(d, btn);
    if (!reduce) gsap.from(d, { xPercent: 12, autoAlpha: 0, duration: 0.45, ease: 'power3.out' });
  });
});

/* ---------- Les émissions en plus : la rubrique s'ouvre sur place ---------- */

document.querySelectorAll<HTMLButtonElement>('[data-expand]').forEach((btn) => {
  const region = document.getElementById(btn.dataset.expand!);
  if (!region) return;
  const label = btn.textContent?.trim() ?? '';
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? label : 'Moins d\'émissions';
    if (open) {
      gsap.to(region, {
        height: 0,
        duration: reduce ? 0 : 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          region.hidden = true;
          gsap.set(region, { clearProps: 'height' });
          ScrollTrigger.refresh();
        },
      });
    } else {
      region.hidden = false;
      gsap.from(region, { height: 0, duration: reduce ? 0 : 0.6, ease: 'power2.out', onComplete: () => ScrollTrigger.refresh() });
      gsap.from(region.querySelectorAll('.video'), { y: 24, autoAlpha: 0, duration: reduce ? 0 : 0.6, stagger: 0.06, delay: 0.1 });
    }
  });
});

/* ---------- Visionneuse : photos et magazines ---------- */

type LbItem = { src: string; alt: string; cap: string; meta: string };
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');

if (lightbox) {
  const groups = new Map<string, LbItem[]>();
  document.querySelectorAll<HTMLScriptElement>('script[data-lb-group]').forEach((s) => {
    try {
      groups.set(s.dataset.lbGroup!, JSON.parse(s.textContent || '[]'));
    } catch {
      /* groupe ignoré */
    }
  });

  const img = lightbox.querySelector<HTMLImageElement>('.lightbox__img')!;
  const cap = lightbox.querySelector<HTMLElement>('[data-lb-cap]')!;
  const meta = lightbox.querySelector<HTMLElement>('[data-lb-meta]')!;
  let list: LbItem[] = [];
  let current = 0;

  const show = (i: number) => {
    if (!list.length) return;
    current = (i + list.length) % list.length;
    const it = list[current];
    img.src = it.src;
    img.alt = it.alt;
    cap.textContent = it.cap;
    meta.textContent = `${it.meta} · ${current + 1} / ${list.length}`;
    const next = list[(current + 1) % list.length];
    if (next) new Image().src = next.src;
  };

  document.querySelectorAll<HTMLElement>('[data-lb-open]').forEach((el) => {
    el.addEventListener('click', () => {
      list = groups.get(el.dataset.lbOpen!) ?? [];
      if (!list.length) return;
      show(Number(el.dataset.lbIndex) || 0);
      openDialog(lightbox, el);
    });
  });

  lightbox.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(current - 1));
  lightbox.querySelector('[data-lb-next]')?.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

/* ---------- Lecteur vidéo (YouTube et Instagram) ---------- */

const player = document.querySelector<HTMLDialogElement>('#player');

if (player) {
  const frame = player.querySelector('iframe')!;
  const heading = player.querySelector<HTMLElement>('[data-player-heading]')!;
  const out = player.querySelector<HTMLAnchorElement>('[data-player-out]')!;

  document.querySelectorAll<HTMLElement>('[data-player]').forEach((el) => {
    el.addEventListener('click', () => {
      const tall = el.dataset.playerFormat === 'tall';
      player.classList.toggle('player--tall', tall);
      frame.src = el.dataset.player ?? 'about:blank';
      frame.title = el.dataset.playerTitle ?? 'Vidéo';
      heading.textContent = el.dataset.playerTitle ?? '';
      out.href = el.dataset.playerLink ?? '#';
      out.textContent = tall ? 'Ouvrir sur Instagram ↗' : 'Ouvrir sur YouTube ↗';
      openDialog(player, el);
    });
  });

  player.addEventListener('close', () => {
    frame.src = 'about:blank';
  });
}

// Arrivée directe sur une page (lien partagé avec #photos, par exemple).
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) requestAnimationFrame(() => lenis.scrollTo(target, { immediate: true }));
}

/* ---------- Le coup de surligneur sur les titres de rubrique ---------- */

// Le trait se dessine de gauche à droite quand le titre arrive à l'écran (voir .hl dans main.css).
(function highlighter() {
  const marks = document.querySelectorAll<HTMLElement>('.rubrique .hl');
  if (!marks.length) return;
  if (reduce || !('IntersectionObserver' in window)) {
    marks.forEach((m) => m.classList.add('is-on'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-on');
        io.unobserve(e.target);
      });
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  marks.forEach((m) => io.observe(m));
})();

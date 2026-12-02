import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const loops: gsap.core.Timeline[] = [];

function whenVisible(target: Element, timeline: gsap.core.Animation) {
  loops.push(timeline as gsap.core.Timeline);
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) timeline.resume();
      else timeline.pause();
    },
    { rootMargin: '160px' },
  );
  io.observe(target);
}

function svgOrigin(vars: gsap.TweenVars): gsap.TweenVars {
  return { force3D: false, transformBox: 'fill-box', ...vars };
}

function shoutLoops() {
  const cards = gsap.utils.toArray<HTMLElement>('[data-shout]');
  const shoutTimelines: gsap.core.Timeline[] = [];
  cards.forEach((card, index) => {
    const body = card.querySelector('[data-part="body"]');
    const open = card.querySelector('[data-part="mouth-open"]');
    const shut = card.querySelector('[data-part="mouth-shut"]');
    const arms = card.querySelectorAll('[data-part="arm-l"], [data-part="arm-r"]');
    const browL = card.querySelector('[data-part="brow-l"]');
    const browR = card.querySelector('[data-part="brow-r"]');
    const bang = card.querySelector('[data-part="bang"]');
    const bubble = card.querySelector('[data-part="bubble"]');
    const mark = card.querySelector('.shout-mark');
    const lines = gsap.utils.toArray<HTMLElement>(card.querySelectorAll('.shout-lines li'));
    let line = 0;
    gsap.set(shut, { opacity: 0 });
    gsap.set(lines, { opacity: 0 });
    if (lines[0]) gsap.set(lines[0], { opacity: 1 });

    const tl = gsap.timeline({
      repeat: -1,
      onRepeat: () => {
        if (!lines.length) return;
        line = (line + 1) % lines.length;
        gsap.set(lines, { opacity: 0 });
        gsap.set(lines[line], { opacity: 1 });
      },
    });
    const beat = index * 0.48;
    tl.fromTo(bubble, { scale: 0.15 }, svgOrigin({ scale: 1.2, duration: 0.28, ease: 'back.out(2.6)', transformOrigin: '18% 100%' }), beat)
      .to(bubble, svgOrigin({ scale: 1, duration: 0.14, ease: 'power2.out' }), beat + 0.28)
      .fromTo(body, { scaleX: 1, scaleY: 1, x: 0 }, svgOrigin({ scaleX: 1.5, scaleY: 0.55, x: 12, duration: 0.12, ease: 'power3.out', transformOrigin: '50% 100%' }), beat)
      .to(body, svgOrigin({ scaleX: 0.7, scaleY: 1.4, x: -12, duration: 0.12, ease: 'power2.inOut', transformOrigin: '50% 100%' }), beat + 0.12)
      .to(body, svgOrigin({ scaleX: 1.24, scaleY: 0.78, x: 8, duration: 0.1, transformOrigin: '50% 100%' }), beat + 0.24)
      .to(body, svgOrigin({ scaleX: 1, scaleY: 1, x: 0, duration: 0.16, ease: 'back.out(2)', transformOrigin: '50% 100%' }), beat + 0.36)
      .to(arms, svgOrigin({ rotation: index % 2 ? 40 : -40, duration: 0.14, transformOrigin: '70% 90%' }), beat)
      .to(arms, svgOrigin({ rotation: 0, duration: 0.24, ease: 'back.out(2)' }), beat + 0.2)
      .to(open, svgOrigin({ scaleY: 1.55, duration: 0.12, ease: 'back.out(2)', transformOrigin: '50% 50%' }), beat + 0.02)
      .to(open, svgOrigin({ scaleY: 1, duration: 0.16, transformOrigin: '50% 50%' }), beat + 0.5)
      .to(browL, svgOrigin({ rotation: -32, duration: 0.12, transformOrigin: '80% 80%' }), beat)
      .to(browR, svgOrigin({ rotation: 32, duration: 0.12, transformOrigin: '20% 80%' }), beat)
      .to([browL, browR], svgOrigin({ rotation: 0, duration: 0.2 }), beat + 0.42)
      .fromTo(bang, { scale: 0.2, opacity: 0 }, svgOrigin({ scale: 1.4, opacity: 1, duration: 0.16, ease: 'back.out(3)', transformOrigin: '50% 50%' }), beat)
      .to(bang, { opacity: 0.25, duration: 0.28 }, beat + 0.34)
      .fromTo(mark, { scale: 0, rotation: -18 }, svgOrigin({ scale: 1.45, rotation: 12, duration: 0.2, ease: 'back.out(3)', transformOrigin: '50% 50%' }), beat + 0.04)
      .to(mark, svgOrigin({ scale: 1, rotation: 0, duration: 0.14 }), beat + 0.28)
      .to({}, { duration: 0.25 }, beat + 0.78);
    shoutTimelines.push(tl);
    whenVisible(card, tl);
  });

  const group = document.querySelector('#shout-ghosts');
  if (!group) return;
  ScrollTrigger.create({
    trigger: group,
    start: 'top 85%',
    end: 'bottom 15%',
    onUpdate: (self) => {
      const speed = 0.85 + self.progress * 1.15;
      shoutTimelines.forEach((timeline) => timeline.timeScale(speed));
    },
  });
}

function beachLoop() {
  const scene = document.querySelector('#beach-scene');
  if (!scene) return;
  const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });
  tl.to(scene.querySelectorAll('.bather'), svgOrigin({ scaleY: 1.22, scaleX: 0.88, rotation: 7, duration: 1.1, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }), 0)
    .to(scene.querySelectorAll('.wave-arm'), svgOrigin({ rotation: -42, duration: 0.55, yoyo: true, repeat: 3, transformOrigin: '70% 100%' }), 0)
    .to(scene.querySelector('.umbrella'), svgOrigin({ rotation: 18, duration: 1.6, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }), 0)
    .to(scene.querySelector('.sun'), svgOrigin({ rotation: 160, duration: 4, ease: 'none', transformOrigin: '50% 50%' }), 0)
    .to(scene.querySelectorAll('.wave'), { x: -54, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
    .to(scene.querySelector('.cloud'), { x: 42, duration: 2.4, yoyo: true, repeat: 1 }, 0)
    .to(scene.querySelectorAll('.drink'), svgOrigin({ y: -56, rotation: 18, duration: 0.65, yoyo: true, repeat: 5, transformOrigin: '50% 80%' }), 0)
    .to(scene.querySelector('.float-heart'), { y: -36, duration: 1.2, yoyo: true, repeat: 2 }, 0);
  whenVisible(scene, tl);
}

function typingLoop() {
  const slot = document.querySelector('#laptop-ghost');
  if (!slot) return;
  const tl = gsap.timeline({ repeat: -1 });
  const notes = slot.querySelectorAll('.fly-note');
  tl.to(slot.querySelector('.hand'), svgOrigin({ y: -34, rotation: 18, duration: 0.08, yoyo: true, repeat: 13, ease: 'power1.inOut' }), 0)
    .to(slot.querySelector('.hand-r'), svgOrigin({ y: -34, rotation: -16, duration: 0.08, yoyo: true, repeat: 13, ease: 'power1.inOut' }), 0.08)
    .to(slot.querySelectorAll('.key'), svgOrigin({ scaleY: 0.3, duration: 0.08, yoyo: true, repeat: 13, stagger: 0.03, transformOrigin: '50% 100%' }), 0)
    .to(slot.querySelector('[data-part="glow"]'), { opacity: 0.75, duration: 0.22, yoyo: true, repeat: 5 }, 0)
    .fromTo(notes, { y: 30, scale: 0.5, opacity: 0 }, { y: -70, scale: 1.15, opacity: 1, duration: 0.55, stagger: 0.28, ease: 'back.out(2)' }, 0.15)
    .to(notes, { y: -130, opacity: 0, duration: 0.4, stagger: 0.1 }, 1.15);
  whenVisible(slot, tl);
}

function heroLoop() {
  const slot = document.querySelector('#superhero-ghost');
  const stage = document.querySelector('#fly-stage');
  if (!(slot instanceof HTMLElement) || !(stage instanceof HTMLElement)) return;
  const bits = slot.querySelectorAll('[data-part="cape"] path');
  bits.forEach((path, index) => {
    gsap.to(path, svgOrigin({
      rotation: index % 2 === 0 ? 42 : -48,
      duration: 0.26 + index * 0.04,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      transformOrigin: '50% 0%',
      delay: index * 0.08,
    }));
  });
  gsap.to(slot.querySelector('[data-part="hero-body"]'), svgOrigin({
    rotation: -12,
    y: -8,
    duration: 0.45,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
    transformOrigin: '40% 45%',
  }));
  gsap.to(slot.querySelector('[data-part="speed"]'), {
    x: -36,
    opacity: 0.15,
    scaleX: 1.8,
    duration: 0.22,
    yoyo: true,
    repeat: -1,
    ease: 'none',
    transformOrigin: '100% 50%',
  });
  gsap.fromTo(
    slot.querySelectorAll('.speed-lines span'),
    { scaleX: 1, opacity: 1 },
    {
      scaleX: 0.45,
      opacity: 0.85,
      duration: 0.14,
      yoyo: true,
      repeat: -1,
      stagger: 0.05,
      ease: 'none',
      transformOrigin: '100% 50%',
    },
  );
  const travel = Math.max(320, stage.clientWidth - 40);
  const flight = gsap.to(slot, {
    duration: 2.4,
    repeat: -1,
    ease: 'none',
    motionPath: {
      path: [
        { x: -260, y: 70 },
        { x: travel * 0.22, y: 8 },
        { x: travel * 0.55, y: 78 },
        { x: travel * 0.82, y: 6 },
        { x: travel + 40, y: 48 },
      ],
      curviness: 1.4,
    },
  });
  whenVisible(stage, flight);
}

function storyFlight() {
  const flyer = document.querySelector('#story-flyer');
  const story = document.querySelector('#pain-story');
  if (!flyer || !story) return;
  const wide = window.matchMedia('(min-width: 800px)').matches;
  const grid = document.querySelector('#shout-ghosts');
  const pin = wide && !!grid && grid.getBoundingClientRect().height < window.innerHeight * 1.2;
  gsap.fromTo(
    flyer,
    { x: -180, y: 10, rotation: -8 },
    {
      motionPath: {
        path: [
          { x: -180, y: 30 },
          { x: 180, y: -20 },
          { x: 420, y: 16 },
          { x: Math.min(window.innerWidth - 40, 980), y: -12 },
        ],
        curviness: 1.2,
      },
      rotation: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: story,
        start: pin ? 'top 96px' : 'top 70%',
        end: pin ? '+=80%' : 'bottom 20%',
        pin,
        pinSpacing: pin,
        scrub: 0.45,
        anticipatePin: 1,
      },
    },
  );
  gsap.to(flyer.querySelectorAll('[data-part="cape"] path'), {
    rotation: 18,
    transformOrigin: '50% 0%',
    yoyo: true,
    repeat: -1,
    duration: 0.35,
    stagger: 0.06,
    ease: 'sine.inOut',
  });
}

function counters() {
  gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const decimals = Number(el.dataset.decimals || 0);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    el.style.minWidth = `${(el.textContent || '').length}ch`;
    const state = { value: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          value: target,
          duration: 1.15,
          ease: 'power2.out',
          onUpdate: () => {
            const shown = decimals ? state.value.toFixed(decimals) : Math.round(state.value).toLocaleString('en-US');
            el.textContent = `${prefix}${shown}${suffix}`;
          },
        });
      },
    });
  });
}

function textReveals() {
  // SplitText's line masks were clipping the tops of Nunito glyphs.
  // Reveal the whole heading instead, and leave the letters untouched.
  document.querySelectorAll('main h2').forEach((heading) => {
    gsap.from(heading, {
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
      immediateRender: false,
      clearProps: 'opacity',
      scrollTrigger: { trigger: heading, start: 'top 92%' },
    });
  });
}

function buttons() {
  document.querySelectorAll<HTMLElement>('.btn').forEach((button) => {
    button.addEventListener('pointerenter', () => {
      gsap.to(button, { scale: 1.06, y: -2, duration: 0.28, ease: 'back.out(2.2)' });
    });
    button.addEventListener('pointerleave', () => {
      gsap.to(button, { scale: 1, y: 0, duration: 0.35, ease: 'elastic.out(1, 0.45)' });
    });
    button.addEventListener('pointerdown', () => {
      gsap.to(button, { scale: 0.94, duration: 0.08, ease: 'power2.out' });
    });
  });
}

function ambient() {
  const layer = document.querySelector('[data-ambient]');
  if (!layer) return;
  gsap.to(layer.querySelector('.amb-ghost'), { y: -14, rotation: 6, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to(layer.querySelectorAll('.amb-cloud'), { x: 22, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.8 });
  gsap.to(layer.querySelectorAll('.amb-spark'), { opacity: 0.2, scale: 0.7, duration: 1.3, yoyo: true, repeat: -1, stagger: 0.25, transformOrigin: '50% 50%' });
}

function pageWipe() {
  const wipe = document.querySelector('.page-wipe');
  if (!wipe) return;
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a');
    if (!(link instanceof HTMLAnchorElement)) return;
    if (link.target || link.hasAttribute('download') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const next = new URL(link.href, location.href);
    if (next.origin !== location.origin) return;
    if (next.pathname === location.pathname && next.hash) return;
    event.preventDefault();
    gsap.to(wipe, {
      opacity: 1,
      duration: 0.16,
      ease: 'power1.out',
      onComplete: () => {
        location.href = link.href;
      },
    });
  });
}

function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

export function start() {
  document.documentElement.classList.add('motion');
  smoothScroll();
  shoutLoops();
  beachLoop();
  typingLoop();
  heroLoop();
  storyFlight();
  counters();
  textReveals();
  buttons();
  ambient();
  pageWipe();
  ScrollTrigger.refresh();
}

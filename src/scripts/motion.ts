import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const loops: gsap.core.Timeline[] = [];

function whenVisible(target: Element, timeline: gsap.core.Timeline) {
  loops.push(timeline);
  timeline.pause(0);
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) timeline.play();
      else timeline.pause();
    },
    { rootMargin: '120px' },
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
    gsap.set(open, svgOrigin({ scaleY: 0.08, opacity: 1, transformOrigin: '50% 50%' }));
    gsap.set(lines, { opacity: 0 });
    if (lines[0]) gsap.set(lines[0], { opacity: 1 });

    const tl = gsap.timeline({
      repeat: -1,
      delay: index * 0.28,
      onRepeat: () => {
        if (!lines.length) return;
        line = (line + 1) % lines.length;
        gsap.set(lines, { opacity: 0 });
        gsap.set(lines[line], { opacity: 1 });
      },
    });
    tl.fromTo(bubble, { scale: 0 }, svgOrigin({ scale: 1.18, duration: 0.22, ease: 'back.out(3)' }), 0)
      .to(bubble, svgOrigin({ scale: 1, duration: 0.12, ease: 'power2.out' }), 0.22)
      .fromTo(body, { scaleX: 1, scaleY: 1, x: 0 }, svgOrigin({ scaleX: 1.48, scaleY: 0.58, x: 10, duration: 0.12, ease: 'power3.out', transformOrigin: '50% 100%' }), 0)
      .to(body, svgOrigin({ scaleX: 0.72, scaleY: 1.38, x: -10, duration: 0.12, ease: 'power2.inOut', transformOrigin: '50% 100%' }), 0.12)
      .to(body, svgOrigin({ scaleX: 1.22, scaleY: 0.8, x: 7, duration: 0.1, transformOrigin: '50% 100%' }), 0.24)
      .to(body, svgOrigin({ scaleX: 1, scaleY: 1, x: 0, duration: 0.16, ease: 'back.out(2)', transformOrigin: '50% 100%' }), 0.36)
      .to(arms, svgOrigin({ rotation: index % 2 ? 36 : -36, duration: 0.14, transformOrigin: '70% 90%' }), 0)
      .to(arms, svgOrigin({ rotation: 0, duration: 0.22, ease: 'back.out(2)' }), 0.2)
      .to(open, svgOrigin({ scaleY: 1.45, duration: 0.12, ease: 'back.out(2)', transformOrigin: '50% 50%' }), 0.02)
      .to(shut, { opacity: 0, duration: 0.08 }, 0.02)
      .to(open, svgOrigin({ scaleY: 0.08, duration: 0.16, transformOrigin: '50% 50%' }), 0.48)
      .to(shut, { opacity: 1, duration: 0.1 }, 0.52)
      .to(browL, svgOrigin({ rotation: -28, duration: 0.12, transformOrigin: '80% 80%' }), 0)
      .to(browR, svgOrigin({ rotation: 28, duration: 0.12, transformOrigin: '20% 80%' }), 0)
      .to([browL, browR], svgOrigin({ rotation: 0, duration: 0.2 }), 0.4)
      .fromTo(bang, { scale: 0.2, opacity: 0 }, svgOrigin({ scale: 1.35, opacity: 1, duration: 0.16, ease: 'back.out(3)', transformOrigin: '50% 50%' }), 0)
      .to(bang, { opacity: 0.2, duration: 0.25 }, 0.35)
      .fromTo(mark, { scale: 0, rotation: -18 }, svgOrigin({ scale: 1.4, rotation: 10, duration: 0.2, ease: 'back.out(3)', transformOrigin: '50% 50%' }), 0.04)
      .to(mark, svgOrigin({ scale: 1, rotation: 0, duration: 0.12 }), 0.26)
      .to({}, { duration: 0.18 }, 0.72);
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
  tl.to(scene.querySelectorAll('.bather'), svgOrigin({ scaleY: 1.1, scaleX: 0.92, duration: 1.3, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }), 0)
    .to(scene.querySelector('.umbrella'), svgOrigin({ rotation: 16, duration: 1.8, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }), 0)
    .to(scene.querySelector('.sun'), svgOrigin({ rotation: 140, duration: 4, ease: 'none', transformOrigin: '50% 50%' }), 0)
    .to(scene.querySelectorAll('.wave'), { x: -46, duration: 1.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
    .to(scene.querySelector('.cloud'), { x: 36, duration: 2.6, yoyo: true, repeat: 1 }, 0)
    .to(scene.querySelectorAll('.drink'), svgOrigin({ y: -24, rotation: 12, duration: 0.8, yoyo: true, repeat: 4, transformOrigin: '50% 80%' }), 0)
    .to(scene.querySelector('.float-heart'), { y: -28, duration: 1.4, yoyo: true, repeat: 2 }, 0);
  whenVisible(scene, tl);
}

function typingLoop() {
  const slot = document.querySelector('#laptop-ghost');
  if (!slot) return;
  const tl = gsap.timeline({ repeat: -1 });
  tl.to(slot.querySelector('.hand'), svgOrigin({ y: 18, rotation: 16, duration: 0.07, yoyo: true, repeat: 11, ease: 'power1.inOut' }), 0)
    .to(slot.querySelector('.hand-r'), svgOrigin({ y: 18, rotation: -14, duration: 0.07, yoyo: true, repeat: 11, ease: 'power1.inOut' }), 0.07)
    .to(slot.querySelectorAll('.key'), svgOrigin({ scaleY: 0.35, duration: 0.07, yoyo: true, repeat: 11, stagger: 0.04, transformOrigin: '50% 100%' }), 0)
    .to(slot.querySelector('[data-part="glow"]'), { opacity: 0.7, duration: 0.25, yoyo: true, repeat: 5 }, 0)
    .to(slot.querySelector('[data-part="eyes"]'), svgOrigin({ scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }), 0.9)
    .fromTo(slot.querySelectorAll('.screen-line'), { scaleX: 0.15 }, svgOrigin({ scaleX: 1, duration: 0.28, stagger: 0.12, transformOrigin: '0% 50%' }), 0.1)
    .fromTo(
      slot.querySelectorAll('[data-part="note"]'),
      { opacity: 0, y: 16, scale: 0.4 },
      svgOrigin({ opacity: 1, y: -78, scale: 1.15, duration: 0.55, stagger: 0.22, ease: 'back.out(1.8)' }),
      0.25,
    )
    .to(slot.querySelectorAll('[data-part="note"]'), { opacity: 0, y: -120, duration: 0.3, stagger: 0.08 }, 1.35);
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
  const travel = Math.max(180, stage.clientWidth - slot.offsetWidth - 8);
  const flight = gsap.to(slot, {
    duration: 2.6,
    repeat: -1,
    ease: 'none',
    motionPath: {
      path: [
        { x: -30, y: 48 },
        { x: travel * 0.28, y: 4 },
        { x: travel * 0.62, y: 56 },
        { x: travel, y: 12 },
      ],
      curviness: 1.35,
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
        start: pin ? 'top top' : 'top 70%',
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
      y: 12,
      duration: 0.5,
      ease: 'power2.out',
      immediateRender: false,
      clearProps: 'opacity,transform',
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

import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);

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

function shoutLoops() {
  const cards = gsap.utils.toArray<HTMLElement>('[data-shout]');
  const shoutTimelines: gsap.core.Timeline[] = [];
  cards.forEach((card, index) => {
    const body = card.querySelector('[data-part="body"]');
    const eyes = card.querySelector('[data-part="eyes"]');
    const open = card.querySelector('[data-part="mouth-open"]');
    const shut = card.querySelector('[data-part="mouth-shut"]');
    const arms = card.querySelectorAll('[data-part="arm-l"], [data-part="arm-r"]');
    const bang = card.querySelector('[data-part="bang"]');
    const bubble = card.querySelector('[data-part="bubble"]');
    const mark = card.querySelector('.shout-mark');
    const lines = card.querySelectorAll('.shout-lines li');
    gsap.set(open, { opacity: 0, transformOrigin: '50% 50%' });
    gsap.set(lines, { opacity: 0, y: 8 });
    if (lines[0]) gsap.set(lines[0], { opacity: 1, y: 0 });

    const tl = gsap.timeline({
      repeat: -1,
      delay: index * 0.18,
      defaults: { ease: 'power2.inOut' },
    });
    tl.to(body, { scaleX: 1.16, scaleY: 0.84, duration: 0.16, transformOrigin: '50% 90%' }, 0)
      .to(body, { scaleX: 0.92, scaleY: 1.12, duration: 0.18 }, 0.16)
      .to(body, { scaleX: 1, scaleY: 1, duration: 0.22 }, 0.36)
      .to(arms, { rotate: index % 2 ? 28 : -28, duration: 0.16, transformOrigin: '80% 80%' }, 0)
      .to(arms, { rotate: 0, duration: 0.28 }, 0.2)
      .to(open, { opacity: 1, duration: 0.08 }, 0.05)
      .to(shut, { opacity: 0, duration: 0.08 }, 0.05)
      .to(open, { opacity: 0, duration: 0.12 }, 0.42)
      .to(shut, { opacity: 1, duration: 0.12 }, 0.42)
      .to(eyes, { scaleY: 0.15, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, 0.7)
      .fromTo(bang, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, transformOrigin: '50% 50%' }, 0.02)
      .to(bang, { opacity: 0.35, duration: 0.3 }, 0.28)
      .fromTo(bubble, { scale: 0.86 }, { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 0)
      .fromTo(mark, { scale: 0.4, rotation: -12 }, { scale: 1.15, rotation: 8, duration: 0.2, transformOrigin: '50% 50%' }, 0.04);

    lines.forEach((line, lineIndex) => {
      tl.to(line, { opacity: 1, y: 0, duration: 0.18 }, lineIndex * 0.9)
        .to(line, { opacity: 0, y: -8, duration: 0.16 }, lineIndex * 0.9 + 0.7);
    });
    if (lines.length) tl.to({}, { duration: 0.2 }, lines.length * 0.9);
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
  tl.to(scene.querySelectorAll('.bather'), { scaleY: 1.04, scaleX: 0.98, duration: 1.6, yoyo: true, repeat: 1, transformOrigin: '50% 80%' }, 0)
    .to(scene.querySelector('.umbrella'), { rotation: 7, duration: 2.2, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 0)
    .to(scene.querySelector('.sun'), { rotation: 28, duration: 4.4, ease: 'none', transformOrigin: '50% 50%' }, 0)
    .to(scene.querySelectorAll('.wave'), { x: -22, duration: 2.1, yoyo: true, repeat: 1 }, 0)
    .to(scene.querySelector('.cloud'), { x: 18, duration: 3.2, yoyo: true, repeat: 1 }, 0)
    .to(scene.querySelectorAll('.drink'), { y: -12, rotation: 6, duration: 1.1, yoyo: true, repeat: 3, transformOrigin: '50% 80%' }, 0)
    .to(scene.querySelector('.float-heart'), { y: -16, opacity: 0.45, duration: 1.8, yoyo: true, repeat: 1 }, 0);
  whenVisible(scene, tl);
}

function typingLoop() {
  const slot = document.querySelector('#laptop-ghost');
  if (!slot) return;
  const tl = gsap.timeline({ repeat: -1 });
  tl.to(slot.querySelector('.hand'), { y: 7, rotation: 10, duration: 0.12, yoyo: true, repeat: 7, ease: 'power1.inOut' }, 0)
    .to(slot.querySelector('.hand-r'), { y: 7, rotation: -8, duration: 0.12, yoyo: true, repeat: 7, ease: 'power1.inOut' }, 0.06)
    .to(slot.querySelectorAll('.key'), { scaleY: 0.55, duration: 0.1, yoyo: true, repeat: 7, stagger: 0.05, transformOrigin: '50% 100%' }, 0)
    .to(slot.querySelector('[data-part="glow"]'), { opacity: 0.45, duration: 0.35, yoyo: true, repeat: 3 }, 0)
    .to(slot.querySelector('[data-part="eyes"]'), { scaleY: 0.15, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, 1.2)
    .to(slot.querySelectorAll('.screen-line'), { scaleX: 1, opacity: 1, duration: 0.35, stagger: 0.18, transformOrigin: '0% 50%' }, 0.2)
    .fromTo(
      slot.querySelectorAll('[data-part="note"]'),
      { opacity: 0, y: 10, scale: 0.7 },
      { opacity: 1, y: -18, scale: 1, duration: 0.45, stagger: 0.28, ease: 'back.out(1.6)' },
      0.35,
    )
    .to(slot.querySelectorAll('[data-part="note"]'), { opacity: 0, y: -36, duration: 0.35, stagger: 0.12 }, 1.5);
  whenVisible(slot, tl);
}

function heroLoop() {
  const slot = document.querySelector('#superhero-ghost');
  if (!slot) return;
  const bits = slot.querySelectorAll('[data-part="cape"] path');
  const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });
  tl.to(slot.querySelector('[data-part="hero-body"]'), { y: -10, rotation: 4, duration: 1.1, yoyo: true, repeat: 1, transformOrigin: '50% 60%' }, 0)
    .to(bits, { rotation: (index) => (index % 2 ? 14 : -16), duration: 0.45, yoyo: true, repeat: 3, transformOrigin: '50% 0%', stagger: 0.08 }, 0)
    .to(slot.querySelector('[data-part="speed"]'), { x: -10, opacity: 0.2, duration: 0.35, yoyo: true, repeat: 3 }, 0);
  whenVisible(slot, tl);

  const section = slot.closest('section');
  if (!section) return;
  gsap.fromTo(
    slot,
    { x: -24 },
    {
      x: 36,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 80%', end: 'bottom 30%', scrub: 0.6 },
    },
  );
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
  document.querySelectorAll('main h2').forEach((heading) => {
    if (!(heading instanceof HTMLElement)) return;
    let split: SplitText;
    try {
      split = new SplitText(heading, {
        type: 'words,lines',
        mask: 'lines',
        wordsClass: 'split-word',
        linesClass: 'split-line',
      });
    } catch {
      return;
    }
    gsap.from(split.words, {
      yPercent: 110,
      duration: 0.55,
      stagger: 0.035,
      ease: 'power3.out',
      immediateRender: false,
      scrollTrigger: { trigger: heading, start: 'top 90%' },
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

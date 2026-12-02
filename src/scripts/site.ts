const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  import('./motion')
    .then((mod) => mod.start())
    .catch(() => {
      document.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-in'));
    });
}

const revealAll = () => {
  document.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-in'));
};

if (!reduce && 'IntersectionObserver' in window) {
  const nodes = document.querySelectorAll<HTMLElement>('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
  );
  nodes.forEach((node) => io.observe(node));
} else if (!reduce) {
  revealAll();
}

const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const nav = document.querySelector<HTMLElement>('[data-nav]');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const preview = document.querySelector<HTMLElement>('[data-preview-note]');
const pagesHost = location.hostname.endsWith('github.io') || location.hostname.endsWith('githubusercontent.com');

if (form && preview && pagesHost) {
  form.hidden = true;
  preview.hidden = false;
}

if (form && !pagesHost) {
  const started = form.querySelector<HTMLInputElement>('input[name="started_at"]');
  if (started) started.value = String(Math.floor(Date.now() / 1000));
  form.addEventListener('submit', () => {
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.setAttribute('aria-busy', 'true');
  });
}

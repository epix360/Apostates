import { dissenters } from './data/dissenters.js';
import { renderTeachingsView } from './views/teachingsView.js';
import { renderDissentersView } from './views/dissentersView.js';
import { renderKilledView } from './views/killedView.js';

const mainEl = document.getElementById('app-main');
const navLinks = Array.from(document.querySelectorAll('#nav-main .nav-link'));
const footerYear = document.getElementById('footer-year');

if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) {
    return { section: 'teachings', slug: null };
  }
  const [section, ...rest] = raw.split('/');
  const slug = rest.join('/') || null;

  if (section === 'dissenters' || section === 'killed' || section === 'teachings') {
    return { section, slug };
  }
  return { section: 'teachings', slug: null };
}

function updateDocumentTitle(section, slug) {
  const base = 'What of the Apostates? | Fanaticism kills';
  if (section === 'dissenters') {
    const person = slug ? dissenters.find((d) => d.id === slug) : null;
    document.title = person
      ? `${person.name} — The Dissenters | What of the Apostates?`
      : `The Dissenters | ${base}`;
  } else if (section === 'killed') {
    document.title = `The Killed | ${base}`;
  } else {
    document.title = base;
  }
}

function updateActiveNav(section) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.route === section;
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

let lastSection = null;

function renderCurrentRoute() {
  const { section, slug } = parseRoute();

  // Close memorial dialog if user navigates away
  const dialog = document.getElementById('killed-dialog');
  if (dialog?.open && section !== 'killed') {
    dialog.close();
  }

  updateActiveNav(section);
  updateDocumentTitle(section, slug);

  if (section === 'dissenters') {
    renderDissentersView(mainEl, slug);
  } else if (section === 'killed') {
    renderKilledView(mainEl, slug);
  } else {
    renderTeachingsView(mainEl);
  }

  if (lastSection !== null && lastSection !== section) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  lastSection = section;
}

window.addEventListener('hashchange', renderCurrentRoute);
renderCurrentRoute();

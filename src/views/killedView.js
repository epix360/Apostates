import { killed } from '../data/killed.js';
import {
  assetUrl,
  attachPortraitFallbacks,
  escapeHtml,
  formatYear,
} from '../utils/html.js';

const ERAS = [
  'All',
  'Antiquity',
  'Medieval',
  'Reformation & Renaissance',
  'Early Modern',
  'Modern',
];

let activeDialogList = [...killed];
let activeDialogIndex = -1;
let dialogWired = false;

function getDialog() {
  return document.getElementById('killed-dialog');
}

function renderDialogPerson(index) {
  const dialog = getDialog();
  if (!dialog || index < 0 || index >= activeDialogList.length) return;
  activeDialogIndex = index;
  const person = activeDialogList[index];
  const hasPrev = index > 0;
  const hasNext = index < activeDialogList.length - 1;

  dialog.innerHTML = `
    <div class="dialog-inner">
      <div class="dialog-media">
        <img
          src="${assetUrl(person.portrait)}"
          alt="Portrait of ${escapeHtml(person.name)}"
          data-fallback-name="${escapeHtml(person.name)}"
        />
      </div>
      <div class="dialog-content">
        <div class="dialog-top">
          <div>
            <p class="dialog-era">${escapeHtml(person.era)}</p>
            <h3 id="dialog-person-name" class="dialog-title">${escapeHtml(person.name)}</h3>
            ${
              person.alternateName
                ? `<p class="dialog-alt-name">Also recorded as ${escapeHtml(person.alternateName)}</p>`
                : ''
            }
          </div>
          <button
            type="button"
            id="dialog-close-btn"
            class="dialog-close"
            aria-label="Close memorial record"
          >
            &times;
          </button>
        </div>

        <dl class="dialog-facts">
          <div class="dialog-fact">
            <dt>Killed</dt>
            <dd>${escapeHtml(person.deathDate)}</dd>
          </div>
          <div class="dialog-fact">
            <dt>Location</dt>
            <dd>${escapeHtml(person.location)}</dd>
          </div>
          <div class="dialog-fact">
            <dt>Charge</dt>
            <dd>${escapeHtml(person.charge)}</dd>
          </div>
          <div class="dialog-fact">
            <dt>Method</dt>
            <dd>${escapeHtml(person.method)}</dd>
          </div>
        </dl>

        <p class="dialog-bio">${escapeHtml(person.bio)}</p>

        <div class="dialog-footer">
          <a
            href="${escapeHtml(person.referenceUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Historical reference &nearr;
          </a>
          <div class="dialog-nav">
            <button
              type="button"
              id="dialog-prev-btn"
              class="btn"
              ${hasPrev ? '' : 'disabled'}
              aria-label="Previous person"
            >
              &larr; Prev
            </button>
            <button
              type="button"
              id="dialog-next-btn"
              class="btn"
              ${hasNext ? '' : 'disabled'}
              aria-label="Next person"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  attachPortraitFallbacks(dialog);

  dialog.querySelector('#dialog-close-btn')?.addEventListener('click', () => {
    dialog.close();
  });
  dialog.querySelector('#dialog-prev-btn')?.addEventListener('click', () => {
    if (activeDialogIndex > 0) renderDialogPerson(activeDialogIndex - 1);
  });
  dialog.querySelector('#dialog-next-btn')?.addEventListener('click', () => {
    if (activeDialogIndex < activeDialogList.length - 1) {
      renderDialogPerson(activeDialogIndex + 1);
    }
  });
}

function wireDialogOnce() {
  if (dialogWired) return;
  const dialog = getDialog();
  if (!dialog) return;
  dialogWired = true;

  // Close when clicking backdrop outside dialog content
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // Keyboard arrow navigation while open
  dialog.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft' && activeDialogIndex > 0) {
      event.preventDefault();
      renderDialogPerson(activeDialogIndex - 1);
    } else if (
      event.key === 'ArrowRight' &&
      activeDialogIndex < activeDialogList.length - 1
    ) {
      event.preventDefault();
      renderDialogPerson(activeDialogIndex + 1);
    }
  });
}

export function openKilledDialogById(id, list = killed) {
  wireDialogOnce();
  const dialog = getDialog();
  if (!dialog) return;
  activeDialogList = list;
  const idx = list.findIndex((p) => p.id === id);
  if (idx < 0) return;
  renderDialogPerson(idx);
  if (!dialog.open) {
    dialog.showModal();
  }
}

export function renderKilledView(container, initialSlug) {
  wireDialogOnce();

  let selectedEra = 'All';
  let searchQuery = '';
  let sortOrder = 'chrono-asc';

  container.innerHTML = `
    <section class="container view-section" aria-labelledby="killed-heading">
      <div class="section-intro">
        <div class="section-intro-copy">
          <h2 id="killed-heading" class="section-heading">Killed</h2>
          <p class="section-lead">
            For apostasy, heresy, atheism, and dissent — forty recorded lives spanning 399 BCE to 2017. Select any portrait to inspect the historical record.
          </p>
        </div>
      </div>

      <div class="killed-controls">
        <div class="era-filters" role="group" aria-label="Filter by historical era">
          ${ERAS.map((era) => {
            const count =
              era === 'All' ? killed.length : killed.filter((p) => p.era === era).length;
            return `
              <button
                type="button"
                class="filter-pill js-era-pill"
                data-era="${escapeHtml(era)}"
                aria-pressed="${era === 'All' ? 'true' : 'false'}"
              >
                ${escapeHtml(era)} (${count})
              </button>
            `;
          }).join('')}
        </div>

        <div class="killed-tools">
          <label class="sr-only" for="killed-search">Search memorial records</label>
          <input
            type="search"
            id="killed-search"
            class="search-input"
            placeholder="Search name, place, or charge..."
          />
          <label class="sr-only" for="killed-sort">Sort order</label>
          <select id="killed-sort" class="sort-select" aria-label="Sort memorial records">
            <option value="chrono-asc">Chronological (Oldest first)</option>
            <option value="chrono-desc">Chronological (Most recent)</option>
            <option value="alpha">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      <p id="killed-count" class="killed-count" aria-live="polite"></p>
      <div id="killed-grid" class="killed-grid"></div>
    </section>
  `;

  const gridEl = container.querySelector('#killed-grid');
  const countEl = container.querySelector('#killed-count');
  const searchInput = container.querySelector('#killed-search');
  const sortSelect = container.querySelector('#killed-sort');
  const eraPills = Array.from(container.querySelectorAll('.js-era-pill'));

  function getFilteredList() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = killed.filter((person) => {
      if (selectedEra !== 'All' && person.era !== selectedEra) return false;
      if (!q) return true;
      const haystack = [
        person.name,
        person.alternateName || '',
        person.location,
        person.charge,
        formatYear(person.deathYear),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (sortOrder === 'chrono-asc') {
      sorted.sort((a, b) => a.deathYear - b.deathYear || a.name.localeCompare(b.name));
    } else if (sortOrder === 'chrono-desc') {
      sorted.sort((a, b) => b.deathYear - a.deathYear || a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }

  function renderGrid() {
    const items = getFilteredList();
    countEl.textContent =
      items.length === killed.length
        ? `Showing all ${items.length} historical records.`
        : `Showing ${items.length} of ${killed.length} historical records.`;

    if (!items.length) {
      gridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          No memorial records match your current filter.
        </div>
      `;
      return;
    }

    gridEl.innerHTML = items
      .map(
        (person) => `
        <button
          type="button"
          id="killed-card-${person.id}"
          class="killed-card"
          data-person-id="${person.id}"
          aria-label="Open memorial record for ${escapeHtml(person.name)}, ${escapeHtml(person.deathDate)}"
        >
          <div class="killed-portrait-frame">
            <img
              src="${assetUrl(person.portrait)}"
              alt="${escapeHtml(person.name)}"
              data-fallback-name="${escapeHtml(person.name)}"
              loading="lazy"
            />
            <span class="killed-year-badge">${escapeHtml(formatYear(person.deathYear))}</span>
          </div>
          <div class="killed-card-body">
            <h3 class="killed-card-name">${escapeHtml(person.name)}</h3>
            <p class="killed-card-location">${escapeHtml(person.location)}</p>
          </div>
        </button>
      `
      )
      .join('');

    attachPortraitFallbacks(gridEl);

    gridEl.querySelectorAll('.killed-card').forEach((card) => {
      card.addEventListener('click', () => {
        openKilledDialogById(card.dataset.personId, items);
      });
    });
  }

  eraPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedEra = pill.dataset.era;
      eraPills.forEach((p) =>
        p.setAttribute('aria-pressed', String(p.dataset.era === selectedEra))
      );
      renderGrid();
    });
  });

  searchInput?.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    renderGrid();
  });

  sortSelect?.addEventListener('change', (event) => {
    sortOrder = event.target.value;
    renderGrid();
  });

  renderGrid();

  if (initialSlug) {
    openKilledDialogById(initialSlug, getFilteredList());
  }
}

import { teachings } from '../data/teachings.js';
import { assetUrl, attachPortraitFallbacks, escapeHtml } from '../utils/html.js';

export function renderTeachingsView(container) {
  let allTranslated = false;

  const cardsHtml = teachings
    .map((item) => {
      const originalContent = item.originalImages
        ? `
          <img
            class="klingon-desktop"
            src="${assetUrl(item.originalImages.desktop)}"
            alt="${escapeHtml(item.originalImages.alt)}"
            loading="lazy"
          />
          <img
            class="klingon-mobile"
            src="${assetUrl(item.originalImages.mobile)}"
            alt="${escapeHtml(item.originalImages.alt)}"
            loading="lazy"
          />
        `
        : escapeHtml(item.originalText);

      return `
        <article class="teaching-card" id="teaching-${item.id}" data-teaching-id="${item.id}">
          <div class="teaching-medallion">
            <img
              src="${assetUrl(item.portrait)}"
              alt="${escapeHtml(item.portraitAlt)}"
              data-fallback-name="${escapeHtml(item.author)}"
              width="140"
              height="140"
              loading="lazy"
            />
          </div>

          <div class="teaching-toolbar">
            <span class="script-tag">${escapeHtml(item.scriptLabel)}</span>
            <button
              type="button"
              id="toggle-${item.id}"
              class="btn btn-ghost-dark js-toggle-translation"
              aria-pressed="false"
              aria-label="Toggle English translation for ${escapeHtml(item.author)}"
            >
              Translate
            </button>
          </div>

          <button
            type="button"
            class="quote-stage js-quote-stage"
            aria-label="Reveal English translation for ${escapeHtml(item.author)}"
            aria-pressed="false"
          >
            <p
              class="quote-layer quote-layer-original ${item.scriptClass}"
              dir="${item.dir}"
            >
              ${originalContent}
            </p>
            <p class="quote-layer quote-layer-english" lang="en">
              ${escapeHtml(item.englishText)}
            </p>
          </button>

          <footer class="teaching-footer">
            <div class="teaching-meta">
              <h3 class="teaching-author">${escapeHtml(item.author)}</h3>
              <p class="teaching-tradition">${escapeHtml(item.tradition)} &middot; ${escapeHtml(item.year)}</p>
            </div>
            <details class="teaching-details">
              <summary>Source &amp; historical context</summary>
              <div class="teaching-details-body">
                <p class="teaching-citation">${escapeHtml(item.citation)}</p>
                <p class="teaching-context">${escapeHtml(item.context)}</p>
                <a
                  class="teaching-source-link"
                  href="${escapeHtml(item.sourceUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read further reference &nearr;
                </a>
              </div>
            </details>
          </footer>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <section class="container view-section" aria-labelledby="teachings-heading">
      <div class="section-intro">
        <div class="section-intro-copy">
          <h2 id="teachings-heading" class="section-heading">The Teachings</h2>
          <p class="section-lead">
            Across centuries and traditions, institutional orthodoxy has often framed leaving the fold not as a private change of mind, but as treason or contagion. Hover over or click any plaque to translate the passage into English.
          </p>
        </div>
        <button
          type="button"
          id="toggle-all-translations"
          class="btn btn-primary"
          aria-pressed="false"
        >
          Translate All to English
        </button>
      </div>

      <div class="teachings-grid">
        ${cardsHtml}
      </div>
    </section>
  `;

  attachPortraitFallbacks(container);

  const cards = Array.from(container.querySelectorAll('.teaching-card'));
  const toggleAllBtn = container.querySelector('#toggle-all-translations');

  function setCardTranslated(card, translated) {
    card.classList.toggle('is-translated', translated);
    const btn = card.querySelector('.js-toggle-translation');
    const stage = card.querySelector('.js-quote-stage');
    if (btn) {
      btn.setAttribute('aria-pressed', String(translated));
      btn.textContent = translated ? 'Original' : 'Translate';
    }
    if (stage) {
      stage.setAttribute('aria-pressed', String(translated));
    }
  }

  function syncToggleAllButton() {
    allTranslated = cards.every((c) => c.classList.contains('is-translated'));
    toggleAllBtn.setAttribute('aria-pressed', String(allTranslated));
    toggleAllBtn.textContent = allTranslated
      ? 'Show Original Scripts'
      : 'Translate All to English';
  }

  cards.forEach((card) => {
    const toggle = () => {
      const next = !card.classList.contains('is-translated');
      setCardTranslated(card, next);
      syncToggleAllButton();
    };
    card.querySelector('.js-toggle-translation')?.addEventListener('click', toggle);
    card.querySelector('.js-quote-stage')?.addEventListener('click', toggle);
  });

  toggleAllBtn?.addEventListener('click', () => {
    const next = !allTranslated;
    cards.forEach((card) => setCardTranslated(card, next));
    syncToggleAllButton();
  });
}

import { definitions, dissenters } from '../data/dissenters.js';
import { assetUrl, attachPortraitFallbacks, escapeHtml } from '../utils/html.js';

function renderDefinitionsHtml() {
  return `
    <div class="definitions-stack" id="dissenters-overview">
      ${definitions
        .map(
          (def) => `
          <article class="definition-card">
            <figure class="definition-media">
              <img
                src="${assetUrl(def.image)}"
                alt="${escapeHtml(def.imageAlt)}"
                data-fallback-name="${escapeHtml(def.term)}"
                loading="lazy"
              />
            </figure>
            <div>
              <h3 class="definition-term">${escapeHtml(def.term)}</h3>
              <p class="definition-etymology">
                ${escapeHtml(def.partOfSpeech)} &middot; ${escapeHtml(def.etymology)}
              </p>
              <ol class="definition-senses">
                ${def.senses.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
              </ol>
            </div>
          </article>
        `
        )
        .join('')}
    </div>
  `;
}

function renderDissenterProfileHtml(person, index) {
  const prev = index > 0 ? dissenters[index - 1] : null;
  const next = index < dissenters.length - 1 ? dissenters[index + 1] : null;

  return `
    <article class="dissenter-article" id="profile-${person.id}">
      <header class="dissenter-header">
        <figure class="dissenter-portrait-wrap">
          <img
            src="${assetUrl(person.portrait)}"
            alt="Portrait of ${escapeHtml(person.name)}"
            data-fallback-name="${escapeHtml(person.name)}"
          />
        </figure>
        <div>
          <span class="dissenter-tradition-badge">${escapeHtml(person.tradition)}</span>
          <h3 class="dissenter-name">${escapeHtml(person.name)}</h3>
          <p class="dissenter-role">${escapeHtml(person.role)}</p>
          <p class="dissenter-years">${escapeHtml(person.years)}</p>
        </div>
      </header>

      <div class="dissenter-body">
        ${person.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>

      <blockquote class="dissenter-quote">
        <p>&ldquo;${escapeHtml(person.quote)}&rdquo;</p>
        <footer>&mdash; ${escapeHtml(person.quoteSource)}</footer>
      </blockquote>

      <div class="dissenter-actions">
        <a
          href="${escapeHtml(person.referenceUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read full historical profile &nearr;
        </a>
        <div class="dissenter-pager">
          ${
            prev
              ? `<a class="btn" href="#dissenters/${prev.id}">&larr; ${escapeHtml(prev.name)}</a>`
              : `<a class="btn" href="#dissenters">&larr; Definitions</a>`
          }
          ${
            next
              ? `<a class="btn" href="#dissenters/${next.id}">${escapeHtml(next.name)} &rarr;</a>`
              : ''
          }
        </div>
      </div>
    </article>
  `;
}

export function renderDissentersView(container, slug) {
  const activeIndex = slug ? dissenters.findIndex((d) => d.id === slug) : -1;
  const activePerson = activeIndex >= 0 ? dissenters[activeIndex] : null;

  const sidebarItems = dissenters
    .map(
      (person) => `
      <li>
        <a
          id="dissenter-link-${person.id}"
          class="dissenter-nav-btn"
          href="#dissenters/${person.id}"
          aria-current="${activePerson?.id === person.id ? 'true' : 'false'}"
        >
          <img
            class="dissenter-nav-avatar"
            src="${assetUrl(person.thumb)}"
            alt=""
            data-fallback-name="${escapeHtml(person.name)}"
            width="42"
            height="42"
            loading="lazy"
          />
          <span class="dissenter-nav-text">
            <span class="dissenter-nav-name">${escapeHtml(person.name)}</span>
            <span class="dissenter-nav-years">${escapeHtml(person.years)}</span>
          </span>
        </a>
      </li>
    `
    )
    .join('');

  container.innerHTML = `
    <section class="container view-section" aria-labelledby="dissenters-heading">
      <div class="section-intro">
        <div class="section-intro-copy">
          <h2 id="dissenters-heading" class="section-heading">The Dissenters</h2>
          <p class="section-lead">
            Definitions of religious dissent alongside profiles of ten figures—from antiquity to the modern era—who broke openly with the doctrines or institutions they once served.
          </p>
        </div>
      </div>

      <div class="dissenters-layout">
        <aside class="dissenters-sidebar" aria-label="Dissenters directory">
          <h3 class="sidebar-heading">Directory</h3>
          <ul class="dissenter-nav-list">
            <li>
              <a
                id="dissenter-link-overview"
                class="dissenter-nav-btn"
                href="#dissenters"
                aria-current="${!activePerson ? 'true' : 'false'}"
              >
                <span class="dissenter-nav-icon" aria-hidden="true">&sect;</span>
                <span class="dissenter-nav-text">
                  <span class="dissenter-nav-name">Definitions</span>
                  <span class="dissenter-nav-years">Dissent &middot; Apostasy &middot; Heresy</span>
                </span>
              </a>
            </li>
            ${sidebarItems}
          </ul>
        </aside>

        <div class="dissenters-detail">
          ${activePerson ? renderDissenterProfileHtml(activePerson, activeIndex) : renderDefinitionsHtml()}
        </div>
      </div>
    </section>
  `;

  attachPortraitFallbacks(container);
}

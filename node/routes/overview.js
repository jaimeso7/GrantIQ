import fs from 'node:fs';
import { esc } from '../ui/html.js';

// One public-safe tutorial supplies both application pages and the written guide.
const guide = JSON.parse(
  fs.readFileSync(new URL('../../config/workspace-guide.json', import.meta.url), 'utf8'),
);
export function registerOverviewRoutes(app, { send }) {
  app.get('/how-this-works', (req, res) =>
    send(
      req,
      res,
      guide.title,
      `<p class="lead">${esc(guide.intro)}</p>
    <nav class="panel" aria-label="Tutorial contents"><h2>Find your next step</h2><ol>${guide.sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title.replace(/^\d+\. /, ''))}</a></li>`).join('')}</ol></nav>
    ${guide.sections.map((s) => `<section class="panel" id="${esc(s.id)}"><h2>${esc(s.title)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${s.steps.length ? `<ol>${s.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}${s.link ? `<p><a class="button" href="${esc(s.link.href)}">${esc(s.link.label)}</a></p>` : ''}</section>`).join('')}
    <section class="panel" id="credits"><h2>Credits</h2><ul>${guide.credits.map((c) => `<li><strong>${esc(c.name)}</strong> — ${esc(c.role)}</li>`).join('')}</ul></section>`,
    ),
  );
  // Keep old bookmarks useful without retaining the old tab or meeting page.
  app.get('/sprint-review', (_req, res) => res.redirect(302, '/how-this-works'));
}

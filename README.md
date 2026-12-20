# Morphogenesis — Vini's Portfolio

The independent professional website of Vinicius Coelho, whose GitHub identity remains **Quiet-TheMarked**. The permanent brand is **Morphogenesis** in both languages. Portuguese uses the subtitle **Portfólio do Vini**.

- Website: https://quiet-themarked.github.io/
- Portuguese: https://quiet-themarked.github.io/pt-br/
- Repository: https://github.com/Quiet-TheMarked/quiet-themarked.github.io

## Local development

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Astro generates a static site in `dist/`. The GitHub Actions workflow builds reproducibly with `npm ci`, checks TypeScript, uploads the static artifact and deploys through the official GitHub Pages actions. Enable Pages with GitHub Actions as its source. Pushes to `main` deploy the release. No database, account system or external AI service is required.

## Identity and translations

`src/config.ts` holds the permanent brand, author and public links. `src/i18n.ts` holds typed English and Brazilian Portuguese interface dictionaries, localized subtitles and topic labels. `astro.config.mjs` defines the unchanged canonical deployment address and Astro locale routing. Both languages use the same components and styles.

English (`en-US`) has no URL prefix. Portuguese (`pt-BR`) uses `/pt-br/`, with the same section and content slugs. Each page has its own HTML language, title, description, canonical address and alternate-language links. Social preview PNGs in `public/` include the corresponding subtitle; regenerate both when changing identity. The sitemap, RSS feeds and JSON-LD reflect the localized brand.

The discreet EN / PT-BR selector links to corresponding content and stores `morphogenesis-language` in local storage. Returning to the root from outside the site honors a saved Portuguese preference. An explicit English root link uses `?lang=en-US`; direct English deep links remain English. Navigation always stays in the URL's language. Links work if JavaScript or storage is disabled; preference persistence requires available local storage. Search terms and filters survive a language switch. Sandbox input is intentionally neither persisted nor transferred between pages.

## Publication-safe content

`src/content/entries/<locale>/<key>.md` contains Markdown and validated frontmatter. Never add private drafts, confidential work or internal paths to this public repository. Publication flags do not protect files in a public repository.

Every entry requires `key`, `locale`, `section`, `slug`, `title`, `summary`, `topics`, `related`, `published`, `approved`, `date`, `author`, `attribution` and `sourceLocale`. The optional fields are `updated`, `translated`, `availability`, `links` and `instrument`. Both `published` and `approved` must be true for a route, search result, RSS item, sitemap entry or relationship to be emitted.

- Add a **System** with `section: systems`, actual capabilities, an honest availability statement and verified public links. Never publish its proprietary implementation here.
- Add an **Element** with `section: elements` and substantive reusable technical material, examples and limitations.
- Add a **Sandbox instrument** with `section: sandbox`, a shared accessible component, a typed `instrument` identifier in the schema, and the matching component condition in `Page.astro`. Explain what enters and leaves the instrument. The existing Text workbench processes input locally and makes no network requests.
- Publish approved **Research** with `section: research` only after explicit owner authorization. Include the question, methodology, evidence, findings, limitations, references and authorship in its body. Do not populate this section with generated findings.
- Publish an owner-authored **Note** with `section: notes` only when the owner supplies and authorizes the material. Preserve original authorship and add an attribution for a translation. The initial release contains no Notes or Research entries in either language. Their navigation appears only when an approved published entry is present.
- Add an **Initiative** with `section: initiatives`, a supported purpose, current status and related public systems. Do not invent traction or publicize a confidential project.

For a translation, reuse the stable `key` and section, set the target `locale`, preserve the source's meaning, set `sourceLocale` to the original locale and `translated: true`, and provide localized title, summary, availability, link labels and Markdown. Keep project names, technical identifiers, code and citations intact. The template labels translated entries and links to the original. A missing translation is shown as an identified original-language fallback; do not invent a target entry. Published originals must remain present for translated entries.

Connect entries through stable `related` keys; relationships are shown in both directions within the selected language. Use topic identifiers defined in the centralized topic dictionary. Dates and counts are formatted with `Intl` for the current locale. Search uses only the selected language's approved public content, including body text and localized topics, with accent-insensitive token matching and a content-type filter.

Add only publication-safe assets to `public/`; record third-party licenses and attribution if any. The scientific branch plate, section diagrams, procedural grain, favicon and social images are original site artwork. The featured image is an actual screenshot of the public LACUNA reader, captured for this release; it is a dated interface view, not a live status indicator. No private application screenshots are included.

## Disclosure boundary

The public site source is intentionally public. Project implementations and their histories remain separate. This website identity and internationalization addendum does not change any existing repository visibility, namespace or deployment integration. No private notebook, Research manuscript, CV, binary or unapproved Note is included.

The site uses system fonts, no analytics and no external client-side dependencies. Language preference is the only persistent storage used by this site. Hosting remains subject to GitHub's own operation.

## Document → Canvas (replaces the Relationship Graph Explorer)

The existing `/sandbox/relationship-graph/` and Portuguese route now host an automatic Markdown/HTML-to-`.canvas` converter. The retained slug preserves existing links; it no longer opens a website relationship graph. Paste text or select a local file, inspect the preview and download JSON Canvas 1.0. Markdown headings produce parent/child relationships; documents without headings produce sequential paragraph nodes. Fenced code and frontmatter text are preserved. HTML is parsed in an inert template and only textual structure is exported; scripts, CSS, embedded resources and executable links are excluded. No source resources are fetched.

`src/lib/document-canvas.ts` handles conversion. Limits: 500 KB source, 150 nodes, 150,000 text characters. Documents beyond those bounds are rejected rather than truncated. Output is a deterministic generated layout and does not claim inferred semantic relationships or owner-authored Canvas geometry. The downloaded file was structurally verified against JSON Canvas 1.0; automated browser verification does not establish manual acceptance inside every compatible application.

## Text conversions and encryption

The Text Workbench retains counts and deduplication and adds UTF-8 Base64, hexadecimal and URL encoding/decoding, SHA-256, and Web Crypto AES-256-GCM encryption/decryption. Encoding is not encryption; a digest is one-way. The version-1 encrypted JSON envelope includes its algorithm/KDF identifiers, fixed PBKDF2-SHA-256 iteration count (600,000), a fresh 16-byte salt, a fresh 12-byte IV and ciphertext with a 128-bit authentication tag. The passphrase is not exported. Decryption accepts only this explicit envelope format. Limits are 500 KB input and 200 KB encryption plaintext. Use a passphrase of at least 12 characters, and retain it separately from the envelope.

All operations run in memory. Clear removes both editors and the passphrase and prevents a pending result from repopulating them. Inputs, passphrases and imported documents are not uploaded, logged or persisted by the site. Encryption uses HTTPS/localhost Web Crypto support. Implementations live in `src/lib/text-conversions.ts` and `src/scripts/workbench.ts`; interface strings are centralized in `src/tool-i18n.ts`.

## Elements and project media

Elements now uses a searchable/filterable library with topic buttons, project-source filtering, expandable previews and substantive detail pages; it no longer embeds the low-utility relationship graph. Seven new technical references were grounded in the public READMEs of LACUNA, Vitrine Digital, RoleProwl and Bract Ledger, plus this site's implemented converter, and are attributed as AI-assisted references rather than owner Notes or original Research. Keep provenance and distinguish a documented design from an implemented capability.

`src/project-media.ts` explicitly assigns each approved image to a project. pdf2video uses the real Pale interface; Bract Ledger uses the owner-supplied design review board, labeled as design studies. Neither is assigned to RoleProwl. RoleProwl remains a separate text presentation reflecting the public foundation README. Repeated procedural branch graphics are no longer rendered. No private repository was accessed for this update.

## QTM-WEB-003 layouts and simulation

`Page.astro` now dispatches routes into purpose-built Home, Directory, Detail, Profile and Search compositions. `SiteShell.astro` owns shared identity, full/compact mastheads, metadata, navigation, language links and footer. Interior pages do not inherit the homepage discovery columns. Directory and detail layouts differentiate Systems, Elements and Sandbox; Research, Notes and Initiatives have reserved layout variants behind the unchanged publication filters.

The shared Gray–Scott engine in `src/scripts/simulation.ts` powers Index, the Sandbox preview and `/sandbox/morphogenesis/` (plus Portuguese equivalents). It uses a deterministic irregular seed, a CPU warm-start, WebGL2 floating-point ping-pong textures when supported, and a lower-resolution Canvas fallback. Concentrations are clamped to [0,1]; the five-point diffusion update uses bounded coefficients. Desktop uses a 224×168 grid; narrow displays use 144×108. Rendering resolution is independent from CSS size. Adaptive work reduction lowers steps per frame if an update exceeds its time budget. This is an artistic numerical demonstration, not a biological measurement.

Animation uses requestAnimationFrame, caps frame frequency and skips numerical updates while hidden or outside the viewport. Reduced-motion visitors receive a developed paused state until they press Resume. Pointer/touch input introduces V into the actual concentration field. Index has pause/reset/regenerate and a link to the full instrument; Sandbox additionally exposes F, k, Du, Dv, steps per frame and three presets. New controls use centralized `simulation-i18n.ts` strings. Canvas fallback shares the same equations. Fine seeded SVG filaments are separate decorative artwork, not equation output.

The owner-supplied portrait is published unaltered at `public/images/vinicius-coelho.jpg` for Profile. Its source had no EXIF fields. No generated portrait, private implementation, unapproved Note or Research manuscript was added.

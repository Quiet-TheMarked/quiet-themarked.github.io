# QTM-WEB-001 — Morphogenesis identity and bilingual release

Updated: 2026-12-15 (America/Sao_Paulo).

## Authority and actual starting state

The owner's Website Identity and Internationalization addendum replaces the provisional website identity with Morphogenesis, adds en-US / pt-BR and integrates this into the parent GitHub Pages release. Quiet-TheMarked remains the GitHub identity; Vinicius Coelho remains the professional author name. Existing repository privacy must remain unchanged under this addendum.

Initial live inspection: authenticated GitHub account Quiet-TheMarked; the target Pages repository and local Astro implementation did not exist. The addendum is therefore integrated into a new static release using the parent composition, rather than applied to a pre-existing site. The available composition reference was `Quiet Technical Index Hub.png`; the implementation uses components and original diagrams, not the reference as a background.

## Implemented

- Shared Astro / TypeScript implementation, permanent identity configuration and centralized typed locale dictionaries.
- Independent English and Portuguese routes, shared templates, discreet language links and local preference persistence.
- Three Systems (pdf2video, RoleProwl, LACUNA), three substantive Elements and a local Text workbench in both languages.
- Localized public profile, search, error page, availability descriptions, accessibility labels, social images, canonical / alternate metadata, JSON-LD, RSS and sitemap.
- Structured Markdown collections with explicit publication approval, source locale, translation attribution and stable relationships.
- Notes, Research and Initiatives contain no entries. Empty sections are excluded from navigation, routes, feeds and search. No owner-authored publication was generated.
- Official GitHub Pages workflow. Existing repositories, visibility and implementation remotes are unchanged.

## Verification and deployment

- `npm run check`: zero errors, warnings or hints; `npm run build`: 30 static HTML pages plus bilingual RSS and sitemap.
- Chromium verification passed eight groups covering identity/SEO, page-preserving switching, preference, English deep links, localized search/filtering, instrument behavior, all public internal links, and no-JavaScript navigation.
- Layout checks at 320, 390, 768, 1024 and 1536 pixels found no horizontal overflow. English and Portuguese desktop/mobile screenshots were captured outside the public source tree.
- Negative publication checks confirmed that either approval flag being false excludes entries from routes, search, feeds, sitemap and emitted scripts in both languages. A temporarily absent Portuguese translation produced an identified English fallback and no fabricated Portuguese page. Temporary fixtures were removed and the final site rebuilt.
- New source and generated artifact disclosure scan: no matched credentials, environment files, workstation paths or provisional site identity. Dependency audit: zero vulnerabilities after pinning the patched transitive css-what parser.
- Live: https://quiet-themarked.github.io/ and https://quiet-themarked.github.io/pt-br/ . GitHub Pages reports `built`, workflow source and enforced HTTPS.
- Official build and deployment succeeded: https://github.com/Quiet-TheMarked/quiet-themarked.github.io/actions/runs/49690049576 . GitHub initially enabled a legacy branch build automatically; its failing job was superseded by switching the Pages source to the verified Actions workflow.
- Repeated all eight browser verification groups on the actual public site. Additional hosted checks passed for clipboard output in both locales, no Sandbox input transmission or storage, both social PNGs, localized error handling and HTTP 404 for unpublished Notes / Research paths.
- Compared all 11 pre-existing repositories before and after: no visibility changes. The new public website repository is the only addition.
- Added one website link within the existing GitHub profile README Links section, preserving its layout and other contents. Verified profile README commit: 44a26274fa6cce9199ea0a862a847374f4440a57.

## Remaining work

No remaining website identity or internationalization blocker was observed. Existing repository privacy, implementation histories and remotes remain unchanged. Empty Notes and Research await separately authorized owner material; no placeholder entries are published.

The separate GitHub profile Website field remains blank: the authenticated CLI token lacks the required `user` scope, and browser access is unavailable. The owner can set Website to `https://quiet-themarked.github.io/` at https://github.com/settings/profile . The profile README already contains the working website link. No credentials or broader account permissions were requested.

## QTM-WEB-002 — Visual refinement and Relationship Graph Explorer

- Revised the existing shared styles and components; retained bilingual routing, content collections, privacy gates and the Pages workflow. No dependencies added.
- Added procedural SVG grain, subtle scanlines, localized green illumination, layered fine panel borders, stronger directory/navigation typography and denser desktop spacing.
- Replaced the initial botanical wireframe with an original scientific SVG plate: filled leaf silhouettes, curved veins, stippling, an enlarged detail and navigable annotations. Section tiles now have original systems/components/relationships diagrams.
- Featured LACUNA with a genuine screenshot captured from its public reader. Private application screenshots containing local paths were excluded. The image is a dated interface view, not a live status claim.
- Added the Relationship Graph Explorer in both languages. It derives published relationships, supports keyboard/node/neighbor selection, accepts JSON or CSV from a local file or pasted text, validates IDs and references, and limits input to 100 KB / 200 nodes / 500 edges. Imported URLs are discarded; labels use text nodes. Processing remains in browser memory with no upload or persistence. Circular edges are displayed without directional arrows; a full-label selector supports dense graphs.
- Preserved the Text Workbench. Type check and static build pass. Local browser verification covers bilingual graph navigation, JSON/CSV and file imports, malformed references, keyboard interaction, no input transmission, Text Workbench regression and layouts at 320/390/768/1024/1536 pixels.
- Directly compared desktop screenshots with the supplied reference; corrected protruding leaf veins, reduced desktop plate height and masthead spacing, and moved import controls below the graph into a disclosure. Desktop and mobile screenshots retained outside the public source tree.
- Revision 1565869 deployed successfully through the unchanged Pages workflow: https://github.com/Quiet-TheMarked/quiet-themarked.github.io/actions/runs/49696246635 . Repeated the bilingual graph/import/keyboard/privacy/responsive/Text Workbench checks on the public website; all passed. Deployed graph pages, scientific SVG, grain SVG and LACUNA screenshot match the local production artifact. Notes and Research routes return 404 in both languages. No QTM-WEB-002 blocker remains.

## QTM-WEB-003 — Interface and computational redesign

Updated: 2026-12-16 (America/Sao_Paulo).

- Used the newer Morphogenesis concept as principal reference; the extra botanical/vascular image informed linework only. Owner supplied the actual portrait specifically for Profile; published it unaltered, with no EXIF fields in the source.
- Split shared SiteShell from Home, Directory, Detail, Profile and Search compositions. Compact interior mastheads replace repeated homepage sidebars. Near-black, neutral reading typography, saturated red, seeded fine filaments and restrained environmental texture replace the uniform green treatment.
- Index now contains a real warm-started Gray–Scott simulation, pointer/touch concentration changes, accessible pause/reset/regenerate and an instrument link. WebGL2 floating-point ping-pong updates are preferred, with a shared-equation Canvas fallback. Resolution and workload are bounded; hidden/offscreen numerical updates stop, and reduced-motion starts paused.
- Added bilingual `/sandbox/morphogenesis/` with feed, kill, diffusion, speed and preset controls. Text Workbench has a broad two-editor workspace. Graph retains local imports and gains zoom, pan, view reset and node filtering.
- Systems uses an exhibition with a genuine LACUNA image, accurately identified conceptual alternatives and topic/availability filters. Elements combines a navigable published graph with a searchable conventional list. Sandbox has three distinct previews and launch controls. Profile uses the supplied portrait, established positioning and project-linked capabilities. Search has its own layout, type/topic filters and result classifications.
- Existing content bodies, attribution, language routing, publication gates, repository privacy and deployment workflow are retained. Notes/Research/Initiatives remain empty and hidden; their layout variants are prepared without fabricating entries. No dependencies added.
- Local type check: zero errors/warnings/hints. Build: 34 static HTML pages. Chromium checks pass for all requested route types in both locales, desktop 1440/1920 and mobile 390, actual pointer state changes, pause/reset/presets/parameters, reduced-motion startup, Canvas fallback, JSON graph import/zoom, Text Workbench deduplication and Portuguese search. A focused final check verified independent display-resolution rendering and stable topic filters across locale switches. Source/static disclosure scan has no matches; owner portrait has no EXIF fields. Production release f1c00f6 is live; the existing Pages workflow succeeded: https://github.com/Quiet-TheMarked/quiet-themarked.github.io/actions/runs/49838785923 . Repeated the route/instrument checks on the actual public site, then separately verified the featured selector correction. English/Portuguese home and profile pages, the simulation page and portrait match local build hashes. Notes and Research return 404 in both languages. No QTM-WEB-003 blocker remains.

## Owner corrections — useful Elements and local converters

Updated: 2026-12-20 (America/Sao_Paulo). The interrupted prior turn made no changes; this execution resumed from a clean tree and the deployed QTM-WEB-003 source.

- Removed the repeated branch/filament artwork from all rendered pages, including mastheads, product placeholders, Profile and simulation framing. Preserved the live simulation itself.
- Added explicit project-media mapping. pdf2video uses its real Pale-interface image. The supplied Bract Ledger board is assigned to a distinct Bract Ledger entry and labeled design studies, never RoleProwl. RoleProwl remains a separate text presentation; its public README describes a foundation snapshot, so the presentation now reflects that scope instead of implying implemented workflows.
- Inspected current public repository metadata and READMEs for LACUNA, Vitrine Digital, RoleProwl and Bract Ledger. No private repositories were opened or changed. Replaced the Elements graph with a 10-entry technical library: topic/source/text filters, live result counts, expandable previews, links to actual projects and source documents. Seven additions are attributed AI-assisted references, not owner-authored Notes or original findings.
- Replaced the former Graph Explorer UI with automatic Markdown/HTML → JSON Canvas conversion at its existing bilingual routes. Local file/paste input, heading hierarchy, paragraph fallback, fenced-code/frontmatter retention, inert HTML parsing, live preview, JSON output and .canvas download. Bounded input; failures clear stale output. No inferred research claims or content additions during conversion.
- Extended Text Workbench with Unicode Base64/hex/URL round trips, SHA-256 and Web Crypto AES-256-GCM with PBKDF2-SHA-256, fresh salts/IVs and an explicit versioned envelope. Input/password state is memory-only, Clear removes both and invalidates pending results. Existing text operations retained.
- Local build: 50 HTML pages. Type check: zero errors/warnings/hints. Bilingual Chromium checks pass for image mapping, all 10 Elements and filters, automatic conversion/export structure, file loading, size/node limits, fenced code, inert HTML/no input network requests, known SHA-256 vector, encoding/encryption round trips, wrong-passphrase rejection, password clearing, no input persistence and 390/768/1440-pixel layouts. A CSS inheritance collision in the retired graph layout was corrected after visual inspection.
- Release 6a1eef6 is live: https://github.com/Quiet-TheMarked/quiet-themarked.github.io/actions/runs/50654830377 . Repeated the complete browser checks on the public website; both locales pass. Main/new pages and corrected image assets match local production hashes. Notes and Research return HTTP 404 in both locales. Publication gates, EN/PT-BR identity and routes, portrait, simulation and existing repository privacy are preserved. No unresolved blocker was observed for this correction request.

## Desktop homepage spacing touch-up — 2026-12-20

- CSS-only homepage adjustment above 700px: center column uses a flex layout, with the existing simulation field absorbing the row's available height. Section-navigation tiles remain at the bottom with normal 20px padding; no content added. Mobile rules remain unchanged.
- Production build passes. Chromium verified English and Portuguese with all directory groups collapsed, expanded, then collapsed again: no overflow, 20px trailing padding, and the field grows/shrinks with the sidebars. At 390px the main remains block layout and the simulation retains its 310px height. Desktop/mobile screenshots retained outside the repository. Release 0a1eacc deployed successfully via https://github.com/Quiet-TheMarked/quiet-themarked.github.io/actions/runs/50657470524 . Repeated the same checks on the live site; both locales passed and mobile sizing is unchanged.

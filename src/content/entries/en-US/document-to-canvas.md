---
{
  "key": "document-to-canvas",
  "locale": "en-US",
  "section": "elements",
  "slug": "document-to-canvas",
  "title": "Document hierarchy → spatial canvas",
  "summary": "Map headings and sections to editable spatial nodes.",
  "topics": [
    "text",
    "automation"
  ],
  "related": [
    "relationship-graph",
    "text-normalization"
  ],
  "published": true,
  "approved": true,
  "date": "2026-12-20",
  "author": "Morphogenesis editorial assistance",
  "attribution": "Technical description prepared with AI assistance; not an owner-authored publication.",
  "sourceLocale": "en-US",
  "translated": false,
  "links": [
    {
      "label": "GitHub · quiet-themarked.github.io",
      "url": "https://github.com/Quiet-TheMarked/quiet-themarked.github.io#readme"
    }
  ]
}
---
## Application

A document already contains a useful structure: headings, section bodies and order. A local converter can preserve that structure without inferring new arguments or inventing relationships.

The Morphogenesis converter creates text nodes and parent/child edges from heading levels, or sequential paragraph nodes when headings are absent. Layout is a generated reading aid; it is not an author-supplied map. HTML presentation and executable content are deliberately excluded. Export follows JSON Canvas 1.0 and remains editable in a compatible application.

## Public source

[GitHub · quiet-themarked.github.io](https://github.com/Quiet-TheMarked/quiet-themarked.github.io#readme). Inspected December 20, 2026. AI-assisted technical reference, not original research.

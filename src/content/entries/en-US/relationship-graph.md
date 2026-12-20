---
{
  "key": "relationship-graph",
  "locale": "en-US",
  "section": "sandbox",
  "slug": "relationship-graph",
  "title": "Document → Canvas",
  "summary": "Convert Markdown or HTML into a .canvas file with sections, hierarchy and an Obsidian-ready preview.",
  "topics": [
    "text",
    "automation"
  ],
  "related": [
    "document-to-canvas",
    "text-normalization"
  ],
  "published": true,
  "approved": true,
  "date": "2026-12-15",
  "author": "Morphogenesis editorial assistance",
  "attribution": "Technical description prepared with AI assistance; not an owner-authored publication.",
  "sourceLocale": "en-US",
  "translated": false,
  "links": [],
  "instrument": "relationship-graph",
  "updated": "2026-12-20"
}
---
## From document to visual space

Paste a document or open a .md, .markdown, .html or .htm file. Conversion is automatic: headings become nodes, text stays with its section and hierarchy generates connections. Without headings, paragraphs become sequential nodes. Download the .canvas result and open it in Obsidian or another JSON Canvas-compatible application.

HTML is read in an inert template: scripts, styles and embedded resources are not executed or loaded. Structure and text are preserved; CSS, images, layouts and attachments are not copied. Links remain Markdown text without fetching their destinations. Limits: 500 KB, 150 nodes and 150,000 text characters. Larger documents are rejected rather than silently truncated. All processing is local.

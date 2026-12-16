---
{
  "key": "text-normalization",
  "locale": "en-US",
  "section": "elements",
  "slug": "text-normalization",
  "title": "Text normalization",
  "summary": "Make comparison rules explicit before deduplicating or counting text.",
  "topics": [
    "text",
    "automation"
  ],
  "related": [
    "text-workbench",
    "pdf2video",
    "roleprowl"
  ],
  "published": true,
  "approved": true,
  "date": "2026-12-15",
  "author": "Morphogenesis editorial assistance",
  "attribution": "Technical description prepared with AI assistance; not an owner-authored publication.",
  "sourceLocale": "en-US",
  "translated": false,
  "links": []
}
---
## Compare deliberately

Two lines can look similar while containing different characters. Leading spaces, line endings, Unicode composition and letter case can all affect equality.

A useful minimal pipeline is to split on line endings, trim outer whitespace and discard empty lines. Keep the first occurrence of each remaining line. Preserve case unless the task explicitly calls for case-insensitive matching.

```js
const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
const unique = [...new Set(lines)];
```

## A limit worth preserving

Normalization changes data. Lowercasing identifiers or removing punctuation can merge distinct records. Retain the original when traceability matters. The Text workbench uses outer-whitespace trimming for line deduplication; it does not claim semantic equivalence.

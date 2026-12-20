---
{
  "key": "adapter-boundaries",
  "locale": "en-US",
  "section": "elements",
  "slug": "adapter-boundaries",
  "title": "Boundaries and external adapters",
  "summary": "Keep domain rules separate from provider-specific code.",
  "topics": [
    "automation",
    "information"
  ],
  "related": [
    "roleprowl"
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
      "label": "GitHub · roleprowl",
      "url": "https://github.com/Quiet-TheMarked/roleprowl#readme"
    }
  ]
}
---
## Application

RoleProwl’s public foundation documents a dependency direction from routes/UI to use cases and domain, with integrations implementing core contracts. The README explicitly leaves product workflows for later work.

This separation lets a feature express what it needs without importing a provider’s transport details into every screen. Configuration should be read when its integration is needed, not during unrelated page rendering. The public architecture is a design direction, not evidence that all adapters or workflows are implemented.

## Public source

[GitHub · roleprowl](https://github.com/Quiet-TheMarked/roleprowl#readme). Inspected December 20, 2026. AI-assisted technical reference, not original research.

---
{
  "key": "relationship-graph",
  "locale": "en-US",
  "section": "sandbox",
  "slug": "relationship-graph",
  "title": "Relationship Graph Explorer",
  "summary": "Explore published relationships or import JSON and CSV graphs, entirely in your browser.",
  "topics": [
    "text",
    "automation"
  ],
  "related": [
    "provenance",
    "retrieval"
  ],
  "published": true,
  "approved": true,
  "date": "2026-12-15",
  "author": "Morphogenesis editorial assistance",
  "attribution": "Technical description prepared with AI assistance; not an owner-authored publication.",
  "sourceLocale": "en-US",
  "translated": false,
  "links": [],
  "instrument": "relationship-graph"
}
---
Explore relationships between published site entries. Select a node to highlight its neighbors and open related content. You can also paste or open your own data. Nothing is transmitted or stored.

JSON: `{"nodes":[{"id":"a","label":"A"},{"id":"b","label":"B"}],"edges":[{"source":"a","target":"b"}]}`. CSV: header `source,target`, with optional `sourceLabel,targetLabel`. Quoted fields, commas and line breaks are supported. Limits: 200 nodes, 500 edges and 100 KB. The circular layout represents connections, not semantic distance.

Connections are displayed without directional arrows. For dense graphs, use the node selector to find full labels.

---
{
  "key": "relationship-graph",
  "locale": "pt-BR",
  "section": "sandbox",
  "slug": "relationship-graph",
  "title": "Explorador de relações",
  "summary": "Explore relações publicadas ou importe grafos JSON e CSV, apenas no navegador.",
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
  "attribution": "Descrição técnica preparada com auxílio de IA; não é uma publicação de autoria do proprietário.",
  "sourceLocale": "en-US",
  "translated": true,
  "links": [],
  "instrument": "relationship-graph"
}
---
Explore as relações entre entradas publicadas do site. Selecione um nó para destacar seus vizinhos e abrir o conteúdo relacionado. Você também pode colar ou abrir dados próprios. Nenhum dado é enviado ou armazenado.

JSON: `{"nodes":[{"id":"a","label":"A"},{"id":"b","label":"B"}],"edges":[{"source":"a","target":"b"}]}`. CSV: cabeçalho `source,target`, com rótulos opcionais `sourceLabel,targetLabel`. Campos entre aspas, vírgulas e quebras de linha são aceitos. Limites: 200 nós, 500 arestas e 100 KB. A disposição circular mostra conexões, não distância semântica.

As conexões são exibidas sem setas de direção. Em grafos densos, use a lista de nós para selecionar rótulos completos.

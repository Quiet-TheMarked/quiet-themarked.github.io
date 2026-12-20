---
{
  "key": "relationship-graph",
  "locale": "pt-BR",
  "section": "sandbox",
  "slug": "relationship-graph",
  "title": "Documento → Canvas",
  "summary": "Converta Markdown ou HTML em um arquivo .canvas com seções, hierarquia e prévia editável no Obsidian.",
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
  "attribution": "Descrição técnica preparada com auxílio de IA; não é uma publicação de autoria do proprietário.",
  "sourceLocale": "en-US",
  "translated": true,
  "links": [],
  "instrument": "relationship-graph",
  "updated": "2026-12-20"
}
---
## De documento a espaço visual

Cole um documento ou abra um arquivo .md, .markdown, .html ou .htm. A conversão é automática: títulos viram nós, o texto permanece associado à seção e a hierarquia gera conexões. Sem títulos, parágrafos viram nós em sequência. Baixe o resultado como .canvas e abra-o no Obsidian ou em outro aplicativo compatível com JSON Canvas.

HTML é lido em um template inerte: scripts, estilos e recursos incorporados não são executados ou carregados. A estrutura e o texto são preservados; CSS, imagens, layouts e anexos não são copiados. Links permanecem como texto Markdown, sem acesso às páginas de destino. Limites: 500 KB, 150 nós e 150.000 caracteres de texto. Documentos maiores são recusados em vez de truncados silenciosamente. Todo o processamento é local.

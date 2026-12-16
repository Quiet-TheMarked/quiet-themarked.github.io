---
{
  "key": "text-normalization",
  "locale": "pt-BR",
  "section": "elements",
  "slug": "text-normalization",
  "title": "Normalização de texto",
  "summary": "Defina regras explícitas de comparação antes de remover duplicatas ou contar texto.",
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
  "attribution": "Descrição técnica preparada com auxílio de IA; não é uma publicação de autoria do proprietário.",
  "sourceLocale": "en-US",
  "translated": true,
  "links": []
}
---
## Compare de forma deliberada

Duas linhas podem parecer semelhantes e ainda conter caracteres diferentes. Espaços iniciais, finais de linha, composição Unicode e diferenças entre maiúsculas e minúsculas podem afetar a igualdade.

Um fluxo mínimo útil consiste em separar as linhas, remover espaços nas extremidades e descartar linhas vazias. Preserve a primeira ocorrência de cada linha restante. Mantenha a distinção entre maiúsculas e minúsculas, a menos que a tarefa peça explicitamente o contrário.

```js
const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
const unique = [...new Set(lines)];
```

## Um limite que deve ser preservado

A normalização altera os dados. Converter identificadores para minúsculas ou remover pontuação pode unir registros distintos. Preserve o original quando a rastreabilidade for importante. A Bancada de texto remove espaços nas extremidades ao eliminar linhas duplicadas; ela não afirma equivalência semântica.

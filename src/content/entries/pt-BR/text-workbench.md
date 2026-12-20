---
{
  "key": "text-workbench",
  "locale": "pt-BR",
  "section": "sandbox",
  "slug": "text-workbench",
  "title": "Bancada de texto",
  "summary": "Contagem, remoção de duplicatas, codificações, SHA-256 e criptografia AES-GCM local.",
  "topics": [
    "text",
    "automation"
  ],
  "related": [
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
  "instrument": "text-workbench",
  "updated": "2026-12-20"
}
---
## Examine um bloco de texto

Use o editor de entrada acima para contar caracteres, palavras e linhas não vazias. Remova linhas duplicadas para obter uma lista ordenada com cada linha, sem espaços nas extremidades, uma única vez. Copie o resultado quando estiver pronto.

Caracteres são contados como pontos de código Unicode. As palavras seguem as regras de segmentação do idioma selecionado. A comparação de duplicatas diferencia maiúsculas de minúsculas. As contagens são descritivas e não constituem uma análise linguística.

## Conversões e criptografia

Converta texto UTF-8 para Base64, hexadecimal ou codificação URL e de volta. Calcule SHA-256 ou criptografe/descriptografe texto usando AES-256-GCM do Web Crypto. O envelope JSON contém versão, parâmetros, salt, IV e texto cifrado; preserve-o inteiro. A frase secreta não é incluída. Codificação não é criptografia, e um resumo SHA-256 não pode ser convertido de volta ao texto.

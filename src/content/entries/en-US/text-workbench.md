---
{
  "key": "text-workbench",
  "locale": "en-US",
  "section": "sandbox",
  "slug": "text-workbench",
  "title": "Text workbench",
  "summary": "Counts, deduplication, encodings, SHA-256 and local AES-GCM encryption.",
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
  "attribution": "Technical description prepared with AI assistance; not an owner-authored publication.",
  "sourceLocale": "en-US",
  "translated": false,
  "links": [],
  "instrument": "text-workbench",
  "updated": "2026-12-20"
}
---
## Inspect a block of text

Use the input editor above to count its characters, words and non-empty lines. Remove duplicate lines to produce an ordered list containing each trimmed line once. Copy the result when you are ready.

Characters are counted as Unicode code points. Words use the selected language’s segmentation rules. Duplicate comparison is case-sensitive. Counts are descriptive and are not a linguistic analysis.

## Conversions and encryption

Convert UTF-8 text to and from Base64, hexadecimal or URL encoding. Calculate SHA-256 or encrypt/decrypt text using Web Crypto AES-256-GCM. The JSON envelope contains its version, parameters, salt, IV and ciphertext; preserve it in full. The passphrase is not included. Encoding is not encryption, and a SHA-256 digest cannot be converted back to text.

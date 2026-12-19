// Serializes data for <script type="application/json"> and ld+json blocks.
// Escaping "<" keeps a "</script>" sequence inside any value from closing the block.
export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

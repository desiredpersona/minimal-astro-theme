// First paragraph of a markdown body as plain text, for link previews.
export function excerpt(body, maxLength = 160) {
  const paragraph = body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find(
      (block) =>
        block &&
        !block.startsWith('#') &&
        !block.startsWith('```') &&
        !block.startsWith('![') &&
        !block.startsWith('|')
    );

  if (!paragraph) return '';

  const text = paragraph
    // Drop images and footnote markers like [^1]
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[\^[^\]]+\]/g, '')
    // Keep only the words of links: [text](url) and [text][ref]
    .replace(/\[([^\]]+)\](?:\([^)]*\)|\[[^\]]*\])/g, '$1')
    // Drop formatting marks. Underscores go only at the edges of words, so
    // _italic_ loses them but snake_case keeps its own.
    .replace(/[*`~>]/g, '')
    .replace(/\b_+|_+\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;

  // Cut at the last whole word, then drop any trailing punctuation
  return text
    .slice(0, maxLength - 1)
    .replace(/\s+\S*$/, '')
    .replace(/[,;:.]$/, '') + '…';
}

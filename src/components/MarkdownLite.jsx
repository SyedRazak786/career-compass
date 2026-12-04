/**
 * Tiny safe markdown renderer for chat messages.
 * Supports **bold**, `code`, bullet lists, numbered lists, paragraphs.
 * Escapes everything else — never uses dangerouslySetInnerHTML.
 */

function renderInline(text, keyPrefix) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;
  let i = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={`${keyPrefix}-b${i}`} className="font-semibold">{token.slice(2, -2)}</strong>);
    } else {
      parts.push(<code key={`${keyPrefix}-c${i}`} className="rounded bg-slate-100 px-1 py-0.5 text-[0.85em] dark:bg-slate-800">{token.slice(1, -1)}</code>);
    }
    lastIndex = match.index + token.length;
    i += 1;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export default function MarkdownLite({ text }) {
  const lines = String(text || '').split('\n');
  const blocks = [];
  let listBuffer = null; // { type: 'ul'|'ol', items: [] }
  let paraBuffer = [];

  function flushPara() {
    if (paraBuffer.length) {
      const content = paraBuffer.join(' ');
      blocks.push(<p key={`p-${blocks.length}`}>{renderInline(content, `p-${blocks.length}`)}</p>);
      paraBuffer = [];
    }
  }

  function flushList() {
    if (listBuffer) {
      const items = listBuffer.items.map((item, idx) => <li key={idx}>{renderInline(item, `l-${blocks.length}-${idx}`)}</li>);
      blocks.push(
        listBuffer.type === 'ol' ? (
          <ol key={`l-${blocks.length}`} className="list-decimal space-y-1 pl-5">{items}</ol>
        ) : (
          <ul key={`l-${blocks.length}`} className="list-disc space-y-1 pl-5">{items}</ul>
        )
      );
      listBuffer = null;
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (trimmed === '') {
      flushPara();
      flushList();
      continue;
    }

    const bulletMatch = trimmed.match(/^[-•*]\s+(.*)$/);
    const numberedMatch = trimmed.match(/^\d+[.)]\s+(.*)$/);

    if (bulletMatch) {
      flushPara();
      if (!listBuffer || listBuffer.type !== 'ul') {
        flushList();
        listBuffer = { type: 'ul', items: [] };
      }
      listBuffer.items.push(bulletMatch[1]);
    } else if (numberedMatch) {
      flushPara();
      if (!listBuffer || listBuffer.type !== 'ol') {
        flushList();
        listBuffer = { type: 'ol', items: [] };
      }
      listBuffer.items.push(numberedMatch[1]);
    } else {
      flushList();
      paraBuffer.push(trimmed);
    }
  }
  flushPara();
  flushList();

  return <div className="space-y-2 text-sm leading-relaxed [&_p]:m-0">{blocks}</div>;
}

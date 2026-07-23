import type { M3uEntry } from '@/types/m3u';

const ATTR_RE = /(\w[\w-]*)="([^"]*)"/g;

function parseAttrs(line: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  let match: RegExpExecArray | null;
  ATTR_RE.lastIndex = 0;
  while ((match = ATTR_RE.exec(line))) {
    attrs[match[1]] = match[2];
  }
  return attrs;
}

/** Parses raw M3U/M3U8 playlist text into a flat list of channel entries. */
export function parseM3u(raw: string): M3uEntry[] {
  const lines = raw.split(/\r?\n/);
  const entries: M3uEntry[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.startsWith('#EXTINF:')) continue;

    const attrs = parseAttrs(line);
    // The display name is the text after the last comma following the closing
    // quote of the final attribute — a plain indexOf(',') breaks when an
    // attribute value (e.g. http-user-agent) itself contains a comma.
    const lastQuoteIndex = line.lastIndexOf('"');
    const commaIndex = line.indexOf(',', lastQuoteIndex);
    const name = commaIndex >= 0 ? line.slice(commaIndex + 1).trim() : '';

    let url = '';
    for (let j = i + 1; j < lines.length; j++) {
      const next = lines[j].trim();
      if (!next || next.startsWith('#')) continue;
      url = next;
      i = j;
      break;
    }

    if (!name || !url) continue;

    entries.push({
      tvgId: attrs['tvg-id'],
      tvgName: attrs['tvg-name'],
      tvgLogo: attrs['tvg-logo'],
      groupTitle: attrs['group-title'],
      name,
      url,
    });
  }

  return entries;
}

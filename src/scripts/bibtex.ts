import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import '@citation-js/plugin-bibtex';
import { Cite } from '@citation-js/core';

type BibEntry = {
  'citation-key': string;
  type: string;
  title: string;
  author?: { given?: string; family?: string }[];
  issued?: { 'date-parts'?: number[][] };
  'container-title'?: string;
  URL?: string;
  abstract?: string;
  note?: string;
};

export function sanitizeTitle(title: string): string {
  return (title ?? '')
    .replace(/\\emph\{/g, '')
    .replace(/<\/?i>/g, '')
    .replace(/[{}]/g, '');
}

export function getSelectedPublications(keys?: string[]) {
  if (!keys?.length) return [];

  const selectedKeys = new Set(keys);
  const bibContent = readFileSync(join(process.cwd(), 'src/data/publications.bib'), 'utf-8');
  const entries = new Cite(bibContent).data as BibEntry[];

  return entries
    .filter((entry) => selectedKeys.has(entry['citation-key']))
    .map((entry) => ({
      id: entry['citation-key'],
      type: entry.type,
      title: entry.title,
      authors: (entry.author ?? [])
        .map(({ given, family }) => [given, family].filter(Boolean).join(' '))
        .join(', '),
      year: entry.issued?.['date-parts']?.[0]?.[0] ?? 0,
      venue: entry['container-title'] ?? '',
      url: entry.URL ?? '',
      abstract: entry.abstract ?? '',
      note: entry.note ?? '',
    }))
    .sort((a, b) => b.year - a.year);
}

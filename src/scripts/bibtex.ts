import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import '@citation-js/plugin-bibtex';
import { Cite, plugins } from '@citation-js/core';
import sanitizeHtml from 'sanitize-html';

plugins.config.get('@bibtex').parse.sentenceCase = 'english';

type RawBibEntry = {
  label: string;
  properties: {
    eprinttype?: string;
  };
};

type BibEntry = {
  'citation-key': string;
  type: string;
  title: string;
  author?: { given?: string; family?: string }[];
  issued?: { 'date-parts'?: number[][] };
  'container-title'?: string;
  DOI?: string;
  URL?: string;
  abstract?: string;
  genre?: string;
  status?: string;
  note?: string;
};

export type Publication = {
  id: string;
  type: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  url: string;
  abstract: string;
  note: string;
};

const TITLE_SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['b', 'code', 'del', 'em', 'i', 'strong', 'sub', 'sup'],
  allowedAttributes: {},
};

const ADJACENT_TAG_RE = /<\/(b|code|del|em|i|strong|sub|sup)><\1>/g;

export function sanitizeTitle(title: string): string {
  return sanitizeHtml(title ?? '', TITLE_SANITIZE_OPTIONS).replace(ADJACENT_TAG_RE, '');
}

function compareIssuedDesc(a: BibEntry, b: BibEntry): number {
  const pa = a.issued?.['date-parts']?.[0] ?? [];
  const pb = b.issued?.['date-parts']?.[0] ?? [];
  for (let i = 0; i < 3; i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return a['citation-key'].localeCompare(b['citation-key']);
}

export function getPublications(): Publication[] {
  const bibContent = readFileSync(join(process.cwd(), 'src/data/publications.bib'), 'utf-8');
  const rawEntries = plugins.input.data(bibContent, '@biblatex/text') as RawBibEntry[];
  const eprintTypes = new Map(
    rawEntries
      .filter((entry) => entry.properties.eprinttype)
      .map((entry) => [entry.label, entry.properties.eprinttype!])
  );
  const entries = new Cite(rawEntries, { forceType: '@biblatex/entries+list' }).data as BibEntry[];

  return [...entries].sort(compareIssuedDesc).map((entry) => {
    const isPreprint = entry.status === 'prepublished';
    return {
      id: entry['citation-key'],
      type: entry.type,
      title: sanitizeTitle(entry.title),
      authors: (entry.author ?? [])
        .map(({ given, family }) => [given, family].filter(Boolean).join(' '))
        .join(', '),
      year: entry.issued?.['date-parts']?.[0]?.[0] ?? 0,
      venue:
        entry['container-title'] ||
        (isPreprint ? (eprintTypes.get(entry['citation-key']) ?? '') : ''),
      url: entry.URL ?? (entry.DOI ? `https://doi.org/${entry.DOI}` : ''),
      abstract: entry.abstract ?? '',
      note: entry.note || (isPreprint ? (entry.genre ?? 'Preprint') : ''),
    };
  });
}

export function getSelectedPublications(keys?: string[]): Publication[] {
  if (!keys?.length) return [];

  const selectedKeys = new Set(keys);
  return getPublications().filter((pub) => selectedKeys.has(pub.id));
}

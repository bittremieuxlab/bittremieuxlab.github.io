import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const inlineMarkdown = new Marked({ gfm: true });

const INLINE_SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['a', 'b', 'br', 'code', 'del', 'em', 'i', 'strong', 'sub', 'sup'],
  allowedAttributes: {
    a: ['href', 'title'],
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {},
  allowedSchemesAppliedToAttributes: ['href'],
  allowProtocolRelative: false,
};

export function renderInlineMarkdown(text: string): string {
  const html = inlineMarkdown.parseInline(text, { async: false });
  return sanitizeHtml(html, INLINE_SANITIZE_OPTIONS);
}

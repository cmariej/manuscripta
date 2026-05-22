import { BookDocument } from '../../models/book-document.model';
import { BookRenderer } from '../shared/book-renderer';

export class EbookRenderer implements BookRenderer {
  render(book: BookDocument): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${book.metadata.title}</title>
      <link rel="stylesheet" href="ebook-book.css">
    </head>
    <body class="ebook-book">
      ${book.chapters.map(chapter => `
        <section class="ebook-chapter">
          <h1>${chapter.title}</h1>
          ${chapter.html}
        </section>
      `).join('')}
    </body>
    </html>
    `;
  }
}

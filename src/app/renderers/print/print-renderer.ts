import { BookDocument } from '../../models/book-document.model';

export class PrintRenderer {

  render(
    book: BookDocument
  ): string {

    const chapters =
      book.chapters
        .map(chapter => `

<section class="chapter">

  <section class="chapter-start">

    <div class="chapter-number">
      Kapitel
    </div>

    <h1>
      ${chapter.title}
    </h1>

  </section>

  <section class="chapter-content">
    ${chapter.html}
  </section>

</section>

`)
        .join('');

    return `

<!DOCTYPE html>

<html lang="de">

<head>

<meta charset="UTF-8" />

<title>
  ${book.metadata.title}
</title>

<link
  rel="stylesheet"
  href="./print-book.css"
/>

<script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>

</head>

<body class="print-book">

<section class="book">

  <section class="title-page">

    <h1>
      ${book.metadata.title}
    </h1>

    <h2>
      ${book.metadata.author}
    </h2>

  </section>

  <section class="toc">

    <h1>Inhalt</h1>

    <ul>

      ${book.chapters.map(
        (chapter, index) => `

<li>
  Kapitel ${index + 1} —
  ${chapter.title}
</li>

`
      ).join('')}

    </ul>

  </section>

  ${chapters}

</section>

</body>

</html>

`;
  }
}
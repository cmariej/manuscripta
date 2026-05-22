import { Injectable } from '@angular/core';

import { BookCompileItem } from '../models/book-compile-item.model';
import { BookDocument } from '../models/book-document.model';

import { PrintRenderer } from '../renderers/print/print-renderer';
import { EbookRenderer } from '../renderers/ebook/ebook-renderer';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  async exportBook(
    compileItems: BookCompileItem[],
    variant: 'print' | 'ebook'
  ): Promise<void> {

    const book: BookDocument = {

      metadata: {

        title: 'Mein Roman',

        author: 'Autor'
      },

      frontmatter: [],

      backmatter: [],

      chapters: compileItems.map(
        (
          item,
          index
        ) => ({

          id:
            `chapter-${index + 1}`,

          title:
            item.title ||
            `Kapitel ${index + 1}`,

          html:
            item.content || '',

          startsOnRightPage:
            item.startsOnRightPage ?? true
        })
      )
    };

    const renderer =

      variant === 'print'

        ? new PrintRenderer()

        : new EbookRenderer();

    const html =
      renderer.render(book);

    await window
      .electronAPI
      .exportPdf({

        html,

        variant
      });
  }
}
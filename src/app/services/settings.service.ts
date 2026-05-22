import { Injectable } from '@angular/core';

import { BookSettings } from '../models/book-settings.model';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private storageKey =
    'manuscripta-book-settings';

  getSettings(): BookSettings {

    const raw = localStorage.getItem(
      this.storageKey
    );

    if (raw) {

      return JSON.parse(raw);
    }

    return {

      page: {

        width: '13.97cm',

        height: '21.59cm'
      },

      print: {
        marginTop: '20mm',
        marginBottom: '20mm',
        marginInner: '25mm',
        marginOuter: '20mm',

        enablePageNumbers: true,

        chapterStartsRight: true,

        enableRunningHeaders: true,

        showToc: true,

        startPageNumbersAfterTOC: true,
      },

      ebook: {

        marginTop: '2.5cm',

        marginBottom: '2.5cm',

        marginInner: '2.5cm',

        marginOuter: '2.5cm'
      },

      typography: {

        bodyFont: 'EB Garamond',

        bodySize: '11pt',

        bodyLineHeight: '1.6',

        bodySpacingTop: '0',

        bodySpacingBottom: '1em',

        paragraphIndent: '1.2em',

        h1Font: 'EB Garamond',

        h1Size: '24pt',

        h1SpacingTop: '2cm',

        h1SpacingBottom: '1cm',

        h2Font: 'EB Garamond',

        h2Size: '18pt',

        h2SpacingTop: '1.5cm',

        h2SpacingBottom: '0.75cm',

        h3Font: 'EB Garamond',

        h3Size: '14pt',

        h3SpacingTop: '1cm',

        h3SpacingBottom: '0.5cm',

        bodyAlign: 'justify',

        h1Align: 'left',

        h2Align: 'left',

        h3Align: 'left',

        partTitleFont: 'Georgia',

        partTitleSize: '38px',

        partTitleSpacingTop: '220px',

        partTitleSpacingBottom: '40px',

        partTitleAlign: 'center',

        chapterTitleFont: 'Georgia',

        chapterTitleSize: '28px',

        chapterTitleSpacingTop: '80px',

        chapterTitleSpacingBottom: '24px',

        chapterTitleAlign: 'left',
      }
    };
  }

  saveSettings(
    settings: BookSettings
  ): void {

    localStorage.setItem(

      this.storageKey,

      JSON.stringify(settings)
    );
  }
}
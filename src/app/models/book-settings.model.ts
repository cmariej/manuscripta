export interface BookSettings {

  page: {

    width: string;

    height: string;
  };

  print: {

    marginTop: string;

    marginBottom: string;

    marginInner: string;

    marginOuter: string;

    enablePageNumbers: boolean;

    chapterStartsRight: boolean;

    enableRunningHeaders: boolean;

    showToc: boolean;

    startPageNumbersAfterTOC: boolean;
  };

  ebook: {

    marginTop: string;

    marginBottom: string;

    marginInner: string;

    marginOuter: string;
  };

  typography: {

    bodyFont: string;

    bodySize: string;

    bodyLineHeight: string;

    bodySpacingTop: string;

    bodySpacingBottom: string;

    bodyAlign: string;

    paragraphIndent: string;

    h1Font: string;

    h1Size: string;

    h1SpacingTop: string;

    h1SpacingBottom: string;

    h1Align: string;

    h2Font: string;

    h2Size: string;

    h2SpacingTop: string;

    h2SpacingBottom: string;

    h2Align: string;

    h3Font: string;

    h3Size: string;

    h3SpacingTop: string;

    h3SpacingBottom: string;

    h3Align: string;

    partTitleFont: string;

    partTitleSize: string;

    partTitleSpacingTop: string;

    partTitleSpacingBottom: string;

    partTitleAlign: string;

    chapterTitleFont: string;

    chapterTitleSize: string;

    chapterTitleSpacingTop: string;

    chapterTitleSpacingBottom: string;

    chapterTitleAlign: string;
  };
}
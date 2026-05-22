export interface BookDocument {
  metadata: BookMetadata;
  frontmatter: BookSection[];
  chapters: BookChapter[];
  backmatter: BookSection[];
}

export interface BookMetadata {
  title: string;
  author: string;
  language?: string;
}

export interface BookSection {
  id: string;
  title: string;
  html: string;
}

export interface BookChapter {
  id: string;
  title: string;
  html: string;
  startsOnRightPage: boolean;
}

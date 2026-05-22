import { BookChapter } from '../../models/book-document.model';

export interface TocItem {
  id: string;
  title: string;
}

export function generateToc(chapters: BookChapter[]): TocItem[] {
  return chapters.map(chapter => ({
    id: chapter.id,
    title: chapter.title
  }));
}

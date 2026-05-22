import { BookDocument } from '../../models/book-document.model';

export interface BookRenderer {
  render(book: BookDocument): string;
}

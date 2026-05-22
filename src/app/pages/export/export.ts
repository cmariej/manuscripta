import {
  Component,
  Input,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BookCompileItem } from '../../models/book-compile-item.model';
import { ExportService } from '../../services/export.service';


@Component({
  selector: 'app-export',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './export.html',

  styleUrls: ['./export.scss'],

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class ExportComponent {

  @Input()
  compileItems:
    BookCompileItem[] = [];

  exporting = false;

  variant:
    'print' | 'ebook' = 'print';

  constructor(

    private exportService: ExportService,

    private cdr: ChangeDetectorRef

  ) {}

  async export(): Promise<void> {

    this.exporting = true;

    this.cdr.detectChanges();

    await this.exportService.exportBook(

      this.compileItems,

      this.variant

    );

    this.exporting = false;

    this.cdr.detectChanges();
  }
}
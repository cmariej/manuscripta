import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'markdown-editor',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './markdown-editor.html',
  styleUrls: ['./markdown-editor.scss'],

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class MarkdownEditorComponent
implements OnChanges {

  @Input()
  content = '';

  @Output()
  contentChanged =
    new EventEmitter<string>();

  internalContent = '';

  constructor(
    private cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(
    changes: SimpleChanges
  ): void {

    if (
      changes['content']
    ) {

      this.internalContent =
        this.content;

      this.cdr.detectChanges();
    }
  }

  onInput(
    event: Event
  ): void {

    const value = (
      event.target as HTMLTextAreaElement
    ).value;

    this.internalContent = value;

    this.contentChanged.emit(
      value
    );

    this.cdr.detectChanges();
  }

  renderMarkdown(
    text: string
  ): string {

    return text

      .replace(
        /^# (.*$)/gim,
        '<h1>$1</h1>'
      )

      .replace(
        /^## (.*$)/gim,
        '<h2>$1</h2>'
      )

      .replace(
        /^### (.*$)/gim,
        '<h3>$1</h3>'
      )

      .replace(
        /\*\*(.*?)\*\*/gim,
        '<b>$1</b>'
      )

      .replace(
        /\*(.*?)\*/gim,
        '<i>$1</i>'
      )

      .replace(
        /\n/gim,
        '<br>'
      );
  }
}
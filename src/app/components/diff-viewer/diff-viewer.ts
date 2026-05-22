import {
  Component,
  Input
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-diff-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './diff-viewer.html',
  styleUrls: ['./diff-viewer.scss']
})
export class DiffViewerComponent {

  @Input()
  oldContent = '';

  @Input()
  newContent = '';
}
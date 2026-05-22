import {
  Component,
  Input
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { SnapshotService } from '../../services/snapshot.service';

@Component({
  selector: 'app-snapshot-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './snapshot-panel.html',
  styleUrls: ['./snapshot-panel.scss']
})
export class SnapshotPanelComponent {

  @Input()
  file: any;

  snapshots: any[] = [];

  selectedSnapshot: any;

  snapshotContent = '';

  currentContent = '';

  constructor(
    private snapshotService: SnapshotService
  ) {}

  async ngOnChanges() {

    if (!this.file) {
      return;
    }

    this.snapshots = await this.snapshotService
      .loadSnapshots(this.file.path);
  }

  async selectSnapshot(snapshot: any) {

    this.selectedSnapshot = snapshot;

    this.snapshotContent = await this.snapshotService
      .readSnapshot(snapshot.snapshotPath);
  }

  async restoreSnapshot() {

    if (!this.file || !this.snapshotContent) {
      return;
    }

    await this.snapshotService.restoreSnapshot(
      this.file.path,
      this.snapshotContent
    );
  }
}
import { Injectable } from '@angular/core';

import { IpcService } from './ipc.service';

import { Snapshot } from '../models/snapshot.model';

@Injectable({
  providedIn: 'root'
})
export class SnapshotService {

  constructor(
    private ipc: IpcService
  ) {}

  createSnapshot(
    projectPath: string,
    fileName: string,
    content: string
  ): Promise<string> {

    return this.ipc.invoke(
      'create-snapshot',
      {
        projectPath,
        fileName,
        content
      }
    );
  }

  loadSnapshots(
    filePath: string
  ): Promise<Snapshot[]> {

    return this.ipc.invoke(
      'load-snapshots',
      filePath
    );
  }

  readSnapshot(
    snapshotPath: string
  ): Promise<string> {

    return this.ipc.invoke(
      'read-snapshot',
      snapshotPath
    );
  }

  restoreSnapshot(
    filePath: string,
    snapshotContent: string
  ): Promise<boolean> {

    return this.ipc.invoke(
      'restore-snapshot',
      {
        filePath,
        snapshotContent
      }
    );
  }
}
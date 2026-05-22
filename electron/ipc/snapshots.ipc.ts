import { ipcMain } from 'electron';

import * as fs from 'fs';
import * as path from 'path';

function getSnapshotDirectory(
  filePath: string
) {

  const fileName = path.basename(
    filePath,
    '.md'
  );

  const projectRoot = findProjectRoot(
    filePath
  );

  return path.join(
    projectRoot,
    '.app',
    'snapshots',
    fileName
  );
}

function findProjectRoot(
  currentPath: string
): string {

  let dir = path.dirname(currentPath);

  while (dir !== path.dirname(dir)) {

    const projectJsonPath = path.join(
      dir,
      'project.json'
    );

    if (fs.existsSync(projectJsonPath)) {
      return dir;
    }

    dir = path.dirname(dir);
  }

  throw new Error(
    'Projektroot nicht gefunden'
  );
}

ipcMain.handle(
  'create-snapshot',
  async (_, data) => {

    const snapshotDir =
      getSnapshotDirectory(
        data.filePath
      );

    fs.mkdirSync(snapshotDir, {
      recursive: true
    });

    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, '-');

    const snapshotPath = path.join(
      snapshotDir,
      `${timestamp}.md`
    );

    fs.writeFileSync(
      snapshotPath,
      data.content,
      'utf-8'
    );

    return snapshotPath;
  }
);

ipcMain.handle(
  'load-snapshots',
  async (_, filePath: string) => {

    const snapshotDir =
      getSnapshotDirectory(
        filePath
      );

    if (!fs.existsSync(snapshotDir)) {
      return [];
    }

    const files = fs.readdirSync(
      snapshotDir
    );

    return files.map(file => {

      const snapshotPath = path.join(
        snapshotDir,
        file
      );

      return {
        id: file,
        filePath,
        snapshotPath,
        createdAt: file.replace('.md', '')
      };
    });
  }
);

ipcMain.handle(
  'read-snapshot',
  async (_, snapshotPath: string) => {

    return fs.readFileSync(
      snapshotPath,
      'utf-8'
    );
  }
);

ipcMain.handle(
  'restore-snapshot',
  async (_, data) => {

    fs.writeFileSync(
      data.filePath,
      data.snapshotContent,
      'utf-8'
    );

    return true;
  }
);
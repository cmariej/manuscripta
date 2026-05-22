import {
  ipcMain
} from 'electron';

import * as fs from 'fs';
import * as path from 'path';

ipcMain.handle(

  'read-directory',

  async (
    event,
    directoryPath: string
  ) => {

    console.log(
      'READ_DIRECTORY',
      directoryPath
    );

    if (
      !fs.existsSync(directoryPath)
    ) {

      console.log(
        'DIRECTORY_NOT_FOUND',
        directoryPath
      );

      return [];
    }

    const entries =
      fs.readdirSync(
        directoryPath,
        {
          withFileTypes: true
        }
      );

    console.log(
      'DIRECTORY_ENTRIES',
      entries.map(
        e => ({
          name: e.name,
          isDirectory:
            e.isDirectory()
        })
      )
    );

    return entries.map(entry => {

      const fullPath = path.join(

        directoryPath,

        entry.name
      );

      const node = {

        name: entry.name,

        path: fullPath,

        type:
          entry.isDirectory()
            ? 'folder'
            : 'file',

        children: [],

        expanded: false,

        loaded: false
      };

      console.log(
        'RETURN_NODE',
        node
      );

      return node;
    });
  }
);

ipcMain.handle(

  'read-file',

  async (
    event,
    filePath: string
  ) => {

    console.log(
      'READ_FILE',
      filePath
    );

    return fs.readFileSync(

      filePath,

      'utf-8'
    );
  }
);

ipcMain.handle(

  'write-file',

  async (
    event,
    data: {

      path: string;

      content: string;
    }
  ) => {

    console.log(
      'WRITE_FILE',
      data.path
    );

    fs.writeFileSync(

      data.path,

      data.content,

      'utf-8'
    );
  }
);

ipcMain.handle(

  'create-folder',

  async (
    event,
    folderPath: string
  ) => {

    console.log(
      'CREATE_FOLDER',
      folderPath
    );

    fs.mkdirSync(

      folderPath,

      {
        recursive: true
      }
    );
  }
);

ipcMain.handle(

  'create-file',

  async (
    event,
    filePath: string
  ) => {

    console.log(
      'CREATE_FILE',
      filePath
    );

    if (
      !fs.existsSync(filePath)
    ) {

      fs.writeFileSync(

        filePath,

        '',

        'utf-8'
      );
    }
  }
);

ipcMain.handle(

  'delete-path',

  async (
    event,
    targetPath: string
  ) => {

    console.log(
      'DELETE_PATH',
      targetPath
    );

    if (
      !fs.existsSync(targetPath)
    ) {

      return;
    }

    const stat =
      fs.statSync(targetPath);

    if (stat.isDirectory()) {

      fs.rmSync(

        targetPath,

        {
          recursive: true,
          force: true
        }
      );

      return;
    }

    fs.unlinkSync(targetPath);
  }
);

ipcMain.handle(

  'move-path',

  async (
    event,
    data: {

      oldPath: string;

      newPath: string;
    }
  ) => {

    console.log(
      'MOVE_PATH',
      data
    );

    fs.renameSync(

      data.oldPath,

      data.newPath
    );
  }
);
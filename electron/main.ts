import {
  app,
  BrowserWindow,
  ipcMain
} from 'electron';

import * as path from 'path';

import {
  exportPdf
} from './pdf-export';

import './ipc/projects.ipc';
import './ipc/files.ipc';
import './ipc/snapshots.ipc';
import './ipc/export.ipc';

let mainWindow: BrowserWindow;

function createWindow(): void {

  const preloadPath = path.join(
    process.cwd(),
    'electron/preload.js'
  );

  console.log(
    'PRELOAD PATH:',
    preloadPath
  );

  mainWindow = new BrowserWindow({

    width: 1600,

    height: 1000,

    backgroundColor: '#1e1e1e',

    webPreferences: {

      preload: preloadPath,

      contextIsolation: true,

      nodeIntegration: false
    }
  });

  mainWindow.webContents.openDevTools();

  mainWindow.loadURL(
    'http://localhost:4200'
  );

  /*
  mainWindow.loadFile(
    path.join(
      __dirname,
      '../dist/markdown-desktop-app/browser/index.html'
    )
  );
  */
}

app.whenReady().then(() => {

  createWindow();

  ipcMain.handle(

    'export-pdf',

    async (

      _event,

      data: {
        html: string;
        variant: 'print' | 'ebook';
      }

    ) => {

      console.log(
        'EXPORT PDF IPC RECEIVED'
      );

      await exportPdf(

        data.html,

        data.variant
      );

      return true;
    }
  );

  app.on('activate', () => {

    if (

      BrowserWindow
        .getAllWindows()
        .length === 0

    ) {

      createWindow();
    }
  });
});

app.on(

  'window-all-closed',

  () => {

    if (
      process.platform !== 'darwin'
    ) {

      app.quit();
    }
  }
);
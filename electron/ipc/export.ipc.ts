import {
  ipcMain,
  BrowserWindow,
  dialog
} from 'electron';

import * as fs from 'fs/promises';

ipcMain.handle(

  'export-pdf',

  async (_, data) => {

    const window =
      new BrowserWindow({

        show: false
      });

    await window.loadURL(

      'data:text/html;charset=utf-8,' +

      encodeURIComponent(
        data.html
      )
    );

    const pdf =

      await window.webContents
        .printToPDF({

          printBackground: true,

          preferCSSPageSize: true
        });

    const result =

      await dialog.showSaveDialog({

        defaultPath:

          data.variant === 'ebook'

            ? 'ebook.pdf'

            : 'print.pdf'
      });

    if (result.canceled) {

      return false;
    }

    await fs.writeFile(
      result.filePath!,
      pdf
    );

    window.close();

    return true;
  }
);
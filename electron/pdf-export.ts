import {
  BrowserWindow
} from 'electron';

import path from 'path';

import fs from 'fs';

export async function exportPdf(

  html: string,

  variant:
    'print' | 'ebook'

): Promise<void> {

  const tempDir = path.join(

    process.cwd(),

    'temp'
  );

  if (
    !fs.existsSync(tempDir)
  ) {

    fs.mkdirSync(tempDir);
  }

  const htmlPath = path.join(

    tempDir,

    'book.html'
  );

  const stylesheetName =

    variant === 'print'

      ? 'print-book.css'

      : 'ebook-book.css';

  const stylesheetSource = path.join(

    process.cwd(),

    'src/styles/books',

    stylesheetName
  );

  const stylesheetTarget = path.join(

    tempDir,

    stylesheetName
  );

  fs.copyFileSync(

    stylesheetSource,

    stylesheetTarget
  );

  fs.writeFileSync(
    htmlPath,
    html
  );

  const win =
    new BrowserWindow({

      show: false,

      width: 1600,

      height: 2000,

      backgroundColor:
        '#ffffff'
    });

  await win.loadFile(
    htmlPath
  );

  await new Promise(
    resolve =>
      setTimeout(resolve, 1000)
  );

  const pdf =
    await win.webContents
      .printToPDF({

        printBackground:
          true,

        preferCSSPageSize:
          true
      });

  const pdfPath =
    path.join(

      tempDir,

      `book-${variant}.pdf`
    );

  fs.writeFileSync(
    pdfPath,
    pdf
  );

  win.close();
}
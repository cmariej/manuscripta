"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportPdf = exportPdf;
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
async function exportPdf(html, variant) {
    const tempDir = path_1.default.join(process.cwd(), 'temp');
    if (!fs_1.default.existsSync(tempDir)) {
        fs_1.default.mkdirSync(tempDir);
    }
    const htmlPath = path_1.default.join(tempDir, 'book.html');
    const stylesheetName = variant === 'print'
        ? 'print-book.css'
        : 'ebook-book.css';
    const stylesheetSource = path_1.default.join(process.cwd(), 'src/styles/books', stylesheetName);
    const stylesheetTarget = path_1.default.join(tempDir, stylesheetName);
    fs_1.default.copyFileSync(stylesheetSource, stylesheetTarget);
    fs_1.default.writeFileSync(htmlPath, html);
    const win = new electron_1.BrowserWindow({
        show: false,
        width: 1600,
        height: 2000,
        backgroundColor: '#ffffff'
    });
    await win.loadFile(htmlPath);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const pdf = await win.webContents
        .printToPDF({
        printBackground: true,
        preferCSSPageSize: true
    });
    const pdfPath = path_1.default.join(tempDir, `book-${variant}.pdf`);
    fs_1.default.writeFileSync(pdfPath, pdf);
    win.close();
}

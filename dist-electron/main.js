"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path = __importStar(require("path"));
const pdf_export_1 = require("./pdf-export");
require("./ipc/projects.ipc");
require("./ipc/files.ipc");
require("./ipc/snapshots.ipc");
require("./ipc/export.ipc");
let mainWindow;
function createWindow() {
    const preloadPath = path.join(process.cwd(), 'electron/preload.js');
    mainWindow = new electron_1.BrowserWindow({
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
    mainWindow.loadURL('http://localhost:4200');
    /*
    mainWindow.loadFile(
      path.join(
        __dirname,
        '../dist/markdown-desktop-app/browser/index.html'
      )
    );
    */
}
electron_1.app.whenReady().then(() => {
    createWindow();
    electron_1.ipcMain.handle('export-pdf', async (_event, data) => {
        await (0, pdf_export_1.exportPdf)(data.html, data.variant);
        return true;
    });
    electron_1.app.on('activate', () => {
        if (electron_1.BrowserWindow
            .getAllWindows()
            .length === 0) {
            createWindow();
        }
    });
});
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
});

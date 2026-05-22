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
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
electron_1.ipcMain.handle('read-directory', async (event, directoryPath) => {
    console.log('READ_DIRECTORY', directoryPath);
    if (!fs.existsSync(directoryPath)) {
        console.log('DIRECTORY_NOT_FOUND', directoryPath);
        return [];
    }
    const entries = fs.readdirSync(directoryPath, {
        withFileTypes: true
    });
    console.log('DIRECTORY_ENTRIES', entries.map(e => ({
        name: e.name,
        isDirectory: e.isDirectory()
    })));
    return entries.map(entry => {
        const fullPath = path.join(directoryPath, entry.name);
        const node = {
            name: entry.name,
            path: fullPath,
            type: entry.isDirectory()
                ? 'folder'
                : 'file',
            children: [],
            expanded: false,
            loaded: false
        };
        console.log('RETURN_NODE', node);
        return node;
    });
});
electron_1.ipcMain.handle('read-file', async (event, filePath) => {
    console.log('READ_FILE', filePath);
    return fs.readFileSync(filePath, 'utf-8');
});
electron_1.ipcMain.handle('write-file', async (event, data) => {
    console.log('WRITE_FILE', data.path);
    fs.writeFileSync(data.path, data.content, 'utf-8');
});
electron_1.ipcMain.handle('create-folder', async (event, folderPath) => {
    console.log('CREATE_FOLDER', folderPath);
    fs.mkdirSync(folderPath, {
        recursive: true
    });
});
electron_1.ipcMain.handle('create-file', async (event, filePath) => {
    console.log('CREATE_FILE', filePath);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '', 'utf-8');
    }
});
electron_1.ipcMain.handle('delete-path', async (event, targetPath) => {
    console.log('DELETE_PATH', targetPath);
    if (!fs.existsSync(targetPath)) {
        return;
    }
    const stat = fs.statSync(targetPath);
    if (stat.isDirectory()) {
        fs.rmSync(targetPath, {
            recursive: true,
            force: true
        });
        return;
    }
    fs.unlinkSync(targetPath);
});
electron_1.ipcMain.handle('move-path', async (event, data) => {
    console.log('MOVE_PATH', data);
    fs.renameSync(data.oldPath, data.newPath);
});

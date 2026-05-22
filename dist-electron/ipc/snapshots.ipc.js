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
function getSnapshotDirectory(filePath) {
    const fileName = path.basename(filePath, '.md');
    const projectRoot = findProjectRoot(filePath);
    return path.join(projectRoot, '.app', 'snapshots', fileName);
}
function findProjectRoot(currentPath) {
    let dir = path.dirname(currentPath);
    while (dir !== path.dirname(dir)) {
        const projectJsonPath = path.join(dir, 'project.json');
        if (fs.existsSync(projectJsonPath)) {
            return dir;
        }
        dir = path.dirname(dir);
    }
    throw new Error('Projektroot nicht gefunden');
}
electron_1.ipcMain.handle('create-snapshot', async (_, data) => {
    const snapshotDir = getSnapshotDirectory(data.filePath);
    fs.mkdirSync(snapshotDir, {
        recursive: true
    });
    const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, '-');
    const snapshotPath = path.join(snapshotDir, `${timestamp}.md`);
    fs.writeFileSync(snapshotPath, data.content, 'utf-8');
    return snapshotPath;
});
electron_1.ipcMain.handle('load-snapshots', async (_, filePath) => {
    const snapshotDir = getSnapshotDirectory(filePath);
    if (!fs.existsSync(snapshotDir)) {
        return [];
    }
    const files = fs.readdirSync(snapshotDir);
    return files.map(file => {
        const snapshotPath = path.join(snapshotDir, file);
        return {
            id: file,
            filePath,
            snapshotPath,
            createdAt: file.replace('.md', '')
        };
    });
});
electron_1.ipcMain.handle('read-snapshot', async (_, snapshotPath) => {
    return fs.readFileSync(snapshotPath, 'utf-8');
});
electron_1.ipcMain.handle('restore-snapshot', async (_, data) => {
    fs.writeFileSync(data.filePath, data.snapshotContent, 'utf-8');
    return true;
});

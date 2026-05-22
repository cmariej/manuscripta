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
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
const projectsPath = path.join(electron_1.app.getPath('appData'), 'Manuscripta', 'projects');
console.log('PROJECTS_PATH', projectsPath);
async function ensureProjectsDirectory() {
    await fs.mkdir(projectsPath, {
        recursive: true
    });
}
electron_1.ipcMain.handle('load-projects', async () => {
    console.log('LOAD_PROJECTS_CALLED');
    await ensureProjectsDirectory();
    const entries = await fs.readdir(projectsPath, {
        withFileTypes: true
    });
    console.log('ENTRIES_TOTAL', entries.length);
    const projects = entries
        .filter(entry => entry.isDirectory())
        .map(entry => ({
        name: entry.name,
        path: path.join(projectsPath, entry.name)
    }));
    console.log('PROJECTS_RETURNED', projects.length);
    return projects;
});
electron_1.ipcMain.handle('create-project', async (_event, projectName) => {
    console.log('CREATE_PROJECT', projectName);
    await ensureProjectsDirectory();
    const projectPath = path.join(projectsPath, projectName);
    await fs.mkdir(projectPath, {
        recursive: true
    });
    return {
        name: projectName,
        path: projectPath
    };
});
electron_1.ipcMain.handle('delete-project', async (_event, projectName) => {
    console.log('DELETE_PROJECT', projectName);
    const projectPath = path.join(projectsPath, projectName);
    await fs.rm(projectPath, {
        recursive: true,
        force: true
    });
    return true;
});
electron_1.ipcMain.handle('get-project-path', async (_event, projectName) => {
    console.log('GET_PROJECT_PATH', projectName);
    return path.join(projectsPath, projectName);
});

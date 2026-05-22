import {
  app,
  ipcMain,
  IpcMainInvokeEvent
} from 'electron';

import * as fs from 'fs/promises';
import * as path from 'path';

const projectsPath = path.join(
  app.getPath('appData'),
  'Manuscripta',
  'projects'
);

console.log(
  'PROJECTS_PATH',
  projectsPath
);

async function ensureProjectsDirectory(): Promise<void> {

  await fs.mkdir(
    projectsPath,
    {
      recursive: true
    }
  );
}

ipcMain.handle(
  'load-projects',
  async () => {

    console.log(
      'LOAD_PROJECTS_CALLED'
    );

    await ensureProjectsDirectory();

    const entries =
      await fs.readdir(
        projectsPath,
        {
          withFileTypes: true
        }
      );

    console.log(
      'ENTRIES_TOTAL',
      entries.length
    );

    const projects =
      entries
        .filter(
          entry => entry.isDirectory()
        )
        .map(entry => ({

          name: entry.name,

          path: path.join(
            projectsPath,
            entry.name
          )

        }));

    console.log(
      'PROJECTS_RETURNED',
      projects.length
    );

    return projects;
  }
);

ipcMain.handle(
  'create-project',
  async (
    _event: IpcMainInvokeEvent,
    projectName: string
  ) => {

    console.log(
      'CREATE_PROJECT',
      projectName
    );

    await ensureProjectsDirectory();

    const projectPath = path.join(
      projectsPath,
      projectName
    );

    await fs.mkdir(
      projectPath,
      {
        recursive: true
      }
    );

    return {

      name: projectName,

      path: projectPath

    };
  }
);

ipcMain.handle(
  'delete-project',
  async (
    _event: IpcMainInvokeEvent,
    projectName: string
  ) => {

    console.log(
      'DELETE_PROJECT',
      projectName
    );

    const projectPath = path.join(
      projectsPath,
      projectName
    );

    await fs.rm(
      projectPath,
      {
        recursive: true,
        force: true
      }
    );

    return true;
  }
);

ipcMain.handle(
  'get-project-path',
  async (
    _event: IpcMainInvokeEvent,
    projectName: string
  ) => {

    console.log(
      'GET_PROJECT_PATH',
      projectName
    );

    return path.join(
      projectsPath,
      projectName
    );
  }
);
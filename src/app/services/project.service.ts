import { Injectable } from '@angular/core';

import { IpcService } from './ipc.service';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(
    private ipc: IpcService
  ) {}

  loadProjects(): Promise<any[]> {

    return this.ipc.invoke(
      'load-projects'
    );
  }

  createProject(
    projectName: string
  ): Promise<any> {

    return this.ipc.invoke(
      'create-project',
      projectName
    );
  }

  deleteProject(
    projectName: string
  ): Promise<boolean> {

    return this.ipc.invoke(
      'delete-project',
      projectName
    );
  }

  getProjectPath(
    projectName: string
  ): Promise<string> {

    return this.ipc.invoke(
      'get-project-path',
      projectName
    );
  }
}
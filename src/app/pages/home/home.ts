import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { IpcService } from '../../services/ipc.service';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent
implements OnInit {

  projects: any[] = [];

  loading = false;

  creating = false;

  deleting = false;

  newProjectName = '';

  constructor(
    private ipc: IpcService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadProjects();
  }

  trackByProject(
    index: number,
    project: any
  ): string {

    return project.path;
  }

  loadProjects(): void {

    this.loading = true;

    this.cdr.detectChanges();

    this.ipc.invoke<any[]>(
      'load-projects'
    ).then((projects) => {

      this.projects = projects;

      this.loading = false;

      this.cdr.detectChanges();

    }).catch((error: unknown) => {

      console.error(
        'LOAD PROJECTS ERROR',
        error
      );

      this.loading = false;

      this.cdr.detectChanges();

    });
  }

  createProject(): void {

    if (
      this.creating ||
      !this.newProjectName.trim()
    ) {
      return;
    }

    this.creating = true;

    this.cdr.detectChanges();

    const projectName =
      this.newProjectName.trim();

    this.ipc.invoke(
      'create-project',
      projectName
    ).then((project: any) => {

      this.projects = [
        ...this.projects,
        project
      ];

      this.newProjectName = '';

      this.creating = false;

      this.cdr.detectChanges();

    }).catch((error: unknown) => {

      console.error(
        'CREATE PROJECT ERROR',
        error
      );

      this.creating = false;

      this.cdr.detectChanges();

    });
  }

  openProject(project: any): void {

    if (!project?.name) {
      return;
    }

    this.router.navigate([
      '/project',
      project.name
    ]);
  }

  deleteProject(project: any): void {

    if (
      this.deleting ||
      !project?.name
    ) {
      return;
    }

    const confirmed = confirm(
      `Projekt "${project.name}" wirklich löschen?`
    );

    if (!confirmed) {
      return;
    }

    this.deleting = true;

    this.cdr.detectChanges();

    this.ipc.invoke(
      'delete-project',
      project.name
    ).then(() => {

      this.projects =
        this.projects.filter(
          p => p.name !== project.name
        );

      this.deleting = false;

      this.cdr.detectChanges();

    }).catch((error: unknown) => {

      console.error(
        'DELETE PROJECT ERROR',
        error
      );

      this.deleting = false;

      this.cdr.detectChanges();

    });
  }
}
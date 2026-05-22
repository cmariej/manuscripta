import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  Subject,
  debounceTime,
  distinctUntilChanged
} from 'rxjs';

import { SidebarTreeComponent }
from '../../components/sidebar-tree/sidebar-tree';

import { FileService }
from '../../services/file.service';

import { IpcService }
from '../../services/ipc.service';

import { TreeNode }
from '../../models/tree-node.model';
import { BookCompileItem } from '../../models/book-compile-item.model';
import { ExportService } from '../../services/export.service';


@Component({
  selector: 'app-project',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    SidebarTreeComponent
  ],

  templateUrl: './project.html',

  styleUrls: ['./project.scss'],

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class ProjectComponent
implements OnInit, OnDestroy {

  projectName = '';

  projectPath = '';

  treeNodes: TreeNode[] = [];

  compileItems:
    BookCompileItem[] = [];

  selectedFile:
    TreeNode | null = null;

  selectedFolder:
    TreeNode | null = null;

  currentContent = '';

  isDirty = false;

  saving = false;

  loading = false;

  newFolderName = '';

  newFileName = '';

  showLeaveDialog = false;

  private saveSubject =
    new Subject<string>();

  private destroyed = false;

  constructor(

    private route: ActivatedRoute,

    private router: Router,

    private fileService: FileService,

    private ipc: IpcService,

    private exportService: ExportService,

    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.projectName =

      this.route.snapshot
        .paramMap
        .get('name') || '';

    this.initializeAutosave();

    this.ipc.invoke<string>(

      'get-project-path',

      this.projectName

    ).then((path) => {

      if (this.destroyed) {
        return;
      }

      this.projectPath = path;

      this.loadTree();

      this.cdr.detectChanges();

    });
  }

  ngOnDestroy(): void {

    this.destroyed = true;

    this.saveSubject.complete();
  }

  initializeAutosave(): void {

    this.saveSubject

      .pipe(

        debounceTime(1000),

        distinctUntilChanged()

      )

      .subscribe(content => {

        if (

          !this.selectedFile ||

          !this.isDirty

        ) {

          return;
        }

        this.saving = true;

        this.cdr.detectChanges();

        this.fileService.saveFile(

          this.selectedFile.path,

          content

        ).then(() => {

          this.isDirty = false;

          this.saving = false;

          this.cdr.detectChanges();

        });
      });
  }

  loadTree(): void {

    this.loading = true;

    this.cdr.detectChanges();

    this.fileService.loadTreeRecursive(

      this.projectPath

    ).then((nodes: TreeNode[]) => {

      if (this.destroyed) {
        return;
      }

      this.treeNodes = nodes;

      const saved = localStorage.getItem(

        `compile-settings-${this.projectName}`
      );

      if (saved !== null) {

        const parsed:
          BookCompileItem[] =

          JSON.parse(saved);

        if (parsed.length > 0) {

          this.compileItems = parsed;

        } else {

          this.compileItems =
            this.flattenTreeToCompileItems(
              nodes
            );
        }

      } else {

        this.compileItems =
          this.flattenTreeToCompileItems(
            nodes
          );
      }

      this.loading = false;

      this.cdr.detectChanges();

    });
  }

  flattenTreeToCompileItems(
    nodes: TreeNode[]
  ): BookCompileItem[] {

    const result:
      BookCompileItem[] = [];

    const walk = (

      items: TreeNode[],

      level = 0

    ): void => {

      for (const item of items) {

        if (

          item.type === 'file' &&

          item.name
            .toLowerCase()
            .endsWith('.md')

        ) {

          result.push({

            id: item.path,

            title: item.name
              .replace(/\.md$/i, ''),

            path: item.path,

            enabled: true,

            order: result.length,

            level,

            section:
              'middlematter'
          });
        }

        if (
          item.children &&
          item.children.length > 0
        ) {

          walk(
            item.children,
            level + 1
          );
        }
      }
    };

    walk(nodes);

    return result;
  }

  loadFolder(
    node: TreeNode
  ): void {

    node.expanded =
      !node.expanded;

    this.cdr.detectChanges();
  }

  openFile(
    node: TreeNode
  ): void {

    if (node.type !== 'file') {
      return;
    }

    this.loading = true;

    this.selectedFile = node;

    this.cdr.detectChanges();

    this.fileService.readFile(
      node.path
    ).then((content: string) => {

      this.currentContent = content;

      this.isDirty = false;

      this.loading = false;

      this.cdr.detectChanges();

    });
  }

  onFolderSelected(
    node: TreeNode
  ): void {

    this.selectedFolder = node;

    this.cdr.detectChanges();
  }

  onContentChanged(
    content: string
  ): void {

    this.currentContent = content;

    this.isDirty = true;

    this.saveSubject.next(content);

    this.cdr.detectChanges();
  }

  saveCurrentFile(): void {

    if (!this.selectedFile) {
      return;
    }

    this.saving = true;

    this.cdr.detectChanges();

    this.fileService.saveFile(

      this.selectedFile.path,

      this.currentContent

    ).then(() => {

      this.isDirty = false;

      this.saving = false;

      this.cdr.detectChanges();

    });
  }

  createFolder(): void {

    if (
      !this.newFolderName.trim()
    ) {
      return;
    }

    const basePath =

      this.selectedFolder?.path ||

      this.projectPath;

    const folderPath =

      `${basePath}/${this.newFolderName}`;

    this.fileService.createFolder(

      folderPath

    ).then(() => {

      this.loadTree();

      this.newFolderName = '';

      this.cdr.detectChanges();

    });
  }

  createFile(): void {

    if (
      !this.newFileName.trim()
    ) {
      return;
    }

    const basePath =

      this.selectedFolder?.path ||

      this.projectPath;

    const fileName =
      `${this.newFileName}.md`;

    const filePath =
      `${basePath}/${fileName}`;

    this.fileService.createFile(
      filePath
    ).then(() => {

      this.loadTree();

      this.newFileName = '';

      this.cdr.detectChanges();

    });
  }

  deleteNode(
    node: TreeNode
  ): void {

    this.fileService.deletePath(

      node.path

    ).then(() => {

      this.loadTree();

      if (
        this.selectedFile?.path ===
        node.path
      ) {

        this.selectedFile = null;

        this.currentContent = '';
      }

      this.cdr.detectChanges();

    });
  }

  async exportBook(
    variant: 'print' | 'ebook'
  ): Promise<void> {

    const saved = localStorage.getItem(

      `compile-settings-${this.projectName}`
    );

    let items =
      this.compileItems;

    if (saved !== null) {

      const parsed:
        BookCompileItem[] =

        JSON.parse(saved);

      if (parsed.length > 0) {

        items = parsed;
      }
    }

    await this.exportService.exportBook(

      items,

      variant

    );

    this.cdr.detectChanges();
  }

  openSettings(): void {

    this.router.navigate([

      '/settings',

      this.projectName

    ]);
  }

  openCompileSettings(): void {

    localStorage.setItem(

      `compile-settings-${this.projectName}`,

      JSON.stringify(
        this.compileItems
      )
    );

    this.router.navigate([

      '/compile-settings',

      this.projectName

    ]);
  }

  goHome(): void {

    if (this.isDirty) {

      this.showLeaveDialog = true;

      this.cdr.detectChanges();

      return;
    }

    this.router.navigate(['/']);
  }

  saveAndLeave(): void {

    if (!this.selectedFile) {

      this.router.navigate(['/']);

      return;
    }

    this.saving = true;

    this.cdr.detectChanges();

    this.fileService.saveFile(

      this.selectedFile.path,

      this.currentContent

    ).then(() => {

      this.isDirty = false;

      this.saving = false;

      this.showLeaveDialog = false;

      this.cdr.detectChanges();

      this.router.navigate(['/']);

    });
  }

  discardAndLeave(): void {

    this.showLeaveDialog = false;

    this.cdr.detectChanges();

    this.router.navigate(['/']);
  }

  cancelLeave(): void {

    this.showLeaveDialog = false;

    this.cdr.detectChanges();
  }

  trackByNode(
    index: number,
    node: TreeNode
  ): string {

    return node.path;
  }
}
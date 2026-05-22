import {
  Component,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  OnInit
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
  DragDropModule,
  CdkDragDrop,
  moveItemInArray
} from '@angular/cdk/drag-drop';

import { FileService }
from '../../services/file.service';

import { IpcService }
from '../../services/ipc.service';

import { TreeNode }
from '../../models/tree-node.model';
import { BookCompileItem } from '../../models/book-compile-item.model';

@Component({
  selector: 'app-compile-settings',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    DragDropModule
  ],

  templateUrl:
    './compile-settings.html',

  styleUrls: [
    './compile-settings.scss'
  ],

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class CompileSettingsComponent
implements OnInit {

  items: BookCompileItem[] = [];

  projectName = '';

  projectPath = '';

  loading = false;

  saving = false;

  constructor(

    private router: Router,

    private route: ActivatedRoute,

    private fileService: FileService,

    private ipc: IpcService,

    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.projectName =

      this.route.snapshot
        .paramMap
        .get('name') || '';

    this.loading = true;

    this.cdr.detectChanges();

    this.ipc.invoke<string>(

      'get-project-path',

      this.projectName

    ).then((path) => {

      this.projectPath = path;

      this.loadItems();

      this.cdr.detectChanges();

    });
  }

  loadItems(): void {

    const saved = localStorage.getItem(

      `compile-settings-${this.projectName}`
    );

    if (saved !== null) {

      const parsed:
        BookCompileItem[] =

        JSON.parse(saved);

      if (parsed.length > 0) {

        this.items = parsed;

        this.loading = false;

        this.cdr.detectChanges();

        return;
      }
    }

    this.fileService.loadTreeRecursive(

      this.projectPath

    ).then((nodes: TreeNode[]) => {

      this.items =
        this.flattenTree(nodes);

      this.save();

      this.loading = false;

      this.cdr.detectChanges();

    });
  }

  flattenTree(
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

  drop(
    event: CdkDragDrop<BookCompileItem[]>
  ): void {

    moveItemInArray(

      this.items,

      event.previousIndex,

      event.currentIndex
    );

    this.recalculateOrder();

    this.save();

    this.cdr.detectChanges();
  }

  toggleItem(
    item: BookCompileItem
  ): void {

    item.enabled =
      !item.enabled;

    this.save();

    this.cdr.detectChanges();
  }

  setFrontmatter(
    item: BookCompileItem
  ): void {

    item.section =
      'frontmatter';

    this.save();

    this.cdr.detectChanges();
  }

  setMiddlematter(
    item: BookCompileItem
  ): void {

    item.section =
      'middlematter';

    this.save();

    this.cdr.detectChanges();
  }

  setBackmatter(
    item: BookCompileItem
  ): void {

    item.section =
      'backmatter';

    this.save();

    this.cdr.detectChanges();
  }

  indent(
    item: BookCompileItem
  ): void {

    item.level++;

    this.save();

    this.cdr.detectChanges();
  }

  outdent(
    item: BookCompileItem
  ): void {

    item.level = Math.max(
      0,
      item.level - 1
    );

    this.save();

    this.cdr.detectChanges();
  }

  moveUp(
    index: number
  ): void {

    if (index <= 0) {
      return;
    }

    [
      this.items[index - 1],
      this.items[index]
    ] = [
      this.items[index],
      this.items[index - 1]
    ];

    this.recalculateOrder();

    this.save();

    this.cdr.detectChanges();
  }

  moveDown(
    index: number
  ): void {

    if (
      index >=
      this.items.length - 1
    ) {
      return;
    }

    [
      this.items[index + 1],
      this.items[index]
    ] = [
      this.items[index],
      this.items[index + 1]
    ];

    this.recalculateOrder();

    this.save();

    this.cdr.detectChanges();
  }

  recalculateOrder(): void {

    this.items = this.items.map(
      (item, index) => ({

        ...item,

        order: index
      })
    );
  }

  enableAll(): void {

    this.items.forEach(item => {

      item.enabled = true;
    });

    this.save();

    this.cdr.detectChanges();
  }

  disableAll(): void {

    this.items.forEach(item => {

      item.enabled = false;
    });

    this.save();

    this.cdr.detectChanges();
  }

  reset(): void {

    localStorage.removeItem(

      `compile-settings-${this.projectName}`
    );

    this.items = [];

    this.loadItems();

    this.cdr.detectChanges();
  }

  save(): void {

    this.saving = true;

    localStorage.setItem(

      `compile-settings-${this.projectName}`,

      JSON.stringify(this.items)
    );

    this.cdr.detectChanges();

    setTimeout(() => {

      this.saving = false;

      this.cdr.detectChanges();

    }, 300);
  }

  goBack(): void {

    this.router.navigate([

      '/project',

      this.projectName

    ]);
  }

  trackByItem(
    index: number,
    item: BookCompileItem
  ): string {

    return item.id;
  }
}
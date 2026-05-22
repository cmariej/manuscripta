import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { TreeNode } from '../../models/tree-node.model';

@Component({
  selector: 'app-sidebar-tree',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './sidebar-tree.html',
  styleUrls: ['./sidebar-tree.scss']
})
export class SidebarTreeComponent {

  @Input()
  nodes: TreeNode[] = [];

  @Input()
  isRoot = false;

  @Output()
  fileSelected =
    new EventEmitter<TreeNode>();

  @Output()
  folderSelected =
    new EventEmitter<TreeNode>();

  @Output()
  folderExpanded =
    new EventEmitter<TreeNode>();

  @Output()
  nodeMoved =
    new EventEmitter<{
      dragged: TreeNode;
      target: TreeNode | null;
    }>();

  @Output()
  nodeDeleted =
    new EventEmitter<TreeNode>();

  draggedNode: TreeNode | null = null;

  dragOverNode: TreeNode | null = null;

  constructor(
    private cdr: ChangeDetectorRef
  ) {}

  selectNode(node: TreeNode): void {

    if (node.type === 'folder') {

      node.expanded =
        !node.expanded;

      this.cdr.detectChanges();

      this.folderSelected.emit(node);

      if (
        node.expanded &&
        !node.loaded
      ) {

        this.folderExpanded.emit(node);
      }

      this.cdr.detectChanges();

      return;
    }

    this.fileSelected.emit(node);

    this.cdr.detectChanges();
  }

  confirmDelete(
    event: MouseEvent,
    node: TreeNode
  ): void {

    console.log(
      'CONFIRM_DELETE',
      node
    );

    event.preventDefault();

    event.stopPropagation();

    const confirmed = confirm(

      node.type === 'folder'
        ? `Ordner "${node.name}" wirklich löschen?\n\nAlle enthaltenen Dateien werden ebenfalls gelöscht.`
        : `Datei "${node.name}" wirklich löschen?`

    );

    if (!confirmed) {
      return;
    }

    this.forwardNodeDeleted(node);

    this.cdr.detectChanges();
  }

  forwardNodeDeleted(
    node: TreeNode
  ): void {

    console.log(
      'FORWARD_NODE_DELETED',
      node
    );

    this.nodeDeleted.emit(node);

    this.cdr.detectChanges();
  }

  onDragStart(
    event: DragEvent,
    node: TreeNode
  ): void {

    this.draggedNode = node;

    event.dataTransfer?.setData(
      'text/plain',
      node.path
    );

    event.dataTransfer!.effectAllowed =
      'move';

    this.cdr.detectChanges();
  }

  onDragOver(
    event: DragEvent,
    node: TreeNode | null
  ): void {

    event.preventDefault();

    if (
      this.dragOverNode === node
    ) {
      return;
    }

    this.dragOverNode = node;

    this.cdr.detectChanges();
  }

  onDrop(
    event: DragEvent,
    target: TreeNode | null
  ): void {

    event.preventDefault();

    if (
      !this.draggedNode ||
      this.draggedNode === target
    ) {

      this.cdr.detectChanges();

      return;
    }

    this.nodeMoved.emit({

      dragged: this.draggedNode,

      target

    });

    this.cdr.detectChanges();

    this.draggedNode = null;

    this.dragOverNode = null;

    this.cdr.detectChanges();
  }

  onDragEnd(): void {

    this.draggedNode = null;

    this.dragOverNode = null;

    this.cdr.detectChanges();
  }

  trackByNode(
    index: number,
    node: TreeNode
  ): string {

    return node.path;
  }
}
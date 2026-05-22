import { Injectable } from '@angular/core';

import { TreeNode }
from '../models/tree-node.model';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  async loadTree(
    path: string
  ): Promise<TreeNode[]> {

    console.log(
      'LOAD_TREE',
      path
    );

    return window.electronAPI.invoke(

      'read-directory',

      path
    );
  }

  async loadFolder(
    path: string
  ): Promise<TreeNode[]> {

    console.log(
      'LOAD_FOLDER',
      path
    );

    return window.electronAPI.invoke(

      'read-directory',

      path
    );
  }

  async loadTreeRecursive(
    path: string
  ): Promise<TreeNode[]> {

    console.log(
      'LOAD_RECURSIVE',
      path
    );

    const nodes =
      await this.loadFolder(path);

    console.log(
      'FOUND_NODES',
      nodes
    );

    for (const node of nodes) {

      console.log(
        'CHECK_NODE',
        node
      );

      if (
        node.type === 'folder'
      ) {

        console.log(
          'ENTER_FOLDER',
          node.path
        );

        node.children =
          await this.loadTreeRecursive(
            node.path
          );

        node.loaded = true;

        node.expanded = false;

        console.log(
          'FOLDER_CHILDREN',
          node.children
        );
      }
    }

    return nodes;
  }

  async readFile(
    path: string
  ): Promise<string> {

    console.log(
      'READ_FILE_SERVICE',
      path
    );

    return window.electronAPI.invoke(

      'read-file',

      path
    );
  }

  async saveFile(

    path: string,

    content: string

  ): Promise<void> {

    console.log(
      'SAVE_FILE_SERVICE',
      path
    );

    await window.electronAPI.invoke(

      'write-file',

      {
        path,
        content
      }
    );
  }

  async createFolder(
    path: string
  ): Promise<void> {

    console.log(
      'CREATE_FOLDER_SERVICE',
      path
    );

    await window.electronAPI.invoke(

      'create-folder',

      path
    );
  }

  async createFile(
    path: string
  ): Promise<void> {

    console.log(
      'CREATE_FILE_SERVICE',
      path
    );

    await window.electronAPI.invoke(

      'create-file',

      path
    );
  }

  async deletePath(
    path: string
  ): Promise<void> {

    console.log(
      'DELETE_PATH_SERVICE',
      path
    );

    await window.electronAPI.invoke(

      'delete-path',

      path
    );
  }

  async movePath(

    oldPath: string,

    newPath: string

  ): Promise<void> {

    console.log(
      'MOVE_PATH_SERVICE',
      {
        oldPath,
        newPath
      }
    );

    await window.electronAPI.invoke(

      'move-path',

      {
        oldPath,
        newPath
      }
    );
  }
}
export interface TreeNode {

  name: string;

  path: string;

  type: 'file' | 'folder';

  expanded?: boolean;

  loaded?: boolean;

  children?: TreeNode[];
}
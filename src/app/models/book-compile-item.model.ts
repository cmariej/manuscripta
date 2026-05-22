export type CompileSection =
  | 'frontmatter'
  | 'middlematter'
  | 'backmatter';

export type CompileItemType =
  | 'chapter'
  | 'frontmatter'
  | 'backmatter'
  | 'part'
  | 'toc'
  | 'blank';

export interface BookCompileItem {
  id: string;

  title: string;

  section: CompileSection;

  order: number;

  level: number;

  enabled: boolean;

  path?: string;

  content?: string;

  type?: CompileItemType;

  startsOnRightPage?: boolean;

  includeInToc?: boolean;
}
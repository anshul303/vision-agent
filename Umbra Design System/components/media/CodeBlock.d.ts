/** Mono code surface for snippets in docs, marketing panels and product screenshots. */
export interface CodeBlockProps {
  code: string;
  /** Shown in the header strip; falls back to `language` */
  filename?: string;
  language?: string;
  copyable?: boolean;
  className?: string;
}
export declare function CodeBlock(props: CodeBlockProps): JSX.Element;

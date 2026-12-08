/** Lucide icon wrapper — the system's only icon source (1.5px stroke, 24px grid). */
export interface IconProps {
  /** kebab-case Lucide icon name, e.g. "arrow-right", "sparkles", "git-branch" */
  name: string;
  /** px box; 12/14/16 are the sanctioned UI sizes, 20+ for feature marks */
  size?: number;
  /** Override the fill; defaults to currentColor */
  strokeColor?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Icon(props: IconProps): JSX.Element;

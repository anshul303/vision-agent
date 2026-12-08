/** Square icon-only control for toolbars, panel headers and composer chrome. */
export interface IconButtonProps {
  /** Lucide icon name */
  icon: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline' | 'accent';
  /** Accessible label; also the tooltip title */
  label: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;

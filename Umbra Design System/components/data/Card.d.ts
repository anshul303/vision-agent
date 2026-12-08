/**
 * Surface-1 panel with a hairline border and a 1px top edge highlight — the system's container.
 */
export interface CardProps {
  /** default = surface-1/12px · featured = surface-2 lift · screenshot = 16px radius for product captures */
  variant?: 'default' | 'featured' | 'screenshot';
  /** Mono uppercase label above the title */
  eyebrow?: string;
  title?: React.ReactNode;
  /** Adds hover lift to surface-2 */
  interactive?: boolean;
  /** Removes padding and clips children — for cards wrapping full-bleed media or tables */
  flush?: boolean;
  children?: React.ReactNode;
  className?: string;
}
export declare function Card(props: CardProps): JSX.Element;

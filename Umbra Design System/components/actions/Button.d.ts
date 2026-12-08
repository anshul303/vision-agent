/**
 * The Umbra button. Indigo primary is the only chromatic fill in the system — one per view.
 */
export interface ButtonProps {
  /** primary = indigo CTA; secondary = charcoal + hairline; tertiary = bare text; inverse = white pill-less CTA; danger = destructive */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'danger';
  /** sm 28px · md 32px · lg 40px */
  size?: 'sm' | 'md' | 'lg';
  /** Lucide icon name rendered before the label */
  icon?: string;
  /** Lucide icon name rendered after the label */
  iconEnd?: string;
  block?: boolean;
  /** Render as an anchor or other element */
  as?: 'button' | 'a';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  className?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;

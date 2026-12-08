/** Circular avatar; falls back to initials when no image is supplied. */
export interface AvatarProps {
  name?: string;
  src?: string;
  /** px diameter — 24 in dense rows, 32 default, 40 in testimonials */
  size?: number;
  variant?: 'default' | 'accent';
  className?: string;
}
export declare function Avatar(props: AvatarProps): JSX.Element;

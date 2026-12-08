/** Modal on a near-black scrim; surface-2 panel, strong hairline, level-3 shadow. */
export interface DialogProps {
  open?: boolean;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons, right-aligned above a hairline rule */
  footer?: React.ReactNode;
  onClose?: () => void;
  children?: React.ReactNode;
  className?: string;
}
export declare function Dialog(props: DialogProps): JSX.Element;

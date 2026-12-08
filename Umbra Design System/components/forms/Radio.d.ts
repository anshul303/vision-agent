/** Single-choice radio; same 16px box as Checkbox but full-round. */
export interface RadioProps {
  label?: React.ReactNode;
  name: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}
export declare function Radio(props: RadioProps): JSX.Element;

/** Text field (single or multiline) with label, hint and error slots. */
export interface InputProps {
  label?: string;
  hint?: string;
  /** Error message; also turns the border red and sets aria-invalid */
  error?: string;
  multiline?: boolean;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  type?: string;
  disabled?: boolean;
  rows?: number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}
export declare function Input(props: InputProps): JSX.Element;

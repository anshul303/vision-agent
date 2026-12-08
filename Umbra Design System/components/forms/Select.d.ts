/** Native select styled to match Input, with a hairline chevron. */
export interface SelectProps {
  label?: string;
  hint?: string;
  options: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}
export declare function Select(props: SelectProps): JSX.Element;

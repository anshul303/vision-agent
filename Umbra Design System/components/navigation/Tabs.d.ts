/** Tab strip — pill (segmented, on canvas) or underline (section nav). */
export interface TabsProps {
  items: Array<string | { value: string; label: React.ReactNode }>;
  value?: string;
  onChange?: (value: string) => void;
  /** pill = surface-2 lift on the selected tab · underline = indigo 1px rule */
  variant?: 'pill' | 'underline';
  className?: string;
}
export declare function Tabs(props: TabsProps): JSX.Element;

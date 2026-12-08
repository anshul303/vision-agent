/** Squared 6px chip for metadata, filters and model/ID tokens. */
export interface TagProps {
  /** Set mono type for IDs, hashes and model names */
  mono?: boolean;
  /** Renders a remove affordance */
  onRemove?: () => void;
  children?: React.ReactNode;
  className?: string;
}
export declare function Tag(props: TagProps): JSX.Element;

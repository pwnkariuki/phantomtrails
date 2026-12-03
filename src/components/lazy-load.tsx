import { cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

type LazyLoadProps = {
  children: ReactNode;
  height?: number | string;
  offset?: number | number[];
  once?: boolean;
  placeholder?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export default function LazyLoad({ children, className, style }: LazyLoadProps) {
  const child = isValidElement(children)
    ? cloneElement(
        children as ReactElement<{ loading?: "lazy" | "eager"; decoding?: "async" | "sync" | "auto" }>,
        { loading: "lazy", decoding: "async" },
      )
    : children;

  return (
    <div className={className} style={style}>
      {child}
    </div>
  );
}

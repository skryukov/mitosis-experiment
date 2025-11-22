import * as React from "react";

// components/Grid.lite.tsx

export interface GridProps {
  children: any;
  // Maps to .columns-* classes
  columns?: "2" | "3" | "1/2-1" | "1";
  // Maps to .gap-* classes
  gap?: "l" | "xl" | "none";
  className?: string;
}

function Grid(props: GridProps) {
  function classes() {
    const colClass = props.columns ? `columns-${props.columns}` : "";
    const gapClass = props.gap ? `gap-${props.gap}` : "";
    return `grid ${colClass} ${gapClass} ${props.className || ""}`;
  }

  return <div className={classes()}>{props.children}</div>;
}

export default Grid;

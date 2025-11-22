import * as React from "react";

export interface HeadingProps {
  children?: any;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  color?: "accent" | "default";
  noMargin?: boolean;
  align?: "center";
}

function Heading(props: HeadingProps) {
  function classes() {
    const color = props.color === "accent" ? "color-accent" : "";
    const margin = props.noMargin ? "no-top-margin" : "";
    const balanced = props.level === 1 ? "balanced" : ""; // h1 usually has balanced

    return `${color} ${margin} ${balanced} ${props.className || ""}`;
  }

  return (
    <>
      {props.level === 1 ? (
        <h1 className={classes()}>{props.children}</h1>
      ) : null}
      {!props.level || props.level === 2 ? (
        <h2 className={classes()}>{props.children}</h2>
      ) : null}
      {props.level === 3 ? (
        <h3 className={classes()}>{props.children}</h3>
      ) : null}
      {props.level === 4 ? (
        <h4 className={classes()}>{props.children}</h4>
      ) : null}
    </>
  );
}

export default Heading;

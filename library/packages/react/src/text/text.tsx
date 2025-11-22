import * as React from "react";

export interface TextProps {
  children?: any;
  size?: "s" | "m" | "l";
  variant?: "secondary" | "default";
  weight?: "bold" | "regular";
  align?: "center" | "left" | "right";
  className?: string;
}

function Text(props: TextProps) {
  function classes() {
    const size = props.size || "m";
    const variant = props.variant === "secondary" ? "secondary" : "";
    const weight = props.weight === "bold" ? "bold" : "";
    let align = "";
    if (props.align === "center") align = "text-centered";
    // 'balanced' is a common utility in this theme for text
    const balanced = "balanced";
    return `paragraph ${size} ${variant} ${weight} ${align} ${balanced} ${
      props.className || ""
    }`;
  }

  return <p className={classes()}>{props.children}</p>;
}

export default Text;

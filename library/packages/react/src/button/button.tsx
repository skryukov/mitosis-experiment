"use client";
import * as React from "react";

export interface ButtonProps {
  children?: any;
  href?: string;
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
  size?: "compact" | "normal";
  className?: string;
  onClick?: (event: any) => void;
  type?: "button" | "submit" | "reset";
  // For aria-labels or data attributes
  attributes?: any;
}

function Button(props: ButtonProps) {
  function classes() {
    return `button ${props.variant || "primary"} ${
      props.size === "compact" ? "compact" : ""
    } ${props.className || ""}`;
  }

  return (
    <>
      {props.href ? (
        <a href={props.href} className={classes()} {...props.attributes}>
          {props.children}
        </a>
      ) : null}
      {!props.href ? (
        <button
          type={props.type || "button"}
          className={classes()}
          onClick={(event) => props.onClick?.(event)}
          {...props.attributes}
        >
          {props.children}
        </button>
      ) : null}
    </>
  );
}

export default Button;

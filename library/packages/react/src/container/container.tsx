import * as React from "react";

// components/Container.lite.tsx
export interface ContainerProps {
  children: any;
  size?: "wide" | "standard"; // 'wide' maps to .image-wide
  className?: string;
}

function Container(props: ContainerProps) {
  return (
    <div
      className={`${props.size === "wide" ? "image-wide" : ""} ${
        props.className || ""
      }`}
    >
      {props.children}
    </div>
  );
}

export default Container;

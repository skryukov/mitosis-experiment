import * as React from "react";

export interface EyebrowProps {
  children: any;
  href?: string;
  className?: string;
}

function Eyebrow(props: EyebrowProps) {
  return (
    <a href={props.href || "#"} className={`eyebrow ${props.className || ""}`}>
      {props.children}
    </a>
  );
}

export default Eyebrow;

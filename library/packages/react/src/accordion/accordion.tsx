import * as React from "react";

// components/Accordion.lite.tsx
export interface AccordionProps {
  children: any;
  className?: string;
}

function Accordion(props: AccordionProps) {
  return (
    <div className={`accordion-container ${props.className || ""}`}>
      {props.children}
    </div>
  );
}

export default Accordion;

import * as React from "react";

// components/AccordionItem.lite.tsx

export interface AccordionItemProps {
  title: string;
  children: any;
  // The 'name' attribute groups items; opening one closes others with the same name.
  groupName?: string;
  isOpen?: boolean;
  className?: string;
}

function AccordionItem(props: AccordionItemProps) {
  return (
    <details
      className={`accordion-item ${props.className || ""}`}
      name={props.groupName || "faq"}
      open={props.isOpen}
    >
      <summary className="accordion-toggle">
        <p className="paragraph m bold">{props.title}</p>
        <span className="accordion-chevron fa-solid fa-chevron-down" />
      </summary>
      <div className="accordion-content">{props.children}</div>
    </details>
  );
}

export default AccordionItem;

import * as React from "react";

// components/Section.lite.tsx
export interface SectionProps {
  children: any;
  variant?: "promo-cta" | "default";
  className?: string;
  id?: string;
}

function Section(props: SectionProps) {
  return (
    <section
      id={props.id}
      className={`${props.variant === "promo-cta" ? "promo-cta" : ""} ${
        props.className || ""
      }`}
    >
      {props.children}
    </section>
  );
}

export default Section;

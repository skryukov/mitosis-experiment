import * as React from "react";

// components/IconCard.lite.tsx

export interface IconCardProps {
  iconClass: string; // e.g. "fa-regular fa-gem"
  title: string;
  description: string;
  layout?: "horizontal" | "vertical"; // The template uses .horizontal
  className?: string;
}

function IconCard(props: IconCardProps) {
  return (
    <div
      className={`card-with-icon ${
        props.layout === "horizontal" ? "horizontal" : ""
      } ${props.className || ""}`}
    >
      <div className={`${props.iconClass} icon xl color-accent`} />
      <div className="feature-heading">
        <p className="paragraph m bold">{props.title}</p>
        <p className="paragraph m secondary">{props.description}</p>
      </div>
    </div>
  );
}

export default IconCard;

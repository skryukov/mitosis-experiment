import * as React from "react";

export interface FeatureCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  // To support different heading levels if needed, defaulting to h3 per template
  headingLevel?: "h2" | "h3";
}

import { Placeholder } from "../index";

function FeatureCard(props: FeatureCardProps) {
  return (
    <div className={`feature-card ${props.className || ""}`}>
      <div className="feature-heading">
        <h3 className="color-accent no-top-margin">{props.title}</h3>
        {props.description ? (
          <p className="paragraph m secondary">{props.description}</p>
        ) : null}
      </div>
      {props.imageSrc ? (
        <img
          loading="lazy"
          width="100%"
          src={props.imageSrc}
          alt={props.imageAlt || props.title}
        />
      ) : (
        <>
          <Placeholder width="100%" height="250px" />
        </>
      )}
    </div>
  );
}

export default FeatureCard;

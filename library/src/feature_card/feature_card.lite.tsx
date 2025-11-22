import { Show } from '@builder.io/mitosis';
import {Placeholder} from "../index";

export interface FeatureCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  // To support different heading levels if needed, defaulting to h3 per template
  headingLevel?: 'h2' | 'h3';
}

export default function FeatureCard(props: FeatureCardProps) {
  return (
    <div class={`feature-card ${props.className || ''}`}>
      <div class="feature-heading">
        <h3 class="color-accent no-top-margin">
          {props.title}
        </h3>
        <Show when={props.description}>
          <p class="paragraph m secondary">
            {props.description}
          </p>
        </Show>
      </div>

      <Show when={props.imageSrc} else={<Placeholder width="100%" height="250px"/>}>
        <img
          src={props.imageSrc}
          loading="lazy"
          width="100%"
          alt={props.imageAlt || props.title}
        />
      </Show>
    </div>
  );
}

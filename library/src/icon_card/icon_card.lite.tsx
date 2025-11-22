// components/IconCard.lite.tsx
import { Show } from '@builder.io/mitosis';

export interface IconCardProps {
  iconClass: string; // e.g. "fa-regular fa-gem"
  title: string;
  description: string;
  layout?: 'horizontal' | 'vertical'; // The template uses .horizontal
  className?: string;
}

export default function IconCard(props: IconCardProps) {
  return (
    <div class={`card-with-icon ${props.layout === 'horizontal' ? 'horizontal' : ''} ${props.className || ''}`}>
      <div class={`${props.iconClass} icon xl color-accent`}></div>
      <div class="feature-heading">
        <p class="paragraph m bold">{props.title}</p>
        <p class="paragraph m secondary">
          {props.description}
        </p>
      </div>
    </div>
  );
}

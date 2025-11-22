// components/Section.lite.tsx
export interface SectionProps {
  children: any;
  variant?: 'promo-cta' | 'default';
  className?: string;
  id?: string;
}

export default function Section(props: SectionProps) {
  return (
    <section
      id={props.id}
      class={`${props.variant === 'promo-cta' ? 'promo-cta' : ''} ${props.className || ''}`}
    >
      {props.children}
    </section>
  );
}

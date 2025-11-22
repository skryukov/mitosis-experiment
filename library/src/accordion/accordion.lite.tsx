// components/Accordion.lite.tsx
export interface AccordionProps {
  children: any;
  className?: string;
}

export default function Accordion(props: AccordionProps) {
  return (
    <div class={`accordion-container ${props.className || ''}`}>
      {props.children}
    </div>
  );
}

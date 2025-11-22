// components/AccordionItem.lite.tsx
import { Show } from '@builder.io/mitosis';

export interface AccordionItemProps {
  title: string;
  children: any;
  // The 'name' attribute groups items; opening one closes others with the same name.
  groupName?: string;
  isOpen?: boolean;
  className?: string;
}

export default function AccordionItem(props: AccordionItemProps) {
  return (
    <details
      class={`accordion-item ${props.className || ''}`}
      name={props.groupName || 'faq'}
      open={props.isOpen}
    >
      <summary class="accordion-toggle">
        <p class="paragraph m bold">{props.title}</p>
        <span class="accordion-chevron fa-solid fa-chevron-down"></span>
      </summary>
      <div class="accordion-content">
        {props.children}
      </div>
    </details>
  );
}

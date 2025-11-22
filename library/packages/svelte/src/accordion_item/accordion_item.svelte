<script context="module" lang="ts">
  // components/AccordionItem.lite.tsx

  export interface AccordionItemProps {
    title: string;
    children: any;
    // The 'name' attribute groups items; opening one closes others with the same name.
    groupName?: string;
    isOpen?: boolean;
    className?: string;
  }
</script>

<script lang="ts">
  export let className: AccordionItemProps["className"] = undefined;
  export let groupName: AccordionItemProps["groupName"] = undefined;
  export let isOpen: AccordionItemProps["isOpen"] = undefined;
  export let title: AccordionItemProps["title"];
</script>

<details
  class={`accordion-item ${className || ""}`}
  name={groupName || "faq"}
  open={isOpen}
>
  <summary class="accordion-toggle"
    ><p class="paragraph m bold">{title}</p>
    <span class="accordion-chevron fa-solid fa-chevron-down" /></summary
  >
  <div class="accordion-content"><slot /></div>
</details>
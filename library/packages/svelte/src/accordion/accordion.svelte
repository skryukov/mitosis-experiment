<script context="module" lang="ts">
  // components/Accordion.lite.tsx
  export interface AccordionProps {
    children: any;
    className?: string;
  }
</script>

<script lang="ts">
  export let className: AccordionProps["className"] = undefined;
</script>

<div class={`accordion-container ${className || ""}`}><slot /></div>
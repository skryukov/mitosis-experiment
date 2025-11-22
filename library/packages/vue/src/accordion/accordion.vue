<template>
  <div :class="`accordion-container ${className || ''}`"><slot /></div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/Accordion.lite.tsx
export interface AccordionProps {
  children: any;
  className?: string;
}

export default defineComponent({
  name: "accordion",

  props: ["className"],
});
</script>
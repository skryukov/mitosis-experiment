<template>
  <details
    :class="`accordion-item ${className || ''}`"
    :name="groupName || 'faq'"
    :open="isOpen"
  >
    <summary class="accordion-toggle">
      <p class="paragraph m bold">{{ title }}</p>
      <span class="accordion-chevron fa-solid fa-chevron-down"></span>
    </summary>
    <div class="accordion-content"><slot /></div>
  </details>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/AccordionItem.lite.tsx

export interface AccordionItemProps {
  title: string;
  children: any;
  // The 'name' attribute groups items; opening one closes others with the same name.
  groupName?: string;
  isOpen?: boolean;
  className?: string;
}

export default defineComponent({
  name: "accordion-item",

  props: ["className", "groupName", "isOpen", "title"],
});
</script>
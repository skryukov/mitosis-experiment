<template>
  <div
    :class="`card-with-icon ${layout === 'horizontal' ? 'horizontal' : ''} ${
      className || ''
    }`"
  >
    <div :class="`${iconClass} icon xl color-accent`"></div>
    <div class="feature-heading">
      <p class="paragraph m bold">{{ title }}</p>
      <p class="paragraph m secondary">{{ description }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/IconCard.lite.tsx

export interface IconCardProps {
  iconClass: string; // e.g. "fa-regular fa-gem"
  title: string;
  description: string;
  layout?: "horizontal" | "vertical"; // The template uses .horizontal
  className?: string;
}

export default defineComponent({
  name: "icon-card",

  props: ["layout", "className", "iconClass", "title", "description"],
});
</script>
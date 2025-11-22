<template>
  <section
    :id="id"
    :class="`${variant === 'promo-cta' ? 'promo-cta' : ''} ${className || ''}`"
  >
    <slot />
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/Section.lite.tsx
export interface SectionProps {
  children: any;
  variant?: "promo-cta" | "default";
  className?: string;
  id?: string;
}

export default defineComponent({
  name: "section",

  props: ["id", "variant", "className"],
});
</script>
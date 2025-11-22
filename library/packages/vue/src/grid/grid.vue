<template>
  <div :class="classes"><slot /></div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/Grid.lite.tsx

export interface GridProps {
  children: any;
  // Maps to .columns-* classes
  columns?: "2" | "3" | "1/2-1" | "1";
  // Maps to .gap-* classes
  gap?: "l" | "xl" | "none";
  className?: string;
}

export default defineComponent({
  name: "grid",

  props: ["columns", "gap", "className"],

  computed: {
    classes() {
      const colClass = this.columns ? `columns-${this.columns}` : "";
      const gapClass = this.gap ? `gap-${this.gap}` : "";
      return `grid ${colClass} ${gapClass} ${this.className || ""}`;
    },
  },
});
</script>
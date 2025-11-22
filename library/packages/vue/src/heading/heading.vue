<template>
  <template v-if="level === 1">
    <h1 :class="classes"><slot /></h1>
  </template>

  <template v-if="!level || level === 2">
    <h2 :class="classes"><slot /></h2>
  </template>

  <template v-if="level === 3">
    <h3 :class="classes"><slot /></h3>
  </template>

  <template v-if="level === 4">
    <h4 :class="classes"><slot /></h4>
  </template>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface HeadingProps {
  children?: any;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  color?: "accent" | "default";
  noMargin?: boolean;
  align?: "center";
}

export default defineComponent({
  name: "heading",

  props: ["color", "noMargin", "level", "className"],

  computed: {
    classes() {
      const color = this.color === "accent" ? "color-accent" : "";
      const margin = this.noMargin ? "no-top-margin" : "";
      const balanced = this.level === 1 ? "balanced" : ""; // h1 usually has balanced

      return `${color} ${margin} ${balanced} ${this.className || ""}`;
    },
  },
});
</script>
<template>
  <p :class="classes"><slot /></p>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface TextProps {
  children?: any;
  size?: "s" | "m" | "l";
  variant?: "secondary" | "default";
  weight?: "bold" | "regular";
  align?: "center" | "left" | "right";
  className?: string;
}

export default defineComponent({
  name: "text",

  props: ["size", "variant", "weight", "align", "className"],

  computed: {
    classes() {
      const size = this.size || "m";
      const variant = this.variant === "secondary" ? "secondary" : "";
      const weight = this.weight === "bold" ? "bold" : "";
      let align = "";
      if (this.align === "center") align = "text-centered";
      // 'balanced' is a common utility in this theme for text
      const balanced = "balanced";
      return `paragraph ${size} ${variant} ${weight} ${align} ${balanced} ${
        this.className || ""
      }`;
    },
  },
});
</script>
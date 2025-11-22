<template>
  <div :class="`page-shell ${themeClass} ${className || ''}`">
    <div class="background-gradient"></div>
    <div class="page-container"><slot /></div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface PageShellProps {
  children: any;
  theme?: "light" | "dark"; // Corresponds to .theme-light / .theme-dark
  className?: string;
}

export default defineComponent({
  name: "page-shell",

  props: ["theme", "className"],

  computed: {
    themeClass() {
      return this.theme === "dark" ? "theme-dark" : "theme-light";
    },
  },
});
</script>
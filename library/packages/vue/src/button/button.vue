<template>
  <template v-if="href">
    <a :href="href" :class="classes" v-bind="attributes"><slot /></a>
  </template>

  <template v-if="!href">
    <button
      :type="type || 'button'"
      :class="classes"
      @click="async (event) => onClick?.(event)"
      v-bind="attributes"
    >
      <slot />
    </button>
  </template>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface ButtonProps {
  children?: any;
  href?: string;
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
  size?: "compact" | "normal";
  className?: string;
  onClick?: (event: any) => void;
  type?: "button" | "submit" | "reset";
  // For aria-labels or data attributes
  attributes?: any;
}

export default defineComponent({
  name: "button",

  props: [
    "variant",
    "size",
    "className",
    "href",
    "attributes",
    "type",
    "onClick",
  ],

  computed: {
    classes() {
      return `button ${this.variant || "primary"} ${
        this.size === "compact" ? "compact" : ""
      } ${this.className || ""}`;
    },
  },
});
</script>
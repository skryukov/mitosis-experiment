<template>
  <div :class="`${size === 'wide' ? 'image-wide' : ''} ${className || ''}`">
    <slot />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/Container.lite.tsx
export interface ContainerProps {
  children: any;
  size?: "wide" | "standard"; // 'wide' maps to .image-wide
  className?: string;
}

export default defineComponent({
  name: "container",

  props: ["size", "className"],
});
</script>
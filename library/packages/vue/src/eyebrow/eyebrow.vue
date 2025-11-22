<template>
  <a :href="href || '#'" :class="`eyebrow ${className || ''}`"><slot /></a>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface EyebrowProps {
  children: any;
  href?: string;
  className?: string;
}

export default defineComponent({
  name: "eyebrow",

  props: ["href", "className"],
});
</script>
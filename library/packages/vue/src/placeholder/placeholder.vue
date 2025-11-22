<template>
  <div
    :style="{
      width: width || '100%',
      height: height || '100px',
      backgroundColor: '#e2e2e2',
      border: '1px dashed #999',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#666',
      fontSize: '0.875rem',
      fontWeight: '500',
    }"
  >
    {{ text || "Image" }}
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export interface PlaceholderProps {
  width?: string;
  height?: string;
  text?: string;
}

export default defineComponent({
  name: "placeholder",

  props: ["width", "height", "text"],
});
</script>
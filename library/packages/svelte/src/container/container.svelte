<script context="module" lang="ts">
  // components/Container.lite.tsx
  export interface ContainerProps {
    children: any;
    size?: "wide" | "standard"; // 'wide' maps to .image-wide
    className?: string;
  }
</script>

<script lang="ts">
  export let size: ContainerProps["size"] = undefined;
  export let className: ContainerProps["className"] = undefined;
</script>

<div class={`${size === "wide" ? "image-wide" : ""} ${className || ""}`}>
  <slot />
</div>
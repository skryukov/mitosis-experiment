<script context="module" lang="ts">
  export interface EyebrowProps {
    children: any;
    href?: string;
    className?: string;
  }
</script>

<script lang="ts">
  export let href: EyebrowProps["href"] = undefined;
  export let className: EyebrowProps["className"] = undefined;
</script>

<a href={href || "#"} class={`eyebrow ${className || ""}`}><slot /></a>
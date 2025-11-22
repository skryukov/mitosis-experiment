<script context="module" lang="ts">
  // components/Grid.lite.tsx

  export interface GridProps {
    children: any;
    // Maps to .columns-* classes
    columns?: "2" | "3" | "1/2-1" | "1";
    // Maps to .gap-* classes
    gap?: "l" | "xl" | "none";
    className?: string;
  }
</script>

<script lang="ts">
  export let columns: GridProps["columns"] = undefined;
  export let gap: GridProps["gap"] = undefined;
  export let className: GridProps["className"] = undefined;

  $: classes = () => {
    const colClass = columns ? `columns-${columns}` : "";
    const gapClass = gap ? `gap-${gap}` : "";
    return `grid ${colClass} ${gapClass} ${className || ""}`;
  };
</script>

<div class={classes()}><slot /></div>
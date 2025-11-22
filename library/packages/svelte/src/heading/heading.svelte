<script context="module" lang="ts">
  export interface HeadingProps {
    children?: any;
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    className?: string;
    color?: "accent" | "default";
    noMargin?: boolean;
    align?: "center";
  }
</script>

<script lang="ts">
  export let color: HeadingProps["color"] = undefined;
  export let noMargin: HeadingProps["noMargin"] = undefined;
  export let level: HeadingProps["level"] = undefined;
  export let className: HeadingProps["className"] = undefined;

  $: classes = () => {
    const color = color === "accent" ? "color-accent" : "";
    const margin = noMargin ? "no-top-margin" : "";
    const balanced = level === 1 ? "balanced" : ""; // h1 usually has balanced

    return `${color} ${margin} ${balanced} ${className || ""}`;
  };
</script>

{#if level === 1}
  <h1 class={classes()}><slot /></h1>
{/if}

{#if !level || level === 2}
  <h2 class={classes()}><slot /></h2>
{/if}

{#if level === 3}
  <h3 class={classes()}><slot /></h3>
{/if}

{#if level === 4}
  <h4 class={classes()}><slot /></h4>
{/if}
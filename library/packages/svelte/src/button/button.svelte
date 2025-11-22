<script context="module" lang="ts">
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
</script>

<script lang="ts">
  export let variant: ButtonProps["variant"] = undefined;
  export let size: ButtonProps["size"] = undefined;
  export let className: ButtonProps["className"] = undefined;
  export let href: ButtonProps["href"] = undefined;
  export let attributes: ButtonProps["attributes"] = undefined;

  export let type: ButtonProps["type"] = undefined;
  export let onClick: ButtonProps["onClick"] = undefined;

  $: classes = () => {
    return `button ${variant || "primary"} ${
      size === "compact" ? "compact" : ""
    } ${className || ""}`;
  };
</script>

{#if href}
  <a {href} class={classes()} {...attributes}><slot /></a>
{/if}

{#if !href}
  <button
    type={type || "button"}
    class={classes()}
    on:click={(event) => {
      onClick?.(event);
    }}
    {...attributes}><slot /></button
  >
{/if}
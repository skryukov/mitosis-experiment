<script context="module" lang="ts">
  export interface TextProps {
    children?: any;
    size?: "s" | "m" | "l";
    variant?: "secondary" | "default";
    weight?: "bold" | "regular";
    align?: "center" | "left" | "right";
    className?: string;
  }
</script>

<script lang="ts">
  export let size: TextProps["size"] = undefined;
  export let variant: TextProps["variant"] = undefined;
  export let weight: TextProps["weight"] = undefined;
  export let align: TextProps["align"] = undefined;
  export let className: TextProps["className"] = undefined;

  $: classes = () => {
    const size = size || "m";
    const variant = variant === "secondary" ? "secondary" : "";
    const weight = weight === "bold" ? "bold" : "";
    let align = "";
    if (align === "center") align = "text-centered";
    // 'balanced' is a common utility in this theme for text
    const balanced = "balanced";
    return `paragraph ${size} ${variant} ${weight} ${align} ${balanced} ${
      className || ""
    }`;
  };
</script>

<p class={classes()}><slot /></p>
<script context="module" lang="ts">
  export interface PageShellProps {
    children: any;
    theme?: "light" | "dark"; // Corresponds to .theme-light / .theme-dark
    className?: string;
  }
</script>

<script lang="ts">
  export let theme: PageShellProps["theme"] = undefined;
  export let className: PageShellProps["className"] = undefined;

  $: themeClass = () => {
    return theme === "dark" ? "theme-dark" : "theme-light";
  };
</script>

<div class={`page-shell ${themeClass()} ${className || ""}`}>
  <div class="background-gradient" />
  <div class="page-container"><slot /></div>
</div>
<script context="module" lang="ts">
  // components/IconCard.lite.tsx

  export interface IconCardProps {
    iconClass: string; // e.g. "fa-regular fa-gem"
    title: string;
    description: string;
    layout?: "horizontal" | "vertical"; // The template uses .horizontal
    className?: string;
  }
</script>

<script lang="ts">
  export let layout: IconCardProps["layout"] = undefined;
  export let className: IconCardProps["className"] = undefined;
  export let iconClass: IconCardProps["iconClass"];
  export let title: IconCardProps["title"];
  export let description: IconCardProps["description"];
</script>

<div
  class={`card-with-icon ${layout === "horizontal" ? "horizontal" : ""} ${
    className || ""
  }`}
>
  <div class={`${iconClass} icon xl color-accent`} />
  <div class="feature-heading">
    <p class="paragraph m bold">{title}</p>
    <p class="paragraph m secondary">{description}</p>
  </div>
</div>
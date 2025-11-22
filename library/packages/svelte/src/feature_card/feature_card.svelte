<script context="module" lang="ts">
  export interface FeatureCardProps {
    title: string;
    description?: string;
    imageSrc?: string;
    imageAlt?: string;
    className?: string;
    // To support different heading levels if needed, defaulting to h3 per template
    headingLevel?: "h2" | "h3";
  }
</script>

<script lang="ts">
  import { Placeholder } from "../index";

  export let className: FeatureCardProps["className"] = undefined;
  export let title: FeatureCardProps["title"];
  export let description: FeatureCardProps["description"] = undefined;
  export let imageSrc: FeatureCardProps["imageSrc"] = undefined;
  export let imageAlt: FeatureCardProps["imageAlt"] = undefined;
</script>

<div class={`feature-card ${className || ""}`}>
  <div class="feature-heading">
    <h3 class="color-accent no-top-margin">{title}</h3>
    {#if description}
      <p class="paragraph m secondary">{description}</p>
    {/if}
  </div>
  {#if imageSrc}
    <img loading="lazy" width="100%" src={imageSrc} alt={imageAlt || title} />
  {:else}
    <Placeholder width="100%" height="250px" />
  {/if}
</div>
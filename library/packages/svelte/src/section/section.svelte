<script context="module" lang="ts">
  // components/Section.lite.tsx
  export interface SectionProps {
    children: any;
    variant?: "promo-cta" | "default";
    className?: string;
    id?: string;
  }
</script>

<script lang="ts">
  export let id: SectionProps["id"] = undefined;
  export let variant: SectionProps["variant"] = undefined;
  export let className: SectionProps["className"] = undefined;
</script>

<section
  {id}
  class={`${variant === "promo-cta" ? "promo-cta" : ""} ${className || ""}`}
>
  <slot />
</section>
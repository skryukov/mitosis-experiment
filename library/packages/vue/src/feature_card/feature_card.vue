<template>
  <div :class="`feature-card ${className || ''}`">
    <div class="feature-heading">
      <h3 class="color-accent no-top-margin">{{ title }}</h3>
      <template v-if="description">
        <p class="paragraph m secondary">{{ description }}</p>
      </template>
    </div>
    <template v-if="imageSrc">
      <img
        loading="lazy"
        width="100%"
        :src="imageSrc"
        :alt="imageAlt || title"
      />
    </template>

    <template v-else>
      <Placeholder width="100%" height="250px"></Placeholder>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { Placeholder } from "../index";

export interface FeatureCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  // To support different heading levels if needed, defaulting to h3 per template
  headingLevel?: "h2" | "h3";
}

export default defineComponent({
  name: "feature-card",
  components: { Placeholder: Placeholder },
  props: ["className", "title", "description", "imageSrc", "imageAlt"],
});
</script>
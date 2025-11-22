<template>
  <footer :class="`footer ${className || ''}`">
    <div class="footer-menu">
      <div>
        <template v-if="copyright">
          {{ copyright }}
        </template>
      </div>
      <div>
        <div class="link-list">{{ linksColumn }}</div>
      </div>
      <div>
        <div class="link-list">{{ socialsColumn }}</div>
      </div>
    </div>
    <template v-if="legalLinks">
      <div class="link-list-horizontal">{{ legalLinks }}</div>
    </template>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from "vue";

// components/Footer.lite.tsx

export interface FooterProps {
  copyright?: any; // Slot for the "© 2025..." text
  linksColumn?: any; // Slot for the middle column (Pricing, Docs, etc.)
  socialsColumn?: any; // Slot for the right column (GitHub, X, etc.)
  legalLinks?: any; // Slot for the bottom row (Privacy, Terms)
  className?: string;
}

export default defineComponent({
  name: "footer",

  props: [
    "className",
    "copyright",
    "linksColumn",
    "socialsColumn",
    "legalLinks",
  ],
});
</script>
<template>
  <header :class="`nav-container ${className || ''}`">
    <template v-if="logo">
      {{ logo }}
    </template>

    <template v-else>
      <Placeholder width="132px" height="28px" text="Logo"></Placeholder>
    </template>
    <nav role="navigation" :class="navClasses" :data-navigation="true">
      {{ links }}
      <div class="button-group stacked margin-top-l mobile-only">
        {{ actions }}
      </div>
    </nav>
    <div class="button-group">
      <div class="hide-on-mobile">{{ actions }}</div>
      <button
        class="button ghost compact nav-hamburger"
        aria-label="Show menu"
        @click="async (event) => toggleMenu()"
      >
        <span class="fa-solid fa-bars icon m"></span>
      </button>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { Placeholder } from "../index";

// components/Navbar.lite.tsx

export interface NavbarProps {
  logo?: any; // Slot for the logo image/svg
  links?: any; // Slot for nav links
  actions?: any; // Slot for right-side buttons (Sign In/Up)
  className?: string;
}

export default defineComponent({
  name: "navbar",
  components: { Placeholder: Placeholder },
  props: ["className", "logo", "links", "actions"],

  data() {
    return { isMobileMenuOpen: false };
  },

  computed: {
    navClasses() {
      return `nav-menu ${this.isMobileMenuOpen ? "open" : ""}`;
    },
  },

  methods: {
    toggleMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
  },
});
</script>
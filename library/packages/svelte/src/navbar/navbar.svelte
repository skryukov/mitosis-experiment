<script context="module" lang="ts">
  // components/Navbar.lite.tsx

  export interface NavbarProps {
    logo?: any; // Slot for the logo image/svg
    links?: any; // Slot for nav links
    actions?: any; // Slot for right-side buttons (Sign In/Up)
    className?: string;
  }
</script>

<script lang="ts">
  import { Placeholder } from "../index";

  export let className: NavbarProps["className"] = undefined;
  export let logo: NavbarProps["logo"] = undefined;
  export let links: NavbarProps["links"] = undefined;
  export let actions: NavbarProps["actions"] = undefined;

  function toggleMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
  }
  $: navClasses = () => {
    return `nav-menu ${isMobileMenuOpen ? "open" : ""}`;
  };

  let isMobileMenuOpen = false;
</script>

<header class={`nav-container ${className || ""}`}>
  {#if logo}
    {logo}
  {:else}
    <Placeholder width="132px" height="28px" text="Logo" />
  {/if}
  <nav role="navigation" class={navClasses()} data-navigation={true}>
    {links}
    <div class="button-group stacked margin-top-l mobile-only">{actions}</div>
  </nav>
  <div class="button-group">
    <div class="hide-on-mobile">{actions}</div>
    <button
      class="button ghost compact nav-hamburger"
      aria-label="Show menu"
      on:click={(event) => {
        toggleMenu();
      }}><span class="fa-solid fa-bars icon m" /></button
    >
  </div>
</header>
<script context="module" lang="ts">
  // components/Footer.lite.tsx

  export interface FooterProps {
    copyright?: any; // Slot for the "© 2025..." text
    linksColumn?: any; // Slot for the middle column (Pricing, Docs, etc.)
    socialsColumn?: any; // Slot for the right column (GitHub, X, etc.)
    legalLinks?: any; // Slot for the bottom row (Privacy, Terms)
    className?: string;
  }
</script>

<script lang="ts">
  export let className: FooterProps["className"] = undefined;
  export let copyright: FooterProps["copyright"] = undefined;
  export let linksColumn: FooterProps["linksColumn"] = undefined;
  export let socialsColumn: FooterProps["socialsColumn"] = undefined;
  export let legalLinks: FooterProps["legalLinks"] = undefined;
</script>

<footer class={`footer ${className || ""}`}>
  <div class="footer-menu">
    <div>
      {#if copyright}
        {copyright}
      {/if}
    </div>
    <div><div class="link-list">{linksColumn}</div></div>
    <div><div class="link-list">{socialsColumn}</div></div>
  </div>
  {#if legalLinks}
    <div class="link-list-horizontal">{legalLinks}</div>
  {/if}
</footer>
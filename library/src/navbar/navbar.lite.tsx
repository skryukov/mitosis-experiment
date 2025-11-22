// components/Navbar.lite.tsx
import { useStore, Show } from '@builder.io/mitosis';
import {Placeholder} from "../index";

export interface NavbarProps {
  logo?: any; // Slot for the logo image/svg
  links?: any; // Slot for nav links
  actions?: any; // Slot for right-side buttons (Sign In/Up)
  className?: string;
}

export default function Navbar(props: NavbarProps) {
  const state = useStore({
    isMobileMenuOpen: false,
    toggleMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
    get navClasses() {
      return `nav-menu ${this.isMobileMenuOpen ? 'open' : ''}`;
    }
  });

  return (
    <header class={`nav-container ${props.className || ''}`}>
      <Show when={props.logo} else={<Placeholder width="132px" height="28px" text="Logo" />}>
        {props.logo}
      </Show>

      {/* Navigation Links (Desktop + Mobile Menu) */}
      <nav role="navigation" class={state.navClasses} data-navigation>
        {props.links}

        {/* Mobile-only Actions (often duplicated in mobile menus) */}
        <div class="button-group stacked margin-top-l mobile-only">
           {props.actions}
        </div>
      </nav>

      {/* Desktop Actions & Mobile Toggle */}
      <div class="button-group">
        <div class="hide-on-mobile">
          {props.actions}
        </div>

        {/* Hamburger Button */}
        <button
          class="button ghost compact nav-hamburger"
          aria-label="Show menu"
          onClick={() => state.toggleMenu()}
        >
          <span class="fa-solid fa-bars icon m"></span>
        </button>
      </div>
    </header>
  );
}

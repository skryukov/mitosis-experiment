// components/Footer.lite.tsx
import { Show } from '@builder.io/mitosis';

export interface FooterProps {
  copyright?: any; // Slot for the "© 2025..." text
  linksColumn?: any; // Slot for the middle column (Pricing, Docs, etc.)
  socialsColumn?: any; // Slot for the right column (GitHub, X, etc.)
  legalLinks?: any; // Slot for the bottom row (Privacy, Terms)
  className?: string;
}

export default function Footer(props: FooterProps) {
  return (
    <footer class={`footer ${props.className || ''}`}>
      <div class="footer-menu">
        {/* Column 1: Brand & Copyright */}
        <div>
          <Show when={props.copyright}>
             {props.copyright}
          </Show>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
           <div class="link-list">
             {props.linksColumn}
           </div>
        </div>

        {/* Column 3: Social Links */}
        <div>
           <div class="link-list">
             {props.socialsColumn}
           </div>
        </div>
      </div>

      {/* Bottom Row: Legal/Horizontal Links */}
      <Show when={props.legalLinks}>
        <div class="link-list-horizontal">
          {props.legalLinks}
        </div>
      </Show>
    </footer>
  );
}

import { useStore } from '@builder.io/mitosis';

export interface PageShellProps {
  children: any;
  theme?: 'light' | 'dark'; // Corresponds to .theme-light / .theme-dark
  className?: string;
}

export default function PageShell(props: PageShellProps) {
  const state = useStore({
    get themeClass() {
      return props.theme === 'dark' ? 'theme-dark' : 'theme-light';
    }
  });

  return (
    <div class={`page-shell ${state.themeClass} ${props.className || ''}`}>
      {/* The background gradient is fixed in the CSS */}
      <div class="background-gradient"></div>
      <div class="page-container">
        {props.children}
      </div>
    </div>
  );
}

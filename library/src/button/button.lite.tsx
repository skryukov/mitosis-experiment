import { Show, useStore } from '@builder.io/mitosis';

export interface ButtonProps {
  children?: any;
  href?: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost';
  size?: 'compact' | 'normal';
  className?: string;
  onClick?: (event: any) => void;
  type?: 'button' | 'submit' | 'reset';
  // For aria-labels or data attributes
  attributes?: any;
}

export default function Button(props: ButtonProps) {
  const state = useStore({
    get classes() {
      return `button ${props.variant || 'primary'} ${props.size === 'compact' ? 'compact' : ''} ${props.className || ''}`;
    },
  });

  return (
    <>
      <Show when={props.href}>
        <a
          href={props.href}
          class={state.classes}
          {...props.attributes}
        >
          {props.children}
        </a>
      </Show>

      <Show when={!props.href}>
        <button
          type={props.type || 'button'}
          class={state.classes}
          onClick={(event) => props.onClick?.(event)}
          {...props.attributes}
        >
          {props.children}
        </button>
      </Show>
    </>
  );
}

import { Show, useStore } from '@builder.io/mitosis';

export interface HeadingProps {
  children?: any;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  color?: 'accent' | 'default';
  noMargin?: boolean;
  align?: 'center';
}

export default function Heading(props: HeadingProps) {
  const state = useStore({
    get classes() {
      const color = props.color === 'accent' ? 'color-accent' : '';
      const margin = props.noMargin ? 'no-top-margin' : '';
      const balanced = props.level === 1 ? 'balanced' : ''; // h1 usually has balanced

      return `${color} ${margin} ${balanced} ${props.className || ''}`;
    },
  });

  return (
    <>
      <Show when={props.level === 1}>
        <h1 class={state.classes}>{props.children}</h1>
      </Show>
      <Show when={!props.level || props.level === 2}>
        <h2 class={state.classes}>{props.children}</h2>
      </Show>
      <Show when={props.level === 3}>
        <h3 class={state.classes}>{props.children}</h3>
      </Show>
      <Show when={props.level === 4}>
        <h4 class={state.classes}>{props.children}</h4>
      </Show>
    </>
  );
}

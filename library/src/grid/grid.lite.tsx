// components/Grid.lite.tsx
import { useStore } from '@builder.io/mitosis';

export interface GridProps {
  children: any;
  // Maps to .columns-* classes
  columns?: '2' | '3' | '1/2-1' | '1';
  // Maps to .gap-* classes
  gap?: 'l' | 'xl' | 'none';
  className?: string;
}

export default function Grid(props: GridProps) {
  const state = useStore({
    get classes() {
      const colClass = props.columns ? `columns-${props.columns}` : '';
      const gapClass = props.gap ? `gap-${props.gap}` : '';

      return `grid ${colClass} ${gapClass} ${props.className || ''}`;
    },
  });

  return (
    <div class={state.classes}>
      {props.children}
    </div>
  );
}

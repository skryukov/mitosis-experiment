import { useStore } from '@builder.io/mitosis';

export interface TextProps {
  children?: any;
  size?: 's' | 'm' | 'l';
  variant?: 'secondary' | 'default'; 
  weight?: 'bold' | 'regular';
  align?: 'center' | 'left' | 'right';
  className?: string;
}

export default function Text(props: TextProps) {
  const state = useStore({
    get classes() {
      const size = props.size || 'm';
      const variant = props.variant === 'secondary' ? 'secondary' : '';
      const weight = props.weight === 'bold' ? 'bold' : '';

      let align = '';
      if (props.align === 'center') align = 'text-centered';
      // 'balanced' is a common utility in this theme for text
      const balanced = 'balanced'; 

      return `paragraph ${size} ${variant} ${weight} ${align} ${balanced} ${props.className || ''}`;
    },
  });

  return (
    <p class={state.classes}>
      {props.children}
    </p>
  );
}

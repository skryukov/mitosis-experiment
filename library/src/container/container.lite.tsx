// components/Container.lite.tsx
export interface ContainerProps {
  children: any;
  size?: 'wide' | 'standard'; // 'wide' maps to .image-wide
  className?: string;
}

export default function Container(props: ContainerProps) {
  return (
    <div class={`${props.size === 'wide' ? 'image-wide' : ''} ${props.className || ''}`}>
      {props.children}
    </div>
  );
}

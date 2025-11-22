export interface EyebrowProps {
  children: any;
  href?: string;
  className?: string;
}

export default function Eyebrow(props: EyebrowProps) {
  return (
    <a href={props.href || '#'} class={`eyebrow ${props.className || ''}`}>
      {props.children}
    </a>
  );
}

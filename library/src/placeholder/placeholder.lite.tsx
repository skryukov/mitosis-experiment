import { useStore } from '@builder.io/mitosis';

export interface PlaceholderProps {
  width?: string;
  height?: string;
  text?: string;
}

export default function Placeholder(props: PlaceholderProps) {
  return (
    <div
      style={{
        width: props.width || '100%',
        height: props.height || '100px',
        backgroundColor: '#e2e2e2',
        border: '1px dashed #999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#666',
        fontSize: '0.875rem',
        fontWeight: '500',
      }}
    >
      {props.text || 'Image'}
    </div>
  );
}

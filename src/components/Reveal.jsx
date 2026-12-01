import { useInView } from '../hooks';

export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`rv${inView ? ' in' : ''} ${className}`} style={{ '--rd': `${delay}ms` }}>
      {children}
    </Tag>
  );
}

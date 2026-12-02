import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, align = 'center', children }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-cocoa sm:text-5xl">
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

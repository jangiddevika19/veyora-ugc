import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { why } from '../data/content.js';

export default function WhyVeyora() {
  return (
    <section id="why" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={why.eyebrow} title={why.title} />

        <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {why.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 120}>
              <div className="flex gap-5 border-t border-cocoa/15 pt-6">
                <span className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-blush-200 text-cocoa">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-cocoa">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-cocoa/70">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

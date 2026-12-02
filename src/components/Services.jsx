import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { services } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={services.eyebrow} title={services.title} />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 100}>
              <div className="h-full rounded-3xl border border-cocoa/10 bg-ivory p-8 transition duration-500 hover:-translate-y-1 hover:border-blush-300 hover:shadow-soft">
                <span className="font-display text-4xl text-blush-400">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-2xl font-medium text-cocoa">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-cocoa/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Reveal from './Reveal.jsx';
import { about } from '../data/content.js';

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">{about.title}</h2>
          <div className="mx-auto my-8 h-px w-16 bg-mocha/50" />
          <p className="font-display text-2xl font-normal leading-relaxed text-cocoa/90 sm:text-3xl">
            {about.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

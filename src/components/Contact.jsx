import Reveal from './Reveal.jsx';
import { brand, contact } from '../data/content.js';

export default function Contact() {
  return (
    <section id="contact" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush-200 via-blush-100 to-beige px-6 py-20 text-center shadow-soft sm:px-16">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-cocoa sm:text-6xl">
          {contact.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cocoa/75">{contact.text}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={`mailto:${brand.email}`} className="btn btn-primary w-full break-all sm:w-auto">
            {brand.email}
          </a>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-full gap-2 sm:w-auto"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
            </svg>
            Instagram {brand.instagramHandle}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

import ProductVisual from './ProductVisual.jsx';
import { hero } from '../data/content.js';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-blush-100/70 via-ivory to-ivory pt-28 sm:pt-32">
      {/* decorative blurs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-blush-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-beige/80 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:pb-32">
        <div className="animate-fade-up text-center lg:text-left">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl font-medium leading-[1.05] text-cocoa sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cocoa/75 lg:mx-0">
            {hero.subheading}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href={hero.primaryCta.href} className="btn btn-primary w-full sm:w-auto">
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost w-full sm:w-auto">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:200ms]">
          <ProductVisual />
        </div>
      </div>
    </section>
  );
}

import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import VideoCard from './VideoCard.jsx';
import { work } from '../data/content.js';

export default function Work() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={work.eyebrow} title={work.title}>
          <p className="mx-auto mt-6 max-w-xl rounded-2xl border border-cocoa/10 bg-cream px-5 py-4 text-sm leading-relaxed text-cocoa/75">
            {work.disclaimer}
          </p>
        </SectionHeading>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {work.videos.map((video, i) => (
            <Reveal key={video.id} delay={(i % 3) * 120}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

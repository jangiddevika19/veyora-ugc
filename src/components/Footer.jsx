import Wordmark from './Wordmark.jsx';
import { footer } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-cream py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center sm:px-8">
        <Wordmark className="text-cocoa" />
        <p className="text-sm tracking-wide text-cocoa/70">{footer.line}</p>
      </div>
    </footer>
  );
}

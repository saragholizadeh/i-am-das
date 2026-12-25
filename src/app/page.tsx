import Link from 'next/link';
import { ARTICLES } from '../types.ts';
import { PATTERNS } from '../data/patterns.ts';
import { PICTURE_WORDS } from '../data/pictures.ts';
import { Figure } from '../components/Drawings.tsx';
import { Sign } from '../components/Sign.tsx';

export default function HomePage() {
  return (
    <section className="screen">
      <h1 className="name">
        I am <Sign article="das" />
      </h1>
      <div className="hero">
        {ARTICLES.map((article) => (
          <div className="hero-part" key={article}>
            <Figure article={article} />
            <Sign article={article} />
          </div>
        ))}
      </div>
      <p className="intro">Learn the articles of German nouns.</p>
      <nav className="signpost" aria-label="Menu">
        <Direction href="/patterns" title="Learn the patterns" text={`${PATTERNS.length} patterns`} />
        <Direction href="/find" title="Find the pattern" text="You are the detective" />
        <Direction href="/pictures" title="Crazy pictures" text={`${PICTURE_WORDS.length} words without a pattern`} />
        <Direction href="/race" title="Race" text="60 seconds, 1 or 2 players" />
      </nav>
    </section>
  );
}

// One arrow on the signpost.
function Direction({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <Link className="direction" href={href}>
      <strong>{title}</strong>
      <span>{text}</span>
    </Link>
  );
}

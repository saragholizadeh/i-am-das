import Link from 'next/link';
import type { Pattern, Word } from '../types.ts';
import { patternById } from '../data/patterns.ts';
import { Sign } from './Sign.tsx';

// Keeps endings like "-keit" on one line. Without this, "-" and "keit" can be on two lines.
export function Text({ children }: { children: string }) {
  const parts = children.split(/(-\S+)/);
  return parts.map((part, i) => (part.startsWith('-') ? <span className="ending" key={i}>{part}</span> : part));
}

// How many letters at the start and at the end of the noun show the pattern?
function patternPart(word: Word): { start: number; end: number } {
  if (word.last) return { start: 0, end: word.last.noun.length };
  const pattern = word.pattern && patternById(word.pattern);
  if (!pattern) return { start: 0, end: 0 };
  if (pattern.start) return { start: pattern.start.length, end: 0 };
  const endings = pattern.id === 'people' && word.article === 'die' ? ['in'] : (pattern.endings ?? []);
  const ending = endings.find((letters) => word.noun.endsWith(letters));
  return { start: 0, end: ending?.length ?? 0 };
}

// The noun with its pattern underlined, for example "ung" in "Wohnung".
function MarkedNoun({ word }: { word: Word }) {
  const { start, end } = patternPart(word);
  const cut = word.noun.length - end;
  return (
    <span lang="de">
      {start > 0 && <mark>{word.noun.slice(0, start)}</mark>}
      {word.noun.slice(start, cut)}
      {end > 0 && <mark>{word.noun.slice(cut)}</mark>}
    </span>
  );
}

// The noun on a yellow sign, like the sign at the start of a German town.
export function TownSign({ word, answered = false }: { word: Word; answered?: boolean }) {
  return (
    <div className="town">
      {word.picture && !answered && (
        <span className="town-emoji" aria-hidden="true">
          {word.picture.emoji}
        </span>
      )}
      <p className="town-noun">
        {answered && <Sign article={word.article} />}
        {answered ? <MarkedNoun word={word} /> : <span lang="de">{word.noun}</span>}
      </p>
      <p className="town-meaning">{word.meaning}</p>
    </div>
  );
}

// One word in a list. Long words show their last word first: der Tisch → der Schreibtisch.
export function WordLine({ word, marked = true }: { word: Word; marked?: boolean }) {
  return (
    <li className="word-line">
      {word.last && (
        <span className="base">
          <Sign article={word.last.article} /> <span lang="de">{word.last.noun}</span> →
        </span>
      )}
      <Sign article={word.article} />
      <span className="word-noun">{marked ? <MarkedNoun word={word} /> : <span lang="de">{word.noun}</span>}</span>
      <span className="word-meaning">{word.meaning}</span>
      {word.why && (
        <span className="word-why">
          <Text>{word.why}</Text>
        </span>
      )}
    </li>
  );
}

// A pattern in one line, for example "-ung = die".
export function PatternSigns({ pattern }: { pattern: Pattern }) {
  return (
    <span className="pattern-signs">
      {pattern.signs.map(({ text, article }) => (
        <span className="pattern-sign" key={text}>
          <span>
            <Text>{text}</Text>
          </span>
          {article && <span className="equals">=</span>}
          {article && <Sign article={article} />}
        </span>
      ))}
    </span>
  );
}

// Links to pattern cards. "note" is a small text on the right, for example "2 mistakes".
export function PatternLinks({ items }: { items: { pattern: Pattern; note?: string }[] }) {
  return (
    <ul className="pattern-list">
      {items.map(({ pattern, note }) => (
        <li key={pattern.id}>
          <Link href={`/patterns/${pattern.id}`}>
            <PatternSigns pattern={pattern} />
            {note && <span className="note">{note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

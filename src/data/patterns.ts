import type { Pattern, PatternId, Word } from '../types.ts';
import { PATTERN_WORDS } from './words.ts';

// The order is the learning order: people first, then "die", then "das", then "der".
// Why: "die" and "das" have the clearest endings. See RESEARCH.md.
export const PATTERNS: Pattern[] = [
  {
    id: 'people',
    signs: [
      { text: 'a woman', article: 'die' },
      { text: 'a man', article: 'der' },
    ],
    rule: 'Is the word a person? Then woman = die and man = der. Many words for women end in -in.',
    trust: 'You can trust it.',
    clue: 'They are people: women are die, men are der.',
    watchOut: [
      { article: 'das', noun: 'Mädchen', meaning: 'girl', why: 'The ending -chen is stronger: always das.' },
      { article: 'das', noun: 'Kind', meaning: 'child', why: 'A child can be a boy or a girl. So: das.' },
      { article: 'die', noun: 'Person', meaning: 'person', why: 'Always die, also for a man.' },
    ],
  },
  {
    id: 'e',
    signs: [{ text: '-e', article: 'die' }],
    rule: 'Things that end in -e are usually die.',
    trust: 'It works for about 9 of 10 words.',
    clue: 'They end in -e.',
    endings: ['e'],
    watchOut: [
      { article: 'der', noun: 'Käse', meaning: 'cheese', why: 'An exception. Think of the lion with cheese in his hair.' },
      { article: 'der', noun: 'Name', meaning: 'name', why: 'An exception. You need this word every day!' },
      { article: 'das', noun: 'Auge', meaning: 'eye', why: 'An exception. Think of the airplane with one big eye.' },
      { article: 'der', noun: 'Junge', meaning: 'boy', why: 'A boy is a person. First ask: is it a person?' },
      { article: 'der', noun: 'Kaffee', meaning: 'coffee', why: '-ee is a different ending. Also: der Tee, der See.' },
    ],
  },
  {
    id: 'ung',
    signs: [{ text: '-ung', article: 'die' }],
    rule: 'Words with the ending -ung are die.',
    trust: 'You can trust it.',
    clue: 'They end in -ung.',
    endings: ['ung'],
    watchOut: [],
  },
  {
    id: 'heit',
    signs: [{ text: '-heit, -keit, -schaft', article: 'die' }],
    rule: 'Words with the endings -heit, -keit and -schaft are die.',
    trust: 'You can trust it.',
    clue: 'They end in -heit, -keit or -schaft.',
    endings: ['heit', 'keit', 'schaft'],
    watchOut: [],
  },
  {
    id: 'ion',
    signs: [{ text: '-ion, -tät', article: 'die' }],
    rule: 'Words with the endings -ion and -tät are die. Many of them look like English words.',
    trust: 'You can trust it.',
    clue: 'They end in -ion or -tät.',
    endings: ['ion', 'tät'],
    watchOut: [{ article: 'das', noun: 'Stadion', meaning: 'stadium', why: 'An exception: das.' }],
  },
  {
    id: 'chen',
    signs: [{ text: '-chen', article: 'das' }],
    rule: 'The ending -chen makes a word small: die Katze = cat, das Kätzchen = little cat. These words are always das.',
    trust: 'You can trust it.',
    clue: 'They end in -chen.',
    endings: ['chen'],
    watchOut: [
      {
        article: 'der',
        noun: 'Kuchen',
        meaning: 'cake',
        why: 'Kuchen is not a small "Ku". Here -chen is just part of the word.',
      },
    ],
  },
  {
    id: 'verbs',
    signs: [{ text: 'verb as a noun', article: 'das' }],
    rule: 'You can use a verb as a noun. Write it with a big letter: essen (to eat) becomes das Essen (the food).',
    trust: 'You can trust it.',
    clue: 'They are verbs, used as nouns.',
    watchOut: [],
  },
  {
    id: 'ge',
    signs: [{ text: 'Ge-', article: 'das' }],
    rule: 'Words that start with Ge- are often das, also when they end in -e: das Gemüse.',
    trust: 'It works often, but not always.',
    clue: 'They start with Ge-.',
    start: 'Ge',
    watchOut: [
      { article: 'die', noun: 'Geschichte', meaning: 'story', why: 'An exception. Not every word with Ge- is das.' },
      { article: 'die', noun: 'Gesundheit', meaning: 'health', why: 'The ending -heit is stronger: always die.' },
      { article: 'der', noun: 'Geburtstag', meaning: 'birthday', why: 'A long word. The last word is der Tag.' },
    ],
  },
  {
    id: 'time',
    signs: [{ text: 'days, months, seasons', article: 'der' }],
    rule: 'Days, months, seasons and parts of the day are der.',
    trust: 'You can trust it.',
    clue: 'They are days, months, seasons or parts of the day.',
    watchOut: [
      { article: 'die', noun: 'Nacht', meaning: 'night', why: 'An exception: night is die.' },
      { article: 'die', noun: 'Woche', meaning: 'week', why: 'It ends in -e, so it is die.' },
      { article: 'das', noun: 'Jahr', meaning: 'year', why: 'An exception: das.' },
    ],
  },
  {
    id: 'weather',
    signs: [{ text: 'rain, snow, wind', article: 'der' }],
    rule: 'Weather that falls or blows is der.',
    trust: 'It works for most weather words.',
    clue: 'They are weather.',
    watchOut: [
      { article: 'das', noun: 'Gewitter', meaning: 'thunderstorm', why: 'It starts with Ge-, so it is das.' },
      { article: 'die', noun: 'Wolke', meaning: 'cloud', why: 'It ends in -e, so it is die.' },
    ],
  },
  {
    id: 'last',
    signs: [{ text: 'the last word decides' }],
    rule: 'German makes long words from two words. Only the last word gives the article: der Tisch, so der Schreibtisch.',
    trust: 'You can trust it.',
    clue: 'They are long words. The last word gives the article.',
    watchOut: [],
  },
];

export function patternById(id: PatternId): Pattern {
  return PATTERNS.find((pattern) => pattern.id === id)!;
}

export function wordsOf(id: PatternId): Word[] {
  return PATTERN_WORDS.filter((word) => word.pattern === id);
}

// Does this word show the pattern? We use it to make fair wrong answers in "Find the pattern".
export function fits(pattern: Pattern, word: Word): boolean {
  if (pattern.endings) return pattern.endings.some((ending) => word.noun.endsWith(ending));
  if (pattern.start) return word.noun.startsWith(pattern.start);
  return word.pattern === pattern.id;
}

// A short reason for the article. The app shows it after every answer.
export function reason(word: Word): string {
  if (word.why) return word.why;
  if (word.picture) return word.picture.scene;
  switch (word.pattern) {
    case 'people':
      return word.article === 'die' ? 'It is a woman, so die.' : 'It is a man, so der.';
    case 'last':
      return `The last word is ${word.last!.article} ${word.last!.noun}.`;
    case 'verbs':
      return `It comes from the verb ${word.noun.toLowerCase()}, so das.`;
    case 'time':
      return 'Days, months, seasons and parts of the day are der.';
    case 'weather':
      return 'Rain, snow and wind are der.';
    case 'ge':
      return 'It starts with Ge-, so das.';
    default: {
      const ending = patternById(word.pattern!).endings!.find((end) => word.noun.endsWith(end));
      return `It ends in -${ending}, so ${word.article}.`;
    }
  }
}

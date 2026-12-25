import type { Pattern, Word } from './types.ts';
import { PATTERNS, fits, wordsOf } from './data/patterns.ts';
import { PATTERN_WORDS } from './data/words.ts';
import { PICTURE_WORDS } from './data/pictures.ts';
import { shuffle } from './helpers.ts';

// Here we choose the words for each game. No HTML in this file, so it is easy to test.

const EXAMPLES = 5;
const QUIZ_LENGTH = 6;

export const ALL_WORDS: Word[] = [...PATTERN_WORDS, ...PICTURE_WORDS];

export function exampleWords(pattern: Pattern): Word[] {
  return wordsOf(pattern.id).slice(0, EXAMPLES);
}

// The quiz after a pattern card: new words of this pattern, plus 2 words with another article.
// Why: if every answer is "die", you stop thinking.
export function quizWords(pattern: Pattern): Word[] {
  const own = shuffle(wordsOf(pattern.id).slice(EXAMPLES));
  const ownArticles = new Set(wordsOf(pattern.id).map((word) => word.article));
  const earlier = PATTERNS.slice(0, PATTERNS.indexOf(pattern))
    .flatMap((other) => [...wordsOf(other.id), ...other.watchOut])
    .filter((word) => !ownArticles.has(word.article));
  const others = [...shuffle(pattern.watchOut), ...shuffle(earlier)].slice(0, 2);
  return shuffle([...own.slice(0, QUIZ_LENGTH - others.length), ...others]);
}

// You see every picture once before a picture comes again.
let waiting: Word[] = [];
export function nextPictures(count: number): Word[] {
  if (waiting.length < count) waiting = shuffle(PICTURE_WORDS);
  return waiting.splice(0, count);
}

export interface FindRound {
  pattern: Pattern;
  words: Word[];
  // A new word: the player uses the pattern on it.
  newWord: Word;
  // Three answers, only one is right.
  choices: Pattern[];
}

// One round of "Find the pattern".
export function findRound(pattern: Pattern): FindRound {
  const [newWord, ...rest] = shuffle(wordsOf(pattern.id));
  const words = rest.slice(0, EXAMPLES);
  // "People" needs women and men together. If one is missing, take one from the rest.
  if (pattern.signs.filter((sign) => sign.article).length > 1) {
    const missing = rest.slice(EXAMPLES).find((word) => word.article !== words[0].article);
    if (missing && words.every((word) => word.article === words[0].article)) words[0] = missing;
  }
  // A wrong answer must really be wrong: it may not fit all 5 words.
  const wrong = shuffle(PATTERNS).filter((other) => other !== pattern && !words.every((word) => fits(other, word)));
  // One wrong answer has the same article. Why: then you must look at the words, not only at the article.
  const near = wrong.find(({ signs }) => signs.some(({ article }) => article === newWord.article)) ?? wrong[0];
  const far = wrong.find((other) => other !== near)!;
  return { pattern, words, newWord, choices: shuffle([pattern, near, far]) };
}

export interface PatternMistakes {
  pattern: Pattern;
  count: number;
}

// Which patterns should the player look at again? Most mistakes first.
export function mistakesByPattern(missed: Word[]): PatternMistakes[] {
  return PATTERNS.map((pattern) => ({
    pattern,
    count: missed.filter((word) => word.pattern === pattern.id).length,
  }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);
}

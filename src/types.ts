// The order of the answer buttons.
export const ARTICLES = ['der', 'die', 'das'] as const;
export type Article = (typeof ARTICLES)[number];

export type PatternId =
  | 'people'
  | 'e'
  | 'ung'
  | 'heit'
  | 'ion'
  | 'chen'
  | 'verbs'
  | 'ge'
  | 'time'
  | 'weather'
  | 'last';

export interface Word {
  article: Article;
  noun: string;
  meaning: string;
  // Which pattern gives the article. Words without a pattern have a picture.
  pattern?: PatternId;
  // Only for long words: the last word, for example "der Tisch" in "der Schreibtisch".
  last?: { article: Article; noun: string };
  picture?: Picture;
  // Only for words that break a pattern: a short reason.
  why?: string;
}

export interface Picture {
  emoji: string;
  // Where the thing is: with the lion, the ballerina or the airplane.
  place: 'mouth' | 'head' | 'beside' | 'under' | 'on' | 'hands' | 'nose' | 'face' | 'top';
  // The crazy story that helps you remember the article.
  scene: string;
}

export interface Pattern {
  id: PatternId;
  // The big text on the card, for example "-ung" and "die".
  signs: { text: string; article?: Article }[];
  rule: string;
  // How safe the pattern is, in simple words.
  trust: string;
  // The answer in the game "Find the pattern".
  clue: string;
  // Only for spelling patterns. We use it to colour this part of the word.
  endings?: string[];
  start?: string;
  // Words that look like this pattern but are different.
  watchOut: Word[];
}

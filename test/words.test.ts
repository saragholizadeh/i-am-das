import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PATTERNS, fits, reason, wordsOf } from '../src/data/patterns.ts';
import { FIGURES, PICTURE_WORDS } from '../src/data/pictures.ts';
import { ALL_WORDS, findRound, mistakesByPattern, nextPictures, quizWords } from '../src/games.ts';

// These tests find mistakes in the word lists, for example when somebody adds a new word.

test('every noun is there only once and starts with a big letter', () => {
  const nouns = ALL_WORDS.map((word) => word.noun);
  assert.deepEqual(nouns.filter((noun, i) => nouns.indexOf(noun) !== i), []);
  for (const noun of nouns) assert.match(noun, /^[A-ZÄÖÜ]/, noun);
});

test('every word really follows its pattern', () => {
  for (const pattern of PATTERNS) {
    const articles = pattern.signs.map((sign) => sign.article).filter(Boolean);
    for (const word of wordsOf(pattern.id)) {
      assert.ok(fits(pattern, word), `${word.noun} does not fit "${pattern.id}"`);
      if (articles.length > 0) assert.ok(articles.includes(word.article), `${word.article} ${word.noun}`);
    }
  }
});

test('a long word ends with its last word and has the same article', () => {
  for (const { noun, article, last } of wordsOf('last')) {
    assert.ok(last, `${noun} needs its last word`);
    assert.ok(noun.toLowerCase().endsWith(last.noun.toLowerCase()), `${noun} does not end with ${last.noun}`);
    assert.equal(article, last.article, noun);
  }
});

test('every word that breaks a pattern has a reason', () => {
  for (const word of PATTERNS.flatMap((pattern) => pattern.watchOut)) assert.ok(word.why, word.noun);
});

test('every picture shows the right figure', () => {
  for (const { article, noun, picture } of PICTURE_WORDS) {
    assert.ok(picture!.scene.includes(FIGURES[article]), `${noun} needs the ${FIGURES[article]}`);
  }
});

test('every word has a reason that we can show', () => {
  for (const word of ALL_WORDS) assert.ok(reason(word).length > 5, word.noun);
});

// These games use random words, so we play them many times.
test('"Find the pattern" always has exactly one right answer', () => {
  for (const pattern of PATTERNS) {
    for (let i = 0; i < 300; i++) {
      const { words, newWord, choices } = findRound(pattern);
      assert.equal(words.length, 5, pattern.id);
      assert.ok(!words.includes(newWord), pattern.id);
      assert.equal(new Set(choices).size, 3);
      const right = choices.filter((choice) => words.every((word) => fits(choice, word)));
      assert.deepEqual(right, [pattern]);
      if (pattern.id === 'people') assert.equal(new Set(words.map((word) => word.article)).size, 2);
    }
  }
});

test('the quiz of a pattern has different words and more than one article', () => {
  for (const pattern of PATTERNS) {
    for (let i = 0; i < 300; i++) {
      const words = quizWords(pattern);
      assert.equal(new Set(words.map((word) => word.noun)).size, words.length, pattern.id);
      assert.ok(words.length >= 5, pattern.id);
      assert.ok(new Set(words.map((word) => word.article)).size > 1, pattern.id);
    }
  }
});

test('every picture comes once before a picture comes again', () => {
  const seen = Array.from({ length: PICTURE_WORDS.length / 5 }, () => nextPictures(5)).flat();
  assert.equal(new Set(seen).size, PICTURE_WORDS.length);
  assert.equal(nextPictures(5).length, 5);
});

test('mistakes are counted by pattern, most mistakes first', () => {
  const [ung, ung2] = wordsOf('ung');
  const [chen] = wordsOf('chen');
  const found = mistakesByPattern([chen, ung, ung2, PICTURE_WORDS[0]]);
  assert.deepEqual(found.map(({ pattern, count }) => [pattern.id, count]), [['ung', 2], ['chen', 1]]);
});

'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { PatternId, Word } from '../types.ts';
import { PATTERNS, patternById } from '../data/patterns.ts';
import { exampleWords, quizWords } from '../games.ts';
import { Quiz } from './Question.tsx';
import { Screen } from './Screen.tsx';
import { PatternSigns, Text, WordLine } from './Words.tsx';

// One pattern: the rule, examples, words to watch out for, then a short quiz.
export function PatternCard({ id }: { id: PatternId }) {
  const pattern = patternById(id);
  const next = PATTERNS[PATTERNS.indexOf(pattern) + 1];
  const [words, setWords] = useState<Word[]>([]);
  const [stage, setStage] = useState<'card' | 'quiz' | 'end'>('card');
  const [rightCount, setRightCount] = useState(0);

  function startQuiz() {
    setWords(quizWords(pattern));
    setStage('quiz');
  }

  function endQuiz(count: number) {
    setRightCount(count);
    setStage('end');
  }

  // In the quiz we hide the pattern, so you must remember it.
  const title = stage === 'quiz' ? 'Try it' : <PatternSigns pattern={pattern} />;

  return (
    <Screen title={title} back={{ text: 'All patterns', href: '/patterns' }}>
      {stage === 'card' && (
        <>
          <p className="rule">
            <Text>{pattern.rule}</Text>
          </p>
          <p className="trust">{pattern.trust}</p>
          <ul className="word-list">
            {exampleWords(pattern).map((word) => (
              <WordLine key={word.noun} word={word} />
            ))}
          </ul>
          {pattern.watchOut.length > 0 && (
            <>
              <h2>Watch out</h2>
              <ul className="word-list">
                {pattern.watchOut.map((word) => (
                  <WordLine key={word.noun} word={word} />
                ))}
              </ul>
            </>
          )}
          <div className="actions">
            <button className="plate" type="button" onClick={startQuiz}>
              Try it
            </button>
          </div>
        </>
      )}

      {stage === 'quiz' && <Quiz words={words} onEnd={endQuiz} />}

      {stage === 'end' && (
        <>
          <p className="score">
            {rightCount} of {words.length} right
          </p>
          <div className="actions">
            {next ? (
              <Link className="plate" href={`/patterns/${next.id}`}>
                Next pattern
              </Link>
            ) : (
              <Link className="plate" href="/find">
                Now play: Find the pattern
              </Link>
            )}
            <button className="plate" type="button" onClick={startQuiz}>
              Try it again
            </button>
          </div>
        </>
      )}
    </Screen>
  );
}

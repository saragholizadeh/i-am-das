'use client';

import { useState } from 'react';
import type { Pattern } from '../types.ts';
import { PATTERNS } from '../data/patterns.ts';
import { findRound, type FindRound } from '../games.ts';
import { shuffle } from '../helpers.ts';
import { NextButton, Question } from './Question.tsx';
import { Screen } from './Screen.tsx';
import { Sign } from './Sign.tsx';
import { PatternLinks, PatternSigns, Text, WordLine } from './Words.tsx';

const ROUNDS = 6;

// The player sees 5 words and finds the pattern. Then the player uses it on a new word.
// Why: people remember a rule better when they find it themselves (see RESEARCH.md).
export function FindGame() {
  const [rounds, setRounds] = useState<FindRound[]>([]);
  const [index, setIndex] = useState(0);
  const [notFound, setNotFound] = useState<Pattern[]>([]);

  function start() {
    setRounds(shuffle(PATTERNS).slice(0, ROUNDS).map(findRound));
    setIndex(0);
    setNotFound([]);
  }

  const isIntro = rounds.length === 0;
  const isEnd = !isIntro && index === rounds.length;

  return (
    <Screen title="Find the pattern">
      {isIntro && (
        <>
          <p>You see 5 words with their articles. What is the same in all of them? Find the pattern.</p>
          <p>Then use your pattern on a new word.</p>
          <div className="actions">
            <button className="plate" type="button" onClick={start}>
              Start
            </button>
          </div>
        </>
      )}

      {!isIntro && !isEnd && (
        <>
          <p className="step">
            {index + 1} of {rounds.length}
          </p>
          <Round
            key={index}
            round={rounds[index]}
            isLast={index + 1 === rounds.length}
            onNotFound={(pattern) => setNotFound([...notFound, pattern])}
            onNext={() => setIndex(index + 1)}
          />
        </>
      )}

      {isEnd && (
        <>
          <p className="score">
            {rounds.length - notFound.length} of {rounds.length} found on the first try
          </p>
          {notFound.length > 0 && (
            <>
              <h2>Look at these patterns again</h2>
              <PatternLinks items={notFound.map((pattern) => ({ pattern }))} />
            </>
          )}
          <div className="actions">
            <button className="plate" type="button" onClick={start}>
              Play again
            </button>
          </div>
        </>
      )}
    </Screen>
  );
}

interface RoundProps {
  round: FindRound;
  isLast: boolean;
  onNotFound: (pattern: Pattern) => void;
  onNext: () => void;
}

function Round({ round, isLast, onNotFound, onNext }: RoundProps) {
  const { pattern, words, newWord, choices } = round;
  const [stage, setStage] = useState<'look' | 'found' | 'use'>('look');
  const [wrong, setWrong] = useState<Pattern[]>([]);

  function choose(choice: Pattern) {
    if (choice === pattern) return setStage('found');
    if (wrong.length === 0) onNotFound(pattern);
    setWrong([...wrong, choice]);
  }

  if (stage === 'use') {
    return (
      <Question word={newWord} nextText={isLast ? 'Finish' : 'Next'} onNext={onNext}>
        {newWord.last && (
          <p className="base">
            You know: <Sign article={newWord.last.article} /> <span lang="de">{newWord.last.noun}</span>
          </p>
        )}
      </Question>
    );
  }

  return (
    <>
      <ul className="word-list">
        {words.map((word) => (
          <WordLine key={word.noun} word={word} marked={stage === 'found'} />
        ))}
      </ul>
      {stage === 'look' ? (
        <>
          <p className="hint" aria-live="polite">
            {wrong.length === 0 ? 'What is the pattern?' : 'Not this one. Look again.'}
          </p>
          <div className="choices">
            {choices.map((choice) => (
              <button
                className="choice"
                type="button"
                key={choice.id}
                disabled={wrong.includes(choice)}
                onClick={() => choose(choice)}
              >
                <Text>{choice.clue}</Text>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="found" id="feedback">
            <strong>Yes!</strong>
            <PatternSigns pattern={pattern} />
          </div>
          <NextButton onClick={() => setStage('use')}>Use it on a new word</NextButton>
        </>
      )}
    </>
  );
}

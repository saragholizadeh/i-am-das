'use client';

import { useState } from 'react';
import { ARTICLES, type Word } from '../types.ts';
import { FIGURES } from '../data/pictures.ts';
import { nextPictures } from '../games.ts';
import { shuffle } from '../helpers.ts';
import { Figure, Scene } from './Drawings.tsx';
import { NextButton, Quiz } from './Question.tsx';
import { Screen } from './Screen.tsx';
import { Sign } from './Sign.tsx';
import { TownSign } from './Words.tsx';

const COUNT = 5;

// First look at 5 pictures, then remember the articles without the pictures.
export function PictureGame() {
  const [words, setWords] = useState<Word[]>([]);
  const [stage, setStage] = useState<'intro' | 'look' | 'quiz' | 'end'>('intro');
  const [index, setIndex] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const word = words[index];
  const isLast = index + 1 === words.length;

  function start() {
    setWords(nextPictures(COUNT));
    setIndex(0);
    setStage('look');
  }

  function next() {
    if (!isLast) return setIndex(index + 1);
    // Another order in the quiz, so you cannot just remember the order.
    setWords(shuffle(words));
    setStage('quiz');
  }

  function endQuiz(count: number) {
    setRightCount(count);
    setStage('end');
  }

  return (
    <Screen title="Crazy pictures">
      {stage === 'intro' && (
        <>
          <p>Some words have no pattern. A crazy picture in your head helps you remember them.</p>
          <ul className="figures">
            {ARTICLES.map((article) => (
              <li key={article}>
                <Figure article={article} />
                <Sign article={article} />
                {FIGURES[article]}
              </li>
            ))}
          </ul>
          <div className="actions">
            <button className="plate" type="button" onClick={start}>
              Show me {COUNT} pictures
            </button>
          </div>
        </>
      )}

      {stage === 'look' && (
        <>
          <p className="step">
            {index + 1} of {words.length}
          </p>
          <div className={`picture picture-${word.article}`}>
            <Scene word={word} />
            <p>{word.picture!.scene}</p>
          </div>
          <TownSign word={word} answered />
          <p className="hint">Close your eyes for 3 seconds. See the picture in your head.</p>
          <NextButton key={index} onClick={next}>
            {isLast ? 'Now remember them' : 'I can see it. Next'}
          </NextButton>
        </>
      )}

      {stage === 'quiz' && <Quiz words={words} onEnd={endQuiz} withFigures />}

      {stage === 'end' && (
        <>
          <p className="score">
            {rightCount} of {words.length} right
          </p>
          <div className="actions">
            <button className="plate" type="button" onClick={start}>
              {COUNT} more pictures
            </button>
          </div>
        </>
      )}
    </Screen>
  );
}

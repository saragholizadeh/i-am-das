'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ARTICLES, type Article, type Word } from '../types.ts';
import { reason } from '../data/patterns.ts';
import { Figure, Scene } from './Drawings.tsx';
import { Sign } from './Sign.tsx';
import { Text, TownSign } from './Words.tsx';

interface AnswerProps {
  onAnswer: (article: Article) => void;
  withFigures?: boolean;
  disabled?: boolean;
}

// The three answer buttons. On a computer you can also press the keys 1, 2 and 3.
export function AnswerButtons({ onAnswer, withFigures = false, disabled = false }: AnswerProps) {
  useEffect(() => {
    if (disabled) return;
    function onKey(event: KeyboardEvent) {
      // Not for a key that you hold down, and not for browser shortcuts like Ctrl+1.
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      const article = ARTICLES[Number(event.key) - 1];
      if (article) onAnswer(article);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onAnswer, disabled]);

  return (
    <div className="answer-area">
      <div className="answers" role="group" aria-label="Which article?">
        {ARTICLES.map((article) => (
          <button className="answer" type="button" key={article} disabled={disabled} onClick={() => onAnswer(article)}>
            {withFigures && <Figure article={article} />}
            <Sign article={article} />
          </button>
        ))}
      </div>
      <p className="keys">You can also press the keys 1, 2 and 3.</p>
    </div>
  );
}

// The button for the next step. It sleeps for a moment, because it comes where the answer buttons were.
// Why: with a fast double tap you would skip the reason.
export function NextButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  const [awake, setAwake] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setAwake(true), 350);
    return () => clearTimeout(timer);
  }, []);

  // Now the player can press Enter to go on.
  useEffect(() => {
    if (awake) button.current?.focus({ preventScroll: true });
  }, [awake]);

  // Screen readers (programs that read the page aloud) also read the feedback.
  return (
    <div className="actions">
      <button className="plate" type="button" ref={button} disabled={!awake} onClick={onClick} aria-describedby="feedback">
        {children}
      </button>
    </div>
  );
}

// "Yes!" or "No", then the reason. Words with a picture show the picture again.
function Feedback({ word, right }: { word: Word; right: boolean }) {
  return (
    <div className={`feedback ${right ? 'is-right' : 'is-wrong'}`} id="feedback">
      {word.picture && <Scene word={word} />}
      <p>
        <strong>{right ? 'Yes!' : `No, it is ${word.article}.`}</strong> <Text>{reason(word)}</Text>
      </p>
    </div>
  );
}

interface QuestionProps {
  word: Word;
  nextText: string;
  onNext: (right: boolean) => void;
  withFigures?: boolean;
  // A small hint between the noun and the buttons.
  children?: ReactNode;
}

// One question without a clock: the noun, three buttons, then the reason.
export function Question({ word, nextText, onNext, withFigures, children }: QuestionProps) {
  const [answer, setAnswer] = useState<Article | null>(null);

  if (answer === null) {
    return (
      <>
        <TownSign word={word} />
        {children}
        <AnswerButtons onAnswer={setAnswer} withFigures={withFigures} />
      </>
    );
  }

  const right = answer === word.article;
  return (
    <>
      <TownSign word={word} answered />
      <Feedback word={word} right={right} />
      <NextButton onClick={() => onNext(right)}>{nextText}</NextButton>
    </>
  );
}

interface QuizProps {
  words: Word[];
  onEnd: (rightCount: number) => void;
  withFigures?: boolean;
}

// Some questions, one after the other.
export function Quiz({ words, onEnd, withFigures }: QuizProps) {
  const [index, setIndex] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const isLast = index + 1 === words.length;

  function next(right: boolean) {
    const count = rightCount + (right ? 1 : 0);
    if (isLast) return onEnd(count);
    setRightCount(count);
    setIndex(index + 1);
  }

  // The "key" gives every word a fresh question, so the old answer is gone.
  return (
    <>
      <p className="step">
        {index + 1} of {words.length}
      </p>
      <Question
        key={index}
        word={words[index]}
        nextText={isLast ? 'Finish' : 'Next'}
        onNext={next}
        withFigures={withFigures}
      />
    </>
  );
}

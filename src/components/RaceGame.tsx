'use client';

import { useEffect, useState } from 'react';
import type { Article, Word } from '../types.ts';
import { reason } from '../data/patterns.ts';
import { FIGURES } from '../data/pictures.ts';
import { ALL_WORDS, mistakesByPattern } from '../games.ts';
import { load, save, shuffle } from '../helpers.ts';
import { AnswerButtons } from './Question.tsx';
import { Screen } from './Screen.tsx';
import { Sign } from './Sign.tsx';
import { PatternLinks, Text, TownSign, WordLine } from './Words.tsx';

const SECONDS = 60;
// After a mistake you see the right answer for this long. The clock does not stop.
const MISTAKE_PAUSE = 1600;

interface Best {
  name: string;
  score: number;
}

interface Result extends Best {
  missed: Word[];
}

// As many right articles as you can in 60 seconds. Two players take turns on one device.
export function RaceGame() {
  const [stage, setStage] = useState<'setup' | 'run' | 'change' | 'end'>('setup');
  const [players, setPlayers] = useState<string[]>([]);
  const [words, setWords] = useState<Word[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const player = players[results.length];

  function start(names: string[]) {
    setPlayers(names);
    setWords(shuffle(ALL_WORDS));
    setResults([]);
    setStage('run');
  }

  function endRun(result: Result, used: number) {
    keepBest(result);
    // The used words go to the end of the list, so the second player gets new words.
    setWords([...words.slice(used), ...words.slice(0, used)]);
    setResults([...results, result]);
    setStage(results.length + 1 < players.length ? 'change' : 'end');
  }

  if (stage === 'setup') return <Setup onStart={start} />;
  if (stage === 'run') return <Run name={player} words={words} onEnd={endRun} />;
  if (stage === 'change') return <ChangePlayer before={results[0]} next={player} onStart={() => setStage('run')} />;
  return <End results={results} onAgain={() => setStage('setup')} />;
}

function Setup({ onStart }: { onStart: (names: string[]) => void }) {
  const [names, setNames] = useState(['', '']);
  const [best, setBest] = useState<Best[]>([]);

  // The names and scores are saved in the browser. We read them after the page opens,
  // because Next.js makes the page during the build, and there is no browser then.
  useEffect(() => {
    setNames(load('race-names', ['', '']));
    setBest(load('race-best', []));
  }, []);

  function start() {
    const [first, second] = names.map((name) => name.trim());
    save('race-names', [first, second]);
    onStart(second ? [first || 'Player 1', second] : [first || 'Player 1']);
  }

  return (
    <Screen title="Race">
      <p>How many articles do you get right in {SECONDS} seconds? Two players take turns.</p>
      <form
        className="setup"
        onSubmit={(event) => {
          event.preventDefault();
          start();
        }}
      >
        <label>
          Player 1
          <input value={names[0]} maxLength={20} autoComplete="off" onChange={(event) => setNames([event.target.value, names[1]])} />
        </label>
        <label>
          Player 2 (you can leave this empty)
          <input value={names[1]} maxLength={20} autoComplete="off" onChange={(event) => setNames([names[0], event.target.value])} />
        </label>
        {best.length > 0 && (
          <>
            <h2>Best scores</h2>
            <ol>
              {best.map(({ name, score }) => (
                <li key={name}>
                  {name}: {score}
                </li>
              ))}
            </ol>
          </>
        )}
        <div className="actions">
          <button className="plate" type="submit">
            Start
          </button>
        </div>
      </form>
    </Screen>
  );
}

interface RunProps {
  name: string;
  words: Word[];
  onEnd: (result: Result, used: number) => void;
}

// One player races against the clock.
function Run({ name, words, onEnd }: RunProps) {
  const [left, setLeft] = useState(SECONDS * 1000);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Word[]>([]);
  const [mistake, setMistake] = useState(false);
  const word = words[index % words.length];
  const wordBefore = words[(index - 1) % words.length];

  useEffect(() => {
    const end = performance.now() + SECONDS * 1000;
    const timer = setInterval(() => setLeft(Math.max(0, end - performance.now())), 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (left === 0) onEnd({ name, score, missed }, index + 1);
  }, [left]);

  // After a mistake we wait, then the next word comes.
  useEffect(() => {
    if (!mistake) return;
    const timer = setTimeout(() => {
      setMistake(false);
      setIndex(index + 1);
    }, MISTAKE_PAUSE);
    return () => clearTimeout(timer);
  }, [mistake]);

  function answer(article: Article) {
    if (article === word.article) {
      setScore(score + 1);
      setIndex(index + 1);
    } else {
      setMissed([...missed, word]);
      setMistake(true);
    }
  }

  return (
    <section className="screen">
      <div className="race-top">
        <span className="clock" role="timer">
          {Math.ceil(left / 1000)}
        </span>
        <span className="race-name">{name}</span>
        <span className="race-score">{score} right</span>
      </div>
      <div className="track">
        <div className="bar" style={{ width: `${(left / (SECONDS * 1000)) * 100}%` }} />
      </div>
      <TownSign word={word} answered={mistake} />
      <p className={`race-note ${mistake ? 'is-wrong' : ''}`} aria-live="polite">
        {mistake && <Text>{word.picture ? `Think of the ${FIGURES[word.article]}.` : reason(word)}</Text>}
        {!mistake && wordBefore && (
          <>
            {missed.at(-1) === wordBefore ? '' : '✓ '}
            <Sign article={wordBefore.article} /> <span lang="de">{wordBefore.noun}</span>
          </>
        )}
      </p>
      <AnswerButtons onAnswer={answer} disabled={mistake} />
    </section>
  );
}

function ChangePlayer({ before, next, onStart }: { before: Best; next: string; onStart: () => void }) {
  return (
    <Screen title="Race">
      <p className="score">
        {before.name}: {before.score}
      </p>
      <p>
        Now give the device to {next}. You need more than {before.score} to win.
      </p>
      <div className="actions">
        <button className="plate" type="button" onClick={onStart}>
          {next} starts
        </button>
      </div>
    </Screen>
  );
}

function End({ results, onAgain }: { results: Result[]; onAgain: () => void }) {
  return (
    <Screen title="Race">
      <p className="score">{endText(results)}</p>
      {results.map((result, i) => (
        <LookAgain key={i} result={result} showName={results.length > 1} />
      ))}
      <div className="actions">
        <button className="plate" type="button" onClick={onAgain}>
          Race again
        </button>
      </div>
    </Screen>
  );
}

function endText([first, second]: Result[]): string {
  if (!second) return `${first.score} right`;
  if (first.score === second.score) return `${first.score}:${second.score}. Nobody wins, play again!`;
  const [winner, loser] = first.score > second.score ? [first, second] : [second, first];
  return `${winner.name} wins, ${winner.score}:${loser.score}`;
}

// The mistakes, sorted by pattern. So the player knows which card to read again.
function LookAgain({ result: { name, missed }, showName }: { result: Result; showName: boolean }) {
  const byPattern = mistakesByPattern(missed);
  const pictures = missed.filter((word) => word.picture);
  const title = missed.length === 0 ? 'no mistakes!' : 'look at these again';
  return (
    <>
      <h2>{showName ? `${name}: ${title}` : title[0].toUpperCase() + title.slice(1)}</h2>
      {byPattern.length > 0 && (
        <PatternLinks
          items={byPattern.map(({ pattern, count }) => ({
            pattern,
            note: count === 1 ? '1 mistake' : `${count} mistakes`,
          }))}
        />
      )}
      {pictures.length > 0 && (
        <ul className="word-list">
          {pictures.map((word) => (
            <WordLine key={word.noun} word={{ ...word, why: word.picture!.scene }} />
          ))}
        </ul>
      )}
    </>
  );
}

// Keep the 5 best scores. Every name is there only once.
function keepBest({ name, score }: Best) {
  const best = load<Best[]>('race-best', []);
  const old = best.find((item) => item.name === name)?.score ?? 0;
  const others = best.filter((item) => item.name !== name);
  const sorted = [...others, { name, score: Math.max(old, score) }].sort((a, b) => b.score - a.score);
  save('race-best', sorted.slice(0, 5));
}

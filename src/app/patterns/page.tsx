import type { Metadata } from 'next';
import { PATTERNS } from '../../data/patterns.ts';
import { Screen } from '../../components/Screen.tsx';
import { PatternLinks } from '../../components/Words.tsx';

export const metadata: Metadata = { title: 'Learn the patterns' };

export default function PatternsPage() {
  return (
    <Screen title="Learn the patterns">
      <p>You see a new word. Ask these questions in this order:</p>
      <ol>
        <li>Is it a person?</li>
        <li>Is it a long word? Look at the last word.</li>
        <li>What is the ending?</li>
      </ol>
      <PatternLinks items={PATTERNS.map((pattern) => ({ pattern }))} />
    </Screen>
  );
}

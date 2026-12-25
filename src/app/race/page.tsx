import type { Metadata } from 'next';
import { RaceGame } from '../../components/RaceGame.tsx';

export const metadata: Metadata = { title: 'Race' };

export default function Page() {
  return <RaceGame />;
}

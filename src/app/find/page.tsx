import type { Metadata } from 'next';
import { FindGame } from '../../components/FindGame.tsx';

export const metadata: Metadata = { title: 'Find the pattern' };

export default function Page() {
  return <FindGame />;
}

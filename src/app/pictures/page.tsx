import type { Metadata } from 'next';
import { PictureGame } from '../../components/PictureGame.tsx';

export const metadata: Metadata = { title: 'Crazy pictures' };

export default function Page() {
  return <PictureGame />;
}

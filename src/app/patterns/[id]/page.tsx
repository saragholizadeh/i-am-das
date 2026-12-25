import type { Metadata } from 'next';
import type { PatternId } from '../../../types.ts';
import { PATTERNS, patternById } from '../../../data/patterns.ts';
import { PatternCard } from '../../../components/PatternCard.tsx';

interface Props {
  params: Promise<{ id: PatternId }>;
}

// The build makes one page for every pattern, for example /patterns/ung.
export function generateStaticParams() {
  return PATTERNS.map(({ id }) => ({ id }));
}

// All other addresses, like /patterns/hello, show "page not found".
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { signs } = patternById((await params).id);
  return { title: signs.map(({ text, article }) => (article ? `${text} = ${article}` : text)).join(', ') };
}

export default async function PatternPage({ params }: Props) {
  const { id } = await params;
  return <PatternCard key={id} id={id} />;
}

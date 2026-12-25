import type { ReactNode } from 'react';
import Link from 'next/link';

interface Props {
  title: ReactNode;
  back?: { text: string; href: string };
  children: ReactNode;
}

// The frame of every screen: a link back, the title, then the content.
export function Screen({ title, back = { text: 'Home', href: '/' }, children }: Props) {
  return (
    <section className="screen">
      <Link className="back" href={back.href}>
        ← {back.text}
      </Link>
      <h1>{title}</h1>
      {children}
    </section>
  );
}

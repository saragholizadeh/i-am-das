import type { Article } from '../types.ts';

// A street sign with the article. Each article has its own colour AND its own shape.
// Why: some people cannot see the difference between red and green.
export function Sign({ article }: { article: Article }) {
  return (
    <span className={`sign sign-${article}`} lang="de">
      {article}
    </span>
  );
}

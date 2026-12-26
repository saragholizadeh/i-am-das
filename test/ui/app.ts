import { expect, test as base, type Page } from '@playwright/test';
import { PATTERNS } from '../../src/data/patterns.ts';
import { ALL_WORDS } from '../../src/games.ts';
import { ARTICLES, type Article, type Word } from '../../src/types.ts';

// Helpers for the click tests. They read the noun on the page and know the right article.

export { expect };

const WORDS = new Map(
  [...PATTERNS.flatMap((pattern) => pattern.watchOut), ...ALL_WORDS].map((word) => [word.noun, word]),
);

// Every test also fails if there is an error, a broken link or a request to another website.
export const test = base.extend<{ noProblems: void }>({
  noProblems: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(String(error)));
      page.on('request', (request) => {
        const url = request.url();
        if (!url.startsWith(baseURL!) && !url.startsWith('data:')) problems.push(`other website: ${url}`);
      });
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
      });
      // The page gets its own clock. So a test can jump forward and nobody has to wait.
      await page.clock.install();
      await use();
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export function findWord(noun: string): Word {
  const word = WORDS.get(noun);
  if (!word) throw new Error(`The app shows an unknown word: "${noun}"`);
  return word;
}

// The noun on the yellow town sign.
export async function currentWord(page: Page): Promise<Word> {
  return findWord((await page.locator('.town-noun [lang=de]:not(.sign)').textContent())!);
}

export function wrongArticle(word: Word): Article {
  return ARTICLES.find((article) => article !== word.article)!;
}

export async function answer(page: Page, article: Article): Promise<void> {
  await page.locator('.answer', { has: page.locator(`.sign-${article}`) }).click();
}

export async function press(page: Page, name: string): Promise<void> {
  await page.getByRole('button', { name, exact: true }).click();
}

// The button for the next step sleeps for a moment (see NextButton). The test jumps over this time.
export async function pressNext(page: Page, name: string): Promise<void> {
  await page.clock.fastForward(500);
  await press(page, name);
}

// Plays a quiz to the end. "mistakes" are the numbers of the questions with a wrong answer.
export async function playQuiz(page: Page, mistakes: number[] = []): Promise<{ right: number; count: number }> {
  const step = page.locator('.step');
  await expect(step).toHaveText(/^1 of \d+$/);
  const count = Number((await step.textContent())!.split(' ').at(-1));
  for (let i = 1; i <= count; i++) {
    await expect(step).toHaveText(`${i} of ${count}`);
    const word = await currentWord(page);
    const isMistake = mistakes.includes(i);
    await answer(page, isMistake ? wrongArticle(word) : word.article);
    await expect(page.locator('.feedback strong')).toHaveText(isMistake ? `No, it is ${word.article}.` : 'Yes!');
    await pressNext(page, i === count ? 'Finish' : 'Next');
  }
  return { right: count - mistakes.length, count };
}

export async function expectNothingTooWide(page: Page, where: string): Promise<void> {
  const tooWide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(tooWide, `${where} is too wide`).toBeLessThanOrEqual(0);
}

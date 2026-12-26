import type { Page } from '@playwright/test';
import { answer, currentWord, expect, press, test, wrongArticle } from './app.ts';

// One turn: some right answers, one mistake, then the time is over. Gives back the nouns.
async function playTurn(page: Page, rightAnswers: number): Promise<string[]> {
  const nouns: string[] = [];
  for (let i = 1; i <= rightAnswers; i++) {
    const word = await currentWord(page);
    nouns.push(word.noun);
    await answer(page, word.article);
    await expect(page.locator('.race-score')).toHaveText(`${i} right`);
  }
  const word = await currentWord(page);
  nouns.push(word.noun);
  await answer(page, wrongArticle(word));
  await expect(page.locator('.town-noun .sign')).toHaveText(word.article);
  await page.clock.fastForward(60_000);
  return nouns;
}

test('two players: turns, different words, the winner and the best scores', async ({ page }) => {
  await page.goto('race/');
  await page.getByLabel('Player 1').fill('Mia');
  await page.getByLabel('Player 2').fill('<b>Tom</b>');
  await press(page, 'Start');
  const first = await playTurn(page, 3);
  await expect(page.locator('.score')).toHaveText('Mia: 3');
  await press(page, '<b>Tom</b> starts');
  const second = await playTurn(page, 4);
  await expect(page.locator('.score')).toHaveText('<b>Tom</b> wins, 4:3');
  expect(first.filter((noun) => second.includes(noun))).toEqual([]);

  await page.reload();
  await expect(page.getByLabel('Player 1')).toHaveValue('Mia');
  await expect(page.locator('ol li')).toHaveText(['<b>Tom</b>: 4', 'Mia: 3']);
});

test('one player, also when the browser does not save anything', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked');
      },
    });
  });
  await page.goto('race/');
  await press(page, 'Start');
  await playTurn(page, 2);
  await expect(page.locator('.score')).toHaveText('2 right');
  await expect(page.locator('h2')).toHaveText('Look at these again');
});

test('you can leave the race in the middle and come back', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'Race' }).click();
  await press(page, 'Start');
  await expect(page.locator('.race-top')).toBeVisible();
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('I am das');
  await page.clock.fastForward(60_000);
  await page.getByRole('link', { name: 'Race' }).click();
  await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});

test('a key that you hold down is only one answer', async ({ page }) => {
  await page.goto('race/');
  await press(page, 'Start');
  const word = await currentWord(page);
  const key = String(['der', 'die', 'das'].indexOf(word.article) + 1);
  for (let i = 0; i < 5; i++) await page.keyboard.down(key);
  await expect(page.locator('.race-score')).toHaveText('1 right');
});

test('on a small phone the race needs no scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('race/');
  await press(page, 'Start');
  await expect(page.locator('.answers')).toBeVisible();
  const toScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  expect(toScroll).toBeLessThanOrEqual(0);
});

import { PATTERNS, patternById } from '../../src/data/patterns.ts';
import { answer, currentWord, expect, findWord, playQuiz, press, pressNext, test } from './app.ts';

PATTERNS.forEach((pattern, i) => {
  test(`pattern "${pattern.id}": the card, the quiz and the way to the next card`, async ({ page }) => {
    await page.goto(`patterns/${pattern.id}/`);
    await expect(page.locator('.rule')).toHaveText(pattern.rule);
    await press(page, 'Try it');
    // In the quiz the title does not show the pattern.
    await expect(page.locator('h1')).toHaveText('Try it');
    const { right, count } = await playQuiz(page, [2]);
    await expect(page.locator('.score')).toHaveText(`${right} of ${count} right`);

    const next = PATTERNS[i + 1];
    await page.getByRole('link', { name: next ? 'Next pattern' : 'Now play: Find the pattern' }).click();
    await expect(page).toHaveURL(next ? new RegExp(`/patterns/${next.id}/$`) : /\/find\/$/);
  });
});

test('find the pattern: 6 rounds, the first 2 with a mistake', async ({ page }) => {
  await page.goto('find/');
  await press(page, 'Start');
  for (let round = 1; round <= 6; round++) {
    await expect(page.locator('.step')).toHaveText(`${round} of 6`);
    const nouns = await page.locator('.word-noun').allTextContents();
    expect(nouns).toHaveLength(5);
    const { id, clue } = patternById(findWord(nouns[0]).pattern!);
    if (round <= 2) {
      await page.locator('.choice').filter({ hasNotText: clue }).first().click();
      await expect(page.locator('.hint')).toHaveText('Not this one. Look again.');
    }
    await press(page, clue);
    await expect(page.locator('.found')).toBeVisible();
    await pressNext(page, 'Use it on a new word');
    const word = await currentWord(page);
    expect(word.pattern).toBe(id);
    expect(nouns).not.toContain(word.noun);
    await answer(page, word.article);
    await expect(page.locator('.feedback')).toBeVisible();
    await pressNext(page, round === 6 ? 'Finish' : 'Next');
  }
  await expect(page.locator('.score')).toHaveText('4 of 6 found on the first try');
  await expect(page.locator('.pattern-list li')).toHaveCount(2);
});

test('crazy pictures: look at 5 pictures, then remember them', async ({ page }) => {
  await page.goto('pictures/');
  const seen = new Set<string>();
  for (const start of ['Show me 5 pictures', '5 more pictures']) {
    await press(page, start);
    for (let i = 1; i <= 5; i++) {
      await expect(page.locator('.step')).toHaveText(`${i} of 5`);
      const word = await currentWord(page);
      await expect(page.locator('.picture p')).toHaveText(word.picture!.scene);
      seen.add(word.noun);
      await pressNext(page, i === 5 ? 'Now remember them' : 'I can see it. Next');
    }
    await playQuiz(page, [1]);
    await expect(page.locator('.score')).toHaveText('4 of 5 right');
  }
  expect(seen.size).toBe(10);
});

test('keys: 1, 2 and 3 answer, Enter goes on, Ctrl+1 does nothing', async ({ page }) => {
  await page.goto('patterns/ung/');
  await press(page, 'Try it');
  await expect(page.locator('.answers')).toBeVisible();
  await page.keyboard.press('Control+1');
  await expect(page.locator('.feedback')).toHaveCount(0);
  await page.keyboard.press('2');
  await expect(page.locator('.feedback')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.step')).toHaveText(/^2 of/);
});

test('a fast double tap does not skip the reason', async ({ page }) => {
  await page.goto('patterns/ung/');
  await press(page, 'Try it');
  const box = (await page.locator('.answer').nth(1).boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.click(x, y);
  await page.mouse.click(x, y);
  await expect(page.locator('.feedback')).toBeVisible();
  await expect(page.locator('.step')).toHaveText(/^1 of/);
});

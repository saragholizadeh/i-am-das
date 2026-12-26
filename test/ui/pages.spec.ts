import { PATTERNS } from '../../src/data/patterns.ts';
import { expect, expectNothingTooWide, test } from './app.ts';

const PAGES = ['', 'patterns/', 'find/', 'pictures/', 'race/', ...PATTERNS.map(({ id }) => `patterns/${id}/`)];

test('the signs on the home page lead to every part of the app', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveTitle('I am das');
  await expect(page.locator('h1')).toHaveText('I am das');
  for (const name of ['Learn the patterns', 'Find the pattern', 'Crazy pictures', 'Race']) {
    await page.getByRole('link', { name }).click();
    await expect(page.locator('h1')).toHaveText(name);
    await expect(page).toHaveTitle(`${name} · I am das`);
    await page.getByRole('link', { name: 'Home' }).click();
    await expect(page.locator('h1')).toHaveText('I am das');
  }
});

const SCREENS = [
  { name: 'a small phone', width: 320, height: 568 },
  { name: 'a phone', width: 390, height: 780 },
  { name: 'a computer', width: 1280, height: 800 },
];

for (const { name, width, height } of SCREENS) {
  test(`every page fits on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expectNothingTooWide(page, path || 'home');
    }
  });
}

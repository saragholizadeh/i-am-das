# I am das

![alt text](image.png)


learn der, die, das with patterns, unrelated pictures and a 60-second race

**[Play it here](https://saragholizadeh.github.io/i-am-das/)**

It works on phones and computers. No login. It does not send your answers anywhere: your best scores stay in your browser.

**This is just the beginning.** I have plans to make it better and more dynamic, with a database or something.
(It's **die** Datenbank, of course.)

## What can you do?

- **Learn the patterns:** 11 cards with a rule, like "-ung = die", and the words that break it.
- **Find the pattern:** look at 5 words and find the rule yourself.
- **Crazy pictures:** for words without a pattern. Lion = der, ballerina = die, airplane = das.
- **Race:** as many right articles as you can in 60 seconds, for 1 or 2 players.

## Start it on your computer

To play, just open the link above. If you want to change something, you need [Node.js](https://nodejs.org) 22.18 or newer.

```bash
npm install
npm run dev
```

Then open the address you see, normally http://localhost:3000.

**Try your changes on your phone:** your phone and your computer need the same Wi-Fi.
Run `npm run dev:phone` and open the "Network" address on your phone.

## Add a word

1. Open `src/data/words.ts` and add one line to a pattern, for example `die Lösung = solution`.
2. Run `npm test`. It tells you if the word does not fit the pattern or is there twice.

It does not know if the article is right, so please check it in a dictionary.

## How it is made

[Next.js](https://nextjs.org) and TypeScript.

- `src/data/` has the words, patterns and picture stories.
- `src/games.ts` chooses the words for each game.
- `src/components/` has the screens and their parts.
- `src/app/` has one small file for each page.
- `npm run build` makes plain files in the folder `out`. They need no server program.
- `npm run test:ui` plays all the games in a test browser. Before the first time, run `npx playwright install chromium`.
- After every push GitHub runs all the tests and puts the app online.

## Thanks

The idea with the lion, the ballerina and the airplane is from Horst Sperber. The stories and drawings here are new.
The letters on the signs are [Barlow](https://github.com/jpt/barlow), a free font that looks like road signs.
Why I chose these ways to learn: see [RESEARCH.md](RESEARCH.md).

## License

MIT. Yes, even the license has a gender: **die** Lizenz.

If this helps you learn the articles, just do it (better). Copy it, change it, sell it, I don't care.
Only keep my name in the [LICENSE](LICENSE) file, so the nouns know who to blame.

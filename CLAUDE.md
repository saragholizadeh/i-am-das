# I am das

Status (25 Dec 2026): version 1 works. The code is public: https://github.com/saragholizadeh/i-am-das
The app is not online as a web page yet.

This file is public: no personal names and no private folders here.
Private notes are in `CLAUDE.local.md` (git ignores it). Read that file too, if it is there.

## The idea
An app that teaches the German articles (der / die / das) with their rules, plus fun quizzes.

## Decided for version 1 (by the owner, 25 Dec 2026)
- A: pattern cards (the rule, words, exceptions, short quiz).
- B: pictures for words without a pattern: lion = der, ballerina = die, airplane = das.
- F: find the pattern yourself. The owner wants "things that are also coming from a pattern".
- H: 60-second race.
- NOT chosen: C, D, E, G, I (see RESEARCH.md). Do not add them without asking.
- The owner builds this alone. In public texts write "I", not "we".
- The owner decides. Show ideas and small choices first, do not decide big things alone.

## Name and bio (25 Dec 2026)
- Name: **I am das**. It is the owner's own idea. In addresses, package.json and the folder name: `i-am-das`.
  The joke: "I am an it", like das Mädchen. It is also right in German: the noun is "das Ich" (the I, the self).
  Names not taken: mixed words (Daspair), sad words (Hopeless), other worlds (Potato, Cutlery, Yeti).
- Bio on GitHub, in the owner's words: "Each goddamn German noun has a gender, and I have to remember all of them.
  So I made this: learn der, die, das with patterns, unrelated pictures and a 60-second race."
- The owner wrote the first text in the README and added the picture `image.png`. Do not change them back.

## Small choices by Claude (the owner can change them)
- The app text is in simple English.
- The look: German street signs. Every article has a colour AND a shape, because some people cannot see red and green.
- 11 patterns, 149 words. Learning order: people, die, das, der, last word.
- Find the pattern: 6 rounds. Pictures: 5 at a time. Pattern quiz: 5 or 6 words, usually 2 of them with another article.
- Race: a mistake costs 1.6 seconds. Two players take turns on one device and get different words.

## What the owner wants (25 Dec 2026)
- Main feature: learn articles WITH their rules, also the strange ones (das Mädchen, because of -chen), plus fun quizzes.
- For everyone, open source.
- Must work on phone and computer.
- Not sure yet: web page, browser plugin or Android APK, and where to host it.

## How it is built
- A web app: Next.js (React) with TypeScript. The owner chose both.
- The build makes plain files ("static export"). Why: it needs no server, so GitHub Pages can host it later.
- Version 1 has no login, no AI and no database.
- The owner's plan (25 Dec 2026): this is just the beginning. Later the app should be better and more dynamic, "with some db or something".
  Nothing is decided yet, so ask first. The README only says this in one line. The owner does not want a roadmap there.
  GitHub Pages can only host plain files. A database needs another place with a server.
- The code is public on GitHub. Later: GitHub Pages and an icon on the phone (PWA). Ask first.
- Do not copy the Momente word list (copyright). The app has its own A1 list.
- github.com/gambolputty/german-nouns is only used to check the articles. Do not copy it.
- Colours like in Momente: blue = der, green = das, red = die.
- Licence: MIT. Do not change the text in `LICENSE`, so GitHub recognises it. The funny short version is in the README.

## Similar projects
- wetterkrank/dasbot (Telegram bot, spaced repetition), digitapex/DerDieDas (Android), alexpovel/derdiedas (web game).
- Their READMEs do not mention teaching rules. Some closed App Store apps do.

## For AI tools
- Next.js 16.5 is new. Its docs are in `node_modules/next/dist/docs/`. Read them before you change Next.js code.
- After a change run: `npm test`, `npm run check` and `npm run build`.
- The words are in `src/data/words.ts`. Check every new article in a dictionary, the tests cannot do that.

## Next step
The owner and a friend test version 1. Write here what is good and what is not.

import type { Article, PatternId, Word } from '../types.ts';

// All words that follow a pattern. This list was written for this app, not copied from a book.
// One word per line: "die Wohnung = apartment". So everybody can add words easily.
// The first 5 words of a pattern are the examples on its card.
const LISTS: Record<PatternId, string> = {
  // Women and men take turns, so the card shows both.
  people: `
    die Frau = woman
    der Mann = man
    die Lehrerin = teacher (woman)
    der Lehrer = teacher (man)
    die Mutter = mother
    der Vater = father
    die Schwester = sister
    der Bruder = brother
    die Tochter = daughter
    der Sohn = son
    die Ärztin = doctor (woman)
    der Arzt = doctor (man)
    die Freundin = friend (woman)
    der Freund = friend (man)
    die Kellnerin = waitress
    der Kellner = waiter
  `,
  e: `
    die Lampe = lamp
    die Tasche = bag
    die Blume = flower
    die Straße = street
    die Schule = school
    die Küche = kitchen
    die Tasse = cup
    die Sonne = sun
    die Jacke = jacket
    die Brille = glasses
    die Suppe = soup
    die Katze = cat
    die Woche = week
    die Reise = trip
  `,
  ung: `
    die Wohnung = apartment
    die Zeitung = newspaper
    die Übung = exercise
    die Rechnung = bill
    die Prüfung = exam
    die Einladung = invitation
    die Kleidung = clothes
    die Heizung = heating
    die Meinung = opinion
  `,
  heit: `
    die Krankheit = illness
    die Möglichkeit = possibility
    die Freundschaft = friendship
    die Freiheit = freedom
    die Süßigkeit = something sweet
    die Gesundheit = health
    die Mannschaft = sports team
    die Einheit = unit
    die Nachbarschaft = neighbourhood
  `,
  ion: `
    die Information = information
    die Universität = university
    die Station = station
    die Qualität = quality
    die Lektion = lesson
    die Situation = situation
    die Portion = portion
    die Diskussion = discussion
    die Reaktion = reaction
  `,
  chen: `
    das Brötchen = bread roll
    das Kätzchen = little cat
    das Päckchen = little parcel
    das Häuschen = little house
    das Mädchen = girl
    das Würstchen = little sausage
    das Märchen = fairy tale
    das Hündchen = little dog
    das Hähnchen = chicken (food)
  `,
  verbs: `
    das Essen = food, eating
    das Schwimmen = swimming
    das Kochen = cooking
    das Lesen = reading
    das Leben = life
    das Einkaufen = shopping
    das Rauchen = smoking
    das Lernen = learning
    das Treffen = meeting
    das Tanzen = dancing
  `,
  ge: `
    das Geschenk = present
    das Getränk = drink
    das Gemüse = vegetables
    das Gepäck = luggage
    das Gespräch = conversation
    das Geschäft = shop
    das Geschirr = dishes
    das Gebäude = building
    das Gewitter = thunderstorm
  `,
  time: `
    der Montag = Monday
    der Mai = May
    der Sommer = summer
    der Abend = evening
    der Januar = January
    der Freitag = Friday
    der Winter = winter
    der August = August
    der Morgen = morning
    der Herbst = autumn
    der Sonntag = Sunday
    der Frühling = spring
  `,
  weather: `
    der Regen = rain
    der Schnee = snow
    der Wind = wind
    der Nebel = fog
    der Sturm = storm
    der Hagel = hail
    der Blitz = lightning
    der Donner = thunder
  `,
  // Long words also show their last word after "<".
  last: `
    der Schreibtisch = desk < der Tisch
    das Krankenhaus = hospital < das Haus
    die Straßenbahn = tram < die Bahn
    der Kühlschrank = fridge < der Schrank
    das Schlafzimmer = bedroom < das Zimmer
    die Speisekarte = menu < die Karte
    der Apfelkuchen = apple cake < der Kuchen
    das Wörterbuch = dictionary < das Buch
    die Haustür = front door < die Tür
    der Geburtstag = birthday < der Tag
    das Fahrrad = bicycle < das Rad
    die Zahnbürste = toothbrush < die Bürste
    der Regenschirm = umbrella < der Schirm
    das Wochenende = weekend < das Ende
  `,
};

function readLine(line: string, pattern: PatternId): Word {
  const found = line.trim().match(/^(der|die|das) (\S+) = ([^<]+?)(?: < (der|die|das) (\S+))?$/);
  if (!found) throw new Error(`This line has a mistake: "${line.trim()}"`);
  const [, article, noun, meaning, lastArticle, lastNoun] = found;
  const word: Word = { article: article as Article, noun, meaning, pattern };
  if (lastNoun) word.last = { article: lastArticle as Article, noun: lastNoun };
  return word;
}

export const PATTERN_WORDS: Word[] = Object.entries(LISTS).flatMap(([pattern, text]) =>
  text
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => readLine(line, pattern as PatternId)),
);

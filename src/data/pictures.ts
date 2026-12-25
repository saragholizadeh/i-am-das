import type { Article, Picture, Word } from '../types.ts';

// Each article has one figure. The idea is from Horst Sperber, the stories here are our own.
export const FIGURES: Record<Article, string> = { der: 'lion', die: 'ballerina', das: 'airplane' };

// Words that do not follow a pattern. You remember them with a crazy picture.
function pictureWord(
  article: Article,
  noun: string,
  meaning: string,
  emoji: string,
  place: Picture['place'],
  scene: string,
): Word {
  return { article, noun, meaning, picture: { emoji, place, scene } };
}

export const PICTURE_WORDS: Word[] = [
  // The lion: der
  pictureWord('der', 'Käse', 'cheese', '🧀', 'head', 'The lion hides cheese in his hair. He smells very bad.'),
  pictureWord('der', 'Kuchen', 'cake', '🎂', 'head', 'The lion wears a birthday cake as a hat.'),
  pictureWord('der', 'Kaffee', 'coffee', '☕', 'mouth', 'The lion drinks coffee at night. Now he cannot sleep.'),
  pictureWord('der', 'Apfel', 'apple', '🍎', 'mouth', 'The lion bites an apple. He is a vegetarian now.'),
  pictureWord('der', 'Fisch', 'fish', '🐟', 'mouth', 'The lion brushes his teeth with a fish.'),
  pictureWord('der', 'Stuhl', 'chair', '🪑', 'head', 'The lion has a chair on his head. Please sit down!'),
  pictureWord('der', 'Schlüssel', 'key', '🔑', 'mouth', 'The lion ate your key. You cannot go home.'),
  pictureWord('der', 'Koffer', 'suitcase', '🧳', 'beside', 'The lion goes on holiday. His hair needs its own suitcase.'),
  pictureWord('der', 'Zug', 'train', '🚆', 'mouth', 'The lion eats the train. Your train is late today.'),
  pictureWord('der', 'Hund', 'dog', '🐕', 'beside', 'The lion has a little dog. The dog is the boss.'),

  // The ballerina: die
  pictureWord('die', 'Tür', 'door', '🚪', 'beside', 'The ballerina opens the door with one toe.'),
  pictureWord('die', 'Uhr', 'clock', '⏰', 'under', 'The ballerina dances on the clock. Tick, tock, tick, tock!'),
  pictureWord('die', 'Hand', 'hand', '✋', 'under', 'The ballerina dances on your hand. It tickles!'),
  pictureWord('die', 'Stadt', 'city', '🏙️', 'under', 'A giant ballerina jumps over the city.'),
  pictureWord('die', 'Kartoffel', 'potato', '🥔', 'beside', 'The ballerina dances with a potato. They are in love.'),
  pictureWord('die', 'Butter', 'butter', '🧈', 'under', 'The ballerina steps on the butter. Oh no, she slides away!'),
  pictureWord('die', 'Milch', 'milk', '🥛', 'hands', 'The ballerina turns very fast with a glass of milk. Now everybody is wet.'),
  pictureWord('die', 'Maus', 'mouse', '🐭', 'beside', 'The ballerina teaches a mouse to dance. The mouse is better.'),
  pictureWord('die', 'Ampel', 'traffic light', '🚦', 'beside', 'The ballerina dances at the traffic light. All the cars stop and watch.'),
  pictureWord('die', 'Nacht', 'night', '🌃', 'under', 'The ballerina dances all night on the roof. The neighbours are angry.'),

  // The airplane: das
  pictureWord('das', 'Bett', 'bed', '🛏️', 'on', 'The airplane sleeps in your bed. It is very loud.'),
  pictureWord('das', 'Auto', 'car', '🚗', 'on', 'The airplane is tired today. It takes the car.'),
  pictureWord('das', 'Haus', 'house', '🏠', 'under', 'The airplane lands on your house. Hello, neighbour!'),
  pictureWord('das', 'Buch', 'book', '📖', 'nose', 'The airplane reads a book: "How to fly".'),
  pictureWord('das', 'Brot', 'bread', '🍞', 'top', 'The airplane carries a giant bread. A thousand birds follow it.'),
  pictureWord('das', 'Ei', 'egg', '🥚', 'under', 'The airplane lays an egg. Nobody knows why.'),
  pictureWord('das', 'Handy', 'mobile phone', '📱', 'nose', 'The airplane is on the phone: "I am landing now!"'),
  pictureWord('das', 'Hemd', 'shirt', '👔', 'nose', 'The airplane wears a shirt. It has a job interview today.'),
  pictureWord('das', 'Auge', 'eye', '👁️', 'face', 'The airplane has one big eye. It sees you!'),
  pictureWord('das', 'Fenster', 'window', '🪟', 'nose', 'The airplane knocks on your window. "Can I come in?"'),
];

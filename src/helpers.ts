// Mix a list. Gives back a new list, the old one stays the same.
export function shuffle<T>(list: readonly T[]): T[] {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

// All GitHub Pages of one person share the same storage. So every key starts with the name of the app.
const APP = 'i-am-das:';

// Save small things in the browser of this device, for example the best scores.
// Some browsers block this in private mode. Then the app still works, it just forgets.
export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(APP + key, JSON.stringify(value));
  } catch {
    // Nothing to do: saving is not possible here.
  }
}

export function load<T>(key: string, fallback: T): T {
  try {
    const text = localStorage.getItem(APP + key);
    return text ? (JSON.parse(text) as T) : fallback;
  } catch {
    return fallback;
  }
}

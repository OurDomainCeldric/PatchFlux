export type SavedCard = { id: string; reversed: boolean };
export type DailyCard = { date: string; card: SavedCard };
export type JournalEntry = {
  id: string;
  createdAt: string;
  text: string;
  cards: SavedCard[];
  spread: "single" | "three" | "daily";
};

const DAILY_KEY = "patchflux.tarot.daily.v1";
const JOURNAL_KEY = "patchflux.tarot.journal.v1";

function objectWithKeys(value: unknown, keys: string[]): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) return false;
  const actual = Reflect.ownKeys(value);
  return actual.length === keys.length && keys.every((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return descriptor !== undefined && descriptor.enumerable && "value" in descriptor;
  });
}

function validDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return year > 0 && month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1];
}

function validTimestamp(value: string): boolean {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!match || !validDate(match[1])) return false;
  const [, , hours, minutes, seconds, zone] = match;
  if (Number(hours) > 23 || Number(minutes) > 59 || Number(seconds) > 59) return false;
  if (zone === "Z") return true;
  const zoneHours = Number(zone.slice(1, 3));
  const zoneMinutes = Number(zone.slice(4, 6));
  return zoneHours <= 14 && zoneMinutes <= 59 && (zoneHours !== 14 || zoneMinutes === 0);
}

function validCard(value: unknown): value is SavedCard {
  return objectWithKeys(value, ["id", "reversed"])
    && typeof value.id === "string" && value.id.trim().length > 0
    && typeof value.reversed === "boolean";
}

function validDaily(value: unknown): value is DailyCard {
  return objectWithKeys(value, ["date", "card"])
    && typeof value.date === "string" && validDate(value.date)
    && validCard(value.card);
}

function validArray<T>(value: unknown, validate: (item: unknown) => item is T): value is T[] {
  if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype
    || Reflect.ownKeys(value).length !== value.length + 1) return false;
  for (let index = 0; index < value.length; index++) {
    const descriptor = Object.getOwnPropertyDescriptor(value, index);
    if (!descriptor || !descriptor.enumerable || !("value" in descriptor) || !validate(descriptor.value)) return false;
  }
  return true;
}

function validEntry(value: unknown): value is JournalEntry {
  return objectWithKeys(value, ["id", "createdAt", "text", "cards", "spread"])
    && typeof value.id === "string" && value.id.trim().length > 0
    && typeof value.createdAt === "string" && validTimestamp(value.createdAt)
    && typeof value.text === "string"
    && validArray(value.cards, validCard)
    && (value.spread === "single" || value.spread === "three" || value.spread === "daily");
}

function requireDaily(value: unknown): asserts value is DailyCard {
  if (!validDaily(value)) throw new TypeError("Invalid daily tarot card");
}

function requireJournal(value: unknown): asserts value is JournalEntry[] {
  if (!validArray(value, validEntry)) {
    throw new TypeError("Invalid tarot journal");
  }
}

export function readDaily(storage: Storage): DailyCard | null {
  const raw = storage.getItem(DAILY_KEY);
  if (raw === null) return null;
  const value: unknown = JSON.parse(raw);
  requireDaily(value);
  return value;
}

export function writeDaily(storage: Storage, daily: DailyCard): void {
  requireDaily(daily);
  storage.setItem(DAILY_KEY, JSON.stringify(daily));
}

export function deleteDaily(storage: Storage): void {
  storage.removeItem(DAILY_KEY);
}

export function readJournal(storage: Storage): JournalEntry[] {
  const raw = storage.getItem(JOURNAL_KEY);
  if (raw === null) return [];
  const value: unknown = JSON.parse(raw);
  requireJournal(value);
  return value;
}

export function writeJournal(storage: Storage, entries: JournalEntry[]): void {
  requireJournal(entries);
  storage.setItem(JOURNAL_KEY, JSON.stringify(entries));
}

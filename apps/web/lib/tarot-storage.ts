export type SavedCard = { id: string; reversed: boolean };
export type DailyCard = { date: string; card: SavedCard };

const DAILY_KEY = "patchflux.tarot.daily.v1";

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

function requireDaily(value: unknown): asserts value is DailyCard {
  if (!validDaily(value)) throw new TypeError("Invalid daily tarot card");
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

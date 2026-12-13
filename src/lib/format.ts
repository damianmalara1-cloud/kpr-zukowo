/** Daty meczów trzymamy jako RRRR-MM-DD; południe UTC, żeby strefa serwera nie przesunęła dnia. */
const day = (date: string) => new Date(`${date}T12:00:00Z`);

export const formatLongDate = (date: string) =>
  day(date).toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const formatDayNumber = (date: string) =>
  day(date).toLocaleDateString("pl-PL", { day: "numeric", timeZone: "UTC" });

export const formatMonthShort = (date: string) =>
  day(date).toLocaleDateString("pl-PL", { month: "short", timeZone: "UTC" }).replace(".", "");

export const formatYear = (date: string) => date.slice(0, 4);

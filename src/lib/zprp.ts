/**
 * Odczyt z rozgrywki.zprp.pl: terminarz/wyniki, tabela i strzelcy.
 * ZPRP nie ma API dla klubów, więc czytamy HTML. Każde zapytanie jest cache'owane na godzinę.
 * Gdy ZPRP zmieni wygląd strony albo nie odpowiada, funkcje zwracają pusty wynik,
 * a strona pokazuje odnośnik do ZPRP zamiast danych.
 */
import { ZPRP_LEAGUE, ZPRP_TEAM_ID, isClub } from "./club";

const BASE = "https://rozgrywki.zprp.pl/";
const REVALIDATE = 3600;
const L = ZPRP_LEAGUE;

export interface ClubMatch {
  /** numer meczu w ZPRP */
  id: string;
  /** RRRR-MM-DD */
  date: string;
  /** GG:MM albo "" gdy ZPRP nie podał godziny */
  time: string;
  /** ZPRP nie podał jeszcze terminu: data to początek kolejki */
  tbc: boolean;
  venue: string;
  home: string;
  away: string;
  isHome: boolean;
  opponent: string;
  scoreHome: number | null;
  scoreAway: number | null;
  url: string;
}

export interface TableRow {
  position: number;
  name: string;
  /** herb klubu z bazy ZPRP, gdy jest */
  logo: string | null;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

export interface Scorer {
  position: number;
  name: string;
  club: string;
  matches: number;
  goals: number;
}

async function get(query: string): Promise<string> {
  const res = await fetch(BASE + query, { next: { revalidate: REVALIDATE, tags: ["zprp"] } });
  if (!res.ok) throw new Error(`ZPRP ${res.status}`);
  return res.text();
}

const decode = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const league = `?Sezon=${L.sezon}&Rozgrywki=${L.rozgrywki}`;

/** Wszystkie kolejki rozgrywek (obie rundy). */
async function rounds(): Promise<{ runda: string; kolejka: string }[]> {
  const pairsOf = (html: string) =>
    [...html.matchAll(/Runda=(\d+)&amp;Kolejka=(\d+)/g)].map((m) => `${m[1]}:${m[2]}`);
  const found = new Set(pairsOf(await get(league)));
  // każda runda ma własne menu kolejek: dociągamy je z pierwszej znalezionej kolejki tej rundy
  const byRound = new Map<string, string>();
  for (const p of found) {
    const [r, k] = p.split(":");
    if (!byRound.has(r)) byRound.set(r, k);
  }
  for (const [r, k] of byRound) {
    for (const p of pairsOf(await get(`${league}&Runda=${r}&Kolejka=${k}`))) found.add(p);
  }
  return [...found].map((p) => {
    const [runda, kolejka] = p.split(":");
    return { runda, kolejka };
  });
}

interface RawMatch {
  id: string;
  date: string;
  time: string;
  tbc: boolean;
  venue: string;
  home: string;
  away: string;
  scoreHome: number | null;
  scoreAway: number | null;
}

function parseRound(html: string, kolejka: string): RawMatch[] {
  // „Kolejka 7 (24-25.10.2026)", „(31.10-01.11.2026)" albo jeden dzień „(06.12.2026)":
  // początek kolejki dla meczów bez terminu. Bywa, że menu nie ma dat: wtedy roundDate = "".
  const label = new RegExp(`Kolejka=${kolejka}">Kolejka \\d+<br><small>\\(([^)]*)\\)`).exec(html)?.[1] ?? "";
  const range = /(\d\d)(?:\.(\d\d))?\s*-\s*\d\d\.(\d\d)\.(\d{4})/.exec(label);
  const single = /(\d\d)\.(\d\d)\.(\d{4})/.exec(label);
  const roundDate = range
    ? `${range[4]}-${range[2] ?? range[3]}-${range[1]}`
    : single
      ? `${single[3]}-${single[2]}-${single[1]}`
      : "";

  const out: RawMatch[] = [];
  const parts = html.split(/(?=<a href="\?Sezon=\d+&Rozgrywki=\d+&Mecz=\d+" target="_blank">\s*[A-Z])/);
  for (const p of parts.slice(1)) {
    const id = /Mecz=(\d+)"/.exec(p)?.[1];
    const teams = [...p.matchAll(/Druzyna=\d+&Rozgrywki=\d+">\s*([^<]+?)\s*<\/a>/g)].map((m) => decode(m[1]));
    if (!id || teams.length < 2) continue;
    // Termin stoi w komórce przed nazwami drużyn. Szukanie w całym fragmencie łapało u ostatniego meczu
    // kolejki datę i godzinę z zegara w stopce ZPRP: mecz bez terminu dostawał „dziś, teraz".
    const head = p.slice(0, Math.max(0, p.indexOf("Druzyna=")));
    const dt = /(\d\d)\.(\d\d)\.(\d{4})\s+(\d\d:\d\d)?/.exec(head);
    if (!dt && !roundDate) continue;
    const score = /<big><b>([^<]*)<\/b><\/big>/.exec(p)?.[1].match(/\d+/g) ?? [];
    const venue = /<a title="([^"]*)"/.exec(p)?.[1];
    out.push({
      id,
      date: dt ? `${dt[3]}-${dt[2]}-${dt[1]}` : roundDate,
      time: dt?.[4] ?? "",
      tbc: !dt,
      venue: venue ? decode(venue).split(",")[0] : "",
      home: teams[0],
      away: teams[1],
      scoreHome: score.length >= 2 ? Number(score[0]) : null,
      scoreAway: score.length >= 2 ? Number(score[1]) : null,
    });
  }
  return out;
}

/** Mecze naszego zespołu w sezonie, od najwcześniejszego. Pusta lista, gdy ZPRP nie odpowiada. */
export async function fetchClubMatches(): Promise<ClubMatch[]> {
  try {
    const list = await rounds();
    const pages = await Promise.all(
      list.map(async (r) => parseRound(await get(`${league}&Runda=${r.runda}&Kolejka=${r.kolejka}`), r.kolejka)),
    );
    const byId = new Map<string, RawMatch>();
    for (const m of pages.flat()) byId.set(m.id, m);
    return [...byId.values()]
      .filter((m) => isClub(m.home) || isClub(m.away))
      .map((m) => {
        const isHome = isClub(m.home);
        return {
          ...m,
          isHome,
          opponent: isHome ? m.away : m.home,
          url: `${BASE}${league}&Mecz=${m.id}`,
        };
      })
      .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  } catch {
    return [];
  }
}

const rawRows = (html: string) =>
  [...html.matchAll(/<tr\s+class="(?:even|odd)"[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) => r[1]);

const cellsOf = (row: string) => [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => decode(c[1]));

const n = (s: string) => parseInt(s, 10) || 0;

export async function fetchTable(): Promise<TableRow[]> {
  try {
    return rawRows(await get(`${league}&Tabela=6`))
      .map((row) => ({ c: cellsOf(row), logoId: /klub_logo\/(\d+)\.jpg/.exec(row)?.[1] }))
      .filter(({ c }) => c.length >= 12)
      .map(({ c, logoId }, i) => ({
        position: n(c[0]) || i + 1,
        name: c[1],
        logo: logoId && logoId !== "0" ? `https://baza.zprp.pl/klub_logo/${logoId}.jpg` : null,
        played: n(c[3]),
        wins: n(c[4]),
        // kolumny Rw/Rp: remisy rozstrzygnięte w karnych na korzyść/niekorzyść
        draws: n(c[6]) + n(c[7]),
        losses: n(c[5]),
        goalsFor: n(c[8]),
        goalsAgainst: n(c[9]),
        points: n(c[11]),
      }));
  } catch {
    return [];
  }
}

/** „HARDZINA Bartosz" → „Bartosz Hardzina" */
function personName(raw: string): string {
  const m = /^(.+?)\s+(\S+)$/.exec(raw);
  if (!m) return raw;
  const surname = m[1].toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase());
  return `${m[2]} ${surname}`;
}

export async function fetchScorers(): Promise<Scorer[]> {
  try {
    return rawRows(await get(`${league}&Tabela3=1`))
      .map(cellsOf)
      .filter((c) => c.length >= 6)
      .map((c, i) => ({
        position: n(c[0]) || i + 1,
        name: personName(c[2]),
        club: c[3],
        matches: n(c[4]),
        goals: n(c[5]),
      }));
  } catch {
    return [];
  }
}

export interface Player {
  /** „Grzegorz Dorsz" */
  name: string;
  /** pozycja wg ZPRP: Bramkarz, Rozgrywający, Skrzydłowy, Obrotowy */
  position: string;
  /** numer z koszulki z ostatnich protokołów meczowych; null, gdy zawodnik w nich nie grał */
  number: number | null;
}

/** Numery koszulek naszego zespołu z protokołu jednego meczu: NAZWISKO → numer. */
async function jerseyNumbers(match: ClubMatch): Promise<Map<string, number>> {
  const html = await get(`${league}&Mecz=${match.id}`);
  // protokół ma dwie tabele składów: pierwsza gospodarzy, druga gości
  const table = html.split('id="resultsData"')[match.isHome ? 1 : 2]?.split("</table>")[0] ?? "";
  const out = new Map<string, number>();
  for (const row of table.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const surname = />\s*(?:<img[^>]*>\s*)*([A-ZĄĆĘŁŃÓŚŹŻ][A-ZĄĆĘŁŃÓŚŹŻ' -]+?)\s*</.exec(row[1])?.[1];
    const num = /id="circle">\s*(\d+)/.exec(row[1])?.[1];
    if (surname && num) out.set(surname.trim(), Number(num));
  }
  return out;
}

/** Kadra zgłoszona do rozgrywek (strona drużyny w ZPRP). Pusta lista, gdy ZPRP nie odpowiada. */
export async function fetchRoster(): Promise<Player[]> {
  try {
    const html = await get(`?Sezon=${L.sezon}&Druzyna=${ZPRP_TEAM_ID}&Rozgrywki=${L.rozgrywki}`);
    const list = html.split('id="clubsList"')[1]?.split("</table>")[0] ?? "";
    const players = [...list.matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
      .map((r) => [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => decode(c[1])))
      // komórki: lp., zdjęcie, NAZWISKO Imię, data urodzenia, wzrost/waga, pozycja
      .filter((c) => c.length >= 6 && c[2] && c[5])
      .map((c) => ({ raw: c[2], position: c[5] }));

    // numery z trzech ostatnich rozegranych meczów (nowsze wygrywają)
    const numbers = new Map<string, number>();
    try {
      const played = (await fetchClubMatches()).filter((m) => m.scoreHome !== null).slice(-3);
      for (const m of played) for (const [k, v] of await jerseyNumbers(m)) numbers.set(k, v);
    } catch {
      // bez numerów kadra i tak się wyświetli
    }

    return players.map((p) => {
      const surname = /^(.+?)\s+\S+$/.exec(p.raw)?.[1] ?? p.raw;
      return { name: personName(p.raw), position: p.position, number: numbers.get(surname) ?? null };
    });
  } catch {
    return [];
  }
}

/** Mecz liczymy jako nadchodzący do 3 h po rozpoczęciu (albo do końca dnia, gdy brak godziny). */
const MATCH_DURATION_MS = 3 * 60 * 60 * 1000;

export function matchEnd(m: Pick<ClubMatch, "date" | "time">): number {
  // ZPRP podaje czas polski; serwer Vercela liczy w UTC, więc przesuwamy o strefę Europe/Warsaw.
  const start = warsawTime(m.date, m.time || "23:59");
  return start + (m.time ? MATCH_DURATION_MS : 0);
}

/** Mecze bez wyniku, które jeszcze się nie skończyły, od najbliższego. */
export function upcomingMatches(matches: ClubMatch[]): ClubMatch[] {
  const now = Date.now();
  return matches.filter((m) => m.scoreHome === null && matchEnd(m) >= now);
}

/** Czas polski → znacznik UTC (z uwzględnieniem czasu letniego). */
export function warsawTime(date: string, time: string): number {
  const asUtc = Date.parse(`${date}T${time}:00Z`);
  const shown = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
    .formatToParts(asUtc)
    .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  const local = Date.parse(`${shown.year}-${shown.month}-${shown.day}T${shown.hour === "24" ? "00" : shown.hour}:${shown.minute}:00Z`);
  return asUtc - (local - asUtc);
}

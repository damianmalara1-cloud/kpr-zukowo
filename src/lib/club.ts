/** Stałe sezonu. Na nowy sezon wystarczy podmienić wartości tutaj. */
export const CLUB_NAME = "OX System KPR Żukowo";
export const CLUB_SHORT = "KPR Żukowo";
export const SEASON = "2026/2027";
export const LEAGUE_NAME = "Liga Centralna";
/** dopełniacz: „tabela Ligi Centralnej" */
export const LEAGUE_NAME_GEN = "Ligi Centralnej";

/** Parametry rozgrywek w rozgrywki.zprp.pl (Liga Centralna Mężczyzn 2026/2027). */
export const ZPRP_LEAGUE = { sezon: "195", rozgrywki: "12010" };
/** Numer naszego zespołu w tych rozgrywkach (strona drużyny w ZPRP). */
export const ZPRP_TEAM_ID = "15894";
export const ZPRP_URL = `https://rozgrywki.zprp.pl/?Sezon=${ZPRP_LEAGUE.sezon}&Rozgrywki=${ZPRP_LEAGUE.rozgrywki}`;

/** Po tym rozpoznajemy nasz zespół w danych ZPRP, niezależnie od sponsora w nazwie. */
export const isClub = (teamName: string) => /żukowo/i.test(teamName);

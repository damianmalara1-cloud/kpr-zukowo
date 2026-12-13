/**
 * Partnerzy klubu w sezonie 2026/2027.
 * Źródło: lista oznaczeń pod postami na oficjalnym profilu klubu
 * (facebook.com/kprzukowo), stan na 13.12.2026. Nazwy w brzmieniu z Facebooka,
 * skrócone o dopiski opisowe; na stronie wyświetlane wersalikami. Dwie pozycje
 * („el-pl tusk z lapalc", „Beauty Box Pepowo") zostały w pisowni z FB, bo nie udało
 * się potwierdzić pełnej nazwy. Przy zmianie umów wystarczy poprawić tę listę.
 */
export const TITLE_PARTNER = "OX System";

export const PARTNERS: string[] = [
  "OX System",
  "Gmina Żukowo",
  "Mariola Zmudzińska, Burmistrz Gminy Żukowo",
  "Ośrodek Kultury i Sportu w Żukowie",
  "Przewozy Autobusowe GRYF",
  "Hunters Ochrona",
  "SGSC Projekt",
  "FIT DIETA Catering Dietetyczny",
  "Powiat Kartuski",
  "Spółka Komunalna Żukowo",
  "NATA Aqua Minerale",
  "el-pl tusk z lapalc",
  "VERDE Group",
  "Group Pack",
  "ASTE",
  "Boterm Stacja Paliw",
  "ALFA Ubezpieczenia",
  "U Braci",
  "Beauty Box Pepowo",
  "PGZ Stocznia",
  "Pomorski Wojewódzki Związek Piłki Ręcznej",
  "Pomorskie",
];

/** Pakiety partnerskie z oferty klubu opublikowanej na Facebooku (grudzień 2026). */
export interface PartnerPackage {
  name: string;
  price: string;
  period: string;
  benefits: string[];
}

export const PACKAGES: PartnerPackage[] = [
  {
    name: "Partner Tytularny",
    price: "od 100 000 zł",
    period: "rocznie",
    benefits: [
      "Prawo do umieszczenia nazwy sponsora w oficjalnej nazwie drużyny lub wybranego projektu sportowego.",
      "Wyłączność branżowa na poziomie Partnera Tytularnego.",
      "Logo sponsora na froncie koszulek meczowych.",
      "Największa ekspozycja logo na wszystkich materiałach promocyjnych i reklamowych klubu.",
      "Pierwszeństwo w ustalaniu i realizacji wspólnych kampanii marketingowych.",
      "Możliwość wykorzystania zawodników i sztabu szkoleniowego w kampaniach reklamowych firmy.",
      "Dedykowane materiały promocyjne z udziałem zawodników, publikowane na kanałach klubu.",
      "Możliwość organizacji wspólnych wydarzeń promocyjnych i społecznych.",
      "Ekspozycja reklamowa podczas wszystkich wydarzeń organizowanych przez klub.",
      "Indywidualnie przygotowana strategia współpracy i promocji marki.",
      "Możliwość wykorzystania wizerunku klubu w komunikacji marketingowej sponsora.",
    ],
  },
  {
    name: "Partner Platynowy",
    price: "od 60 000 zł",
    period: "rocznie",
    benefits: [
      "Wyłączność branżowa w ramach swojej kategorii.",
      "Logo na koszulkach meczowych w eksponowanym miejscu.",
      "Duża ekspozycja logo na materiałach promocyjnych, stronie internetowej i w mediach społecznościowych.",
      "Dedykowana kampania reklamowa z udziałem zawodników.",
      "Minimum 4 dedykowane publikacje promocyjne w sezonie.",
      "Możliwość wykorzystania wizerunku zawodników w materiałach reklamowych firmy.",
      "Możliwość organizacji wspólnych akcji promocyjnych i konkursów.",
      "Prezentacja firmy podczas wybranych wydarzeń klubowych.",
      "Możliwość przygotowania wspólnego projektu społecznego lub marketingowego.",
      "Zaproszenia VIP na mecze i wydarzenia klubowe.",
    ],
  },
  {
    name: "Partner Złoty",
    price: "od 24 000 zł",
    period: "rocznie",
    benefits: [
      "Logo na stronie internetowej klubu w sekcji partnerów.",
      "Regularna ekspozycja logo w materiałach graficznych dotyczących meczów.",
      "Minimum 3 dedykowane publikacje promujące firmę w sezonie.",
      "Możliwość przygotowania materiału wideo lub rolki reklamowej.",
      "Możliwość przeprowadzenia konkursu dla kibiców z nagrodami ufundowanymi przez sponsora.",
      "Ekspozycja reklamowa podczas wybranych meczów i wydarzeń klubowych.",
      "Możliwość wykorzystania wizerunku wybranego zawodnika w lokalnej kampanii reklamowej.",
      "Możliwość dystrybucji materiałów reklamowych podczas wydarzeń klubowych.",
    ],
  },
  {
    name: "Partner Srebrny",
    price: "od 12 000 zł",
    period: "rocznie",
    benefits: [
      "Logo na stronie internetowej klubu.",
      "Logo w zbiorczych materiałach graficznych prezentujących partnerów.",
      "Logo w wybranych materiałach promocyjnych publikowanych w mediach społecznościowych.",
      "Minimum 2 publikacje z podziękowaniem i prezentacją firmy w sezonie.",
      "Oznaczenie firmy w wybranych postach dotyczących współpracy z partnerami.",
      "Możliwość przekazania materiałów reklamowych do wykorzystania podczas wydarzeń klubowych.",
      "Zaproszenia na wybrane wydarzenia organizowane przez klub.",
    ],
  },
  {
    name: "Partner Meczu",
    price: "od 5 000 zł",
    period: "za mecz",
    benefits: [
      "Tytuł oficjalnego Partnera wybranego meczu.",
      "Logo na grafice zapowiadającej spotkanie.",
      "Dedykowany post przedstawiający Partnera Meczu.",
      "Logo na grafice wynikowej.",
      "Możliwość ekspozycji baneru reklamowego w hali.",
      "Możliwość przeprowadzenia konkursu dla kibiców podczas meczu.",
      "Podziękowanie za współpracę podczas komunikacji pomeczowej.",
    ],
  },
  {
    name: "Partner Zawodnika",
    price: "od 3 000 zł",
    period: "miesięcznie",
    benefits: [
      "Przypisanie firmy do wybranego zawodnika.",
      "Logo sponsora na dedykowanej grafice zawodnika.",
      "Regularne oznaczanie firmy w publikacjach dotyczących zawodnika.",
      "Prezentacja sponsora w materiałach wideo z udziałem zawodnika.",
      "Możliwość wykorzystania wizerunku zawodnika w kampaniach reklamowych firmy.",
      "Dedykowana sesja zdjęciowa lub materiał promocyjny z zawodnikiem w sezonie.",
      "Możliwość organizacji spotkania promocyjnego z zawodnikiem.",
    ],
  },
  {
    name: "Przyjaciel Klubu",
    price: "od 200 zł",
    period: "miesięcznie",
    benefits: [
      "Logo firmy w sekcji Przyjaciele Klubu na stronie internetowej.",
      "Prezentacja firmy w zbiorczym poście przedstawiającym Przyjaciół Klubu.",
      "Możliwość oznaczenia firmy w wybranych publikacjach dotyczących partnerów.",
      "Logo na planszy prezentującej Przyjaciół Klubu podczas wybranych wydarzeń.",
      "Możliwość dołączenia do lokalnej sieci firm wspierających klub.",
    ],
  },
];

/** Obszary ekspozycji z tej samej oferty. */
export const EXPOSURE: { area: string; description: string }[] = [
  {
    area: "Stroje i wyposażenie",
    description: "Logo na wybranych elementach stroju zawodnika lub wyposażenia, zależnie od pakietu i uzgodnionego miejsca.",
  },
  {
    area: "Hala i dzień meczowy",
    description: "Ekspozycja reklamowa w hali, prezentacja partnera podczas wybranych wydarzeń i meczów.",
  },
  {
    area: "Media klubowe",
    description: "Publikacje, oznaczenia partnera i materiały promocyjne w kanałach komunikacji klubu.",
  },
  {
    area: "Relacje i wydarzenia",
    description: "Spotkania partnerów, aktywności VIP oraz wspólne inicjatywy promocyjne.",
  },
];

/** Osoby do kontaktu z oferty partnerskiej klubu. */
export const CONTACTS: { name: string; role: string; phone: string }[] = [
  { name: "Sławomir Scharmach", role: "Prezes Zarządu KPR Żukowo", phone: "784 944 064" },
  { name: "Grażyna Scharmach", role: "Członek Zarządu KPR Żukowo", phone: "888 381 697" },
  { name: "Dominik Zawadzki", role: "Specjalista ds. komunikacji i mediów społecznościowych", phone: "512 543 124" },
];

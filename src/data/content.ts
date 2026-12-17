// Page content. Facts only from veon/client.json (company.products_services, facts C-001…C-009) and design/concept.md.
// No invented numbers: no years of experience, no warranty term, no prices, no reviews.

export const EMAIL = "info@oknakieva.com.ua";
export const SOON = "Розділ у розробці";

/** mailto: with a ready subject and a hint of what to write (R-002). */
export function mailto(subject = "Замір вікон"): string {
  const body = [
    "Добрий день!",
    "Хочу замовити безкоштовний замір.",
    "",
    "Адреса (район або місто):",
    "Кількість вікон:",
    "Зручний час для заміру:",
    "Телефон для зв'язку:",
  ].join("\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface NavItem { label: string; href?: string }
export const NAV: NavItem[] = [
  { label: "Вікна", href: "#lines" },
  { label: "Для кімнати", href: "#rooms" },
  { label: "Послуги", href: "#services" },
  { label: "Як працюємо", href: "#process" },
  { label: "Ціни" },
  { label: "Контакти", href: "#contact" },
];

export interface Param { label: string; value: string; missing?: boolean }
export interface Line { id: string; name: string; profile: string; brand: string; params: Param[] }

// Same rows in the same order for every line (R-004). Rows without data say so plainly.
export const LINES: Line[] = [
  {
    id: "standart",
    name: "Стандарт",
    brand: "REHAU",
    profile: "REHAU Basic-Design",
    params: [
      { label: "Профіль", value: "REHAU Basic-Design, 60\u00A0мм" },
      { label: "Камери", value: "3" },
      { label: "Склопакет", value: "Pilkington" },
      { label: "Фурнітура", value: "Maco, Австрія" },
      { label: "Особливість", value: "теплопровідність k\u00A0=\u00A01,6\u00A0Вт/м²К" },
    ],
  },
  {
    id: "komfort",
    name: "Комфорт",
    brand: "REHAU",
    profile: "REHAU Euro-Design 70",
    params: [
      { label: "Профіль", value: "REHAU Euro-Design 70" },
      { label: "Камери", value: "уточнимо на замірі", missing: true },
      { label: "Склопакет", value: "двокамерний, Pilkington" },
      { label: "Фурнітура", value: "Maco, Австрія" },
      { label: "Особливість", value: "опція «зимове провітрювання»" },
    ],
  },
  {
    id: "premium",
    name: "Преміум",
    brand: "REHAU",
    profile: "REHAU Brillant-Design",
    params: [
      { label: "Профіль", value: "REHAU Brillant-Design" },
      { label: "Камери", value: "5 (6)" },
      { label: "Склопакет", value: "двокамерний, з I-склом і аргоном" },
      { label: "Фурнітура", value: "Maco, Австрія" },
      { label: "Особливість", value: "I-скло та аргон у склопакеті" },
    ],
  },
  {
    id: "antykryza",
    name: "Антикриза",
    brand: "WDS",
    profile: "WDS Trio і WDS 500",
    params: [
      { label: "Профіль", value: "WDS Trio, 60\u00A0мм або WDS 500, 70\u00A0мм" },
      { label: "Камери", value: "3 у Trio, 5 у WDS 500" },
      { label: "Склопакет", value: "уточнимо на замірі", missing: true },
      { label: "Фурнітура", value: "уточнимо на замірі", missing: true },
      { label: "Особливість", value: "бюджетна лінійка, два профілі на вибір" },
    ],
  },
];

export interface Room { id: string; name: string; fact?: string }
export const ROOMS: Room[] = [
  { id: "dytiacha", name: "Дитяча", fact: "Вікно із замком Baby Control на ручці." },
  { id: "kukhnia", name: "Кухня", fact: "Вікно з режимом провітрювання." },
  { id: "spalnia", name: "Спальня", fact: "Вікно з шумоізоляцією." },
  { id: "vitalnia", name: "Вітальня" },
  { id: "kabinet", name: "Кабінет" },
  { id: "studentska", name: "Студентська" },
  { id: "pershyi-poverkh", name: "Перший поверх" },
];
export const ROOM_DEFAULT = "Напишіть, що важливо саме в цій кімнаті. Замірник-консультант підбере профіль і склопакет на місці.";

export interface Step { title: string; text: string; extra?: string[] }
export const STEPS: Step[] = [
  { title: "Консультація", text: "Напишіть, що й де потрібно засклити. Персональний менеджер веде замовлення до кінця." },
  { title: "Замір", text: "Замірник-консультант приїде безкоштовно і розрахує вартість." },
  { title: "Доставка", text: "Закритим транспортом.", extra: ["По Києву безкоштовно", "За містом 5\u00A0грн/км в один бік"] },
  { title: "Монтаж", text: "Встановлення, укоси й підвіконня. Демонтуємо і вивеземо старі вікна, приберемо після роботи." },
  { title: "Гарантія та експлуатація", text: "Гарантійний талон на кожне вікно. Регулювання вікон." },
];

export type TarotApiCard = {
  id: string;
  name: string;
  number: number;
  arcana: "major" | "minor";
  suit: string | null;
  rank: string | null;
  keywords: string[];
  upright: string;
  reversed: string;
  image: string;
};

export type TarotCard = TarotApiCard & {
  thai: string;
  suitThai: string;
};

export const TAROT_DATA_URL =
  "https://tarostarot.com/tarot-card-data/tarot-cards.json";

export const SUIT_NAMES: Record<string, string> = {
  cups: "ถ้วย",
  wands: "ไม้เท้า",
  swords: "ดาบ",
  pentacles: "เหรียญ",
};

export const RANK_NAMES: Record<string, string> = {
  ace: "หนึ่ง",
  two: "สอง",
  three: "สาม",
  four: "สี่",
  five: "ห้า",
  six: "หก",
  seven: "เจ็ด",
  eight: "แปด",
  nine: "เก้า",
  ten: "สิบ",
  page: "เด็กถือไพ่",
  knight: "อัศวิน",
  queen: "ราชินี",
  king: "ราชา",
};

export const MAJOR_THAI: Record<string, string> = {
  "the-fool": "คนพเนจร",
  "the-magician": "นักมายากล",
  "the-high-priestess": "มหาปุโรหิตหญิง",
  "the-empress": "จักรพรรดินี",
  "the-emperor": "จักรพรรดิ",
  "the-hierophant": "มหาปุโรหิต",
  "the-lovers": "คู่รัก",
  "the-chariot": "ราชรถ",
  strength: "พลัง",
  "the-hermit": "ฤๅษี",
  "wheel-of-fortune": "วงล้อแห่งโชคชะตา",
  justice: "ความยุติธรรม",
  "the-hanged-man": "ชายแขวนคอ",
  death: "ความตาย",
  temperance: "การรู้จักประมาณตน",
  "the-devil": "ปีศาจ",
  "the-tower": "หอคอย",
  "the-star": "ดวงดาว",
  "the-moon": "ดวงจันทร์",
  "the-sun": "ดวงอาทิตย์",
  judgement: "การพิพากษา",
  "the-world": "โลก",
};

export const POSITION_NAMES = [
  {
    title: "สิ่งที่กำลังเข้ามาในชีวิต",
    subtitle: "โอกาส เหตุการณ์ และการเปลี่ยนแปลง",
    icon: "✧",
  },
  {
    title: "สิ่งที่ควรใส่ใจ",
    subtitle: "ข้อควรระวังและคำแนะนำสำหรับปีนี้",
    icon: "♡",
  },
  {
    title: "การเงินและโชคลาภ",
    subtitle: "รายได้ โอกาสทางการเงิน และการใช้จ่าย",
    icon: "☼",
  },
];

export function getThaiCardName(card: TarotApiCard) {
  if (MAJOR_THAI[card.id]) return MAJOR_THAI[card.id];

  const suit = card.suit?.toLowerCase() ?? "";
  const rank = card.rank?.toLowerCase() ?? "";

  const rankThai =
    RANK_NAMES[rank] ??
    card.name.replace(new RegExp(` of ${card.suit}`, "i"), "");

  return `${rankThai}แห่ง${SUIT_NAMES[suit] ?? card.suit ?? ""}`;
}

export function getThaiSuit(card: TarotApiCard) {
  if (card.arcana === "major") return "Major Arcana";

  return SUIT_NAMES[card.suit?.toLowerCase() ?? ""] ?? "Minor Arcana";
}

export function getPositionReading(
  card: TarotCard,
  position: number
) {
  const keywords = card.keywords.slice(0, 5).join(", ");

  const meanings = [
    `ไพ่ ${card.thai} สื่อถึงพลังของ ${keywords} สำหรับตำแหน่งนี้หมายถึงสิ่งใหม่หรือสถานการณ์ที่อาจเข้ามามีบทบาทในชีวิต คุณอาจได้รับโอกาสให้เริ่มต้น เรียนรู้ หรือเปลี่ยนแปลงบางอย่าง ไพ่ใบนี้ชวนให้เปิดใจและสังเกตโอกาสรอบตัว พร้อมใช้วิจารณญาณก่อนตัดสินใจ`,
    `ไพ่ ${card.thai} สะท้อนเรื่อง ${keywords} สิ่งที่ควรใส่ใจคือการนำความหมายของไพ่ไปทบทวนกับสถานการณ์จริง อย่ารีบตัดสินใจจากความรู้สึกเพียงชั่วครู่ ค่อย ๆ มองให้รอบด้าน และเลือกวิธีที่เหมาะกับตัวเองมากที่สุด`,
    `ไพ่ ${card.thai} เชื่อมโยงกับพลังของ ${keywords} ในเรื่องการเงิน ไพ่ใบนี้ชวนให้พิจารณารายรับ รายจ่าย และโอกาสในการสร้างความมั่นคง หากมีโอกาสใหม่เข้ามา ควรศึกษารายละเอียดให้ดี และวางแผนก่อนใช้เงินหรือลงทุน`,
  ];

  return meanings[position] ?? meanings[0];
}

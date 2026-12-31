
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

// ไพ่ 15 ใบที่คัดเลือกไว้สำหรับเว็บไซต์
export const CURATED_CARD_IDS = [
  "the-sun",
  "the-star",
  "wheel-of-fortune",
  "the-world",
  "the-magician",
  "the-lovers",
  "ace-of-pentacles",
  "ten-of-pentacles",
  "six-of-pentacles",
  "ace-of-cups",
  "three-of-cups",
  "the-chariot",
  "strength",
  "nine-of-pentacles",
  "the-empress",
];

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
  if (MAJOR_THAI[card.id]) {
    return MAJOR_THAI[card.id];
  }

  const suit = card.suit?.toLowerCase() ?? "";
  const rank = card.rank?.toLowerCase() ?? "";

  const rankThai =
    RANK_NAMES[rank] ??
    card.name.replace(new RegExp(` of ${card.suit}`, "i"), "");

  return `${rankThai}แห่ง${SUIT_NAMES[suit] ?? card.suit ?? ""}`;
}

export function getThaiSuit(card: TarotApiCard) {
  if (card.arcana === "major") {
    return "Major Arcana";
  }

  return (
    SUIT_NAMES[card.suit?.toLowerCase() ?? ""] ??
    "Minor Arcana"
  );
}

export function getPositionReading(
  card: TarotCard,
  position: number
) {
  const keywords = card.keywords.slice(0, 4).join(", ");

  const meanings = [
    `ปีนี้มีแนวโน้มที่จะมีเรื่องราวหรือโอกาสใหม่ ๆ เข้ามาเกี่ยวข้องกับชีวิตของคุณ ไพ่ ${card.thai} สื่อถึง ${keywords} คุณอาจได้พบจังหวะที่เหมาะสมในการเริ่มต้นบางอย่าง ได้ลองทำสิ่งที่ไม่เคยทำ หรือได้พบคนที่นำพาประสบการณ์ดี ๆ มาให้ อย่าปิดกั้นตัวเองจากโอกาสที่เข้ามา แต่ควรพิจารณาให้รอบคอบก่อนตัดสินใจ`,

    `สิ่งที่อยากให้คุณใส่ใจในปีนี้คือ ${keywords} ไพ่ ${card.thai} เตือนให้คุณรักษาสมดุลระหว่างความต้องการของตัวเองกับสิ่งรอบตัว อย่ากดดันตัวเองมากเกินไป และอย่ารีบตัดสินใจเพียงเพราะกลัวว่าจะพลาดบางสิ่ง การค่อย ๆ มองสถานการณ์ให้ชัดเจนจะช่วยให้คุณเลือกทางที่เหมาะสมกว่า`,

    `ในด้านการเงิน ไพ่ ${card.thai} สื่อถึง ${keywords} ปีนี้อาจมีโอกาสเกี่ยวกับรายได้ การเก็บเงิน หรือช่องทางสร้างความมั่นคงเข้ามา แต่ควรบริหารเงินอย่างมีแผน แยกความจำเป็นออกจากความอยาก และตรวจสอบรายละเอียดก่อนรับข้อเสนอทางการเงินทุกครั้ง`,
  ];

  return meanings[position] ?? meanings[0];
}

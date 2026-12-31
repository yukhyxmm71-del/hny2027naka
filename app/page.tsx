"use client";

import { useEffect, useState } from "react";

type Phase = "ready" | "celebrating" | "finished";
type Page = "year" | "letter" | "tarot";

type TarotCard = {
  name: string;
  english: string;
  symbol: string;
  meaning: string;
  overview: string;
  love: string;
  money: string;
  work: string;
  luck: string;
  growth: string;
};

const letterParagraphs = [
  "ในที่สุดเราก็เดินทางมาถึงปี 2027 กันแล้วนะ ไม่รู้ว่าปีที่ผ่านมา คุณต้องเจอกับเรื่องราวอะไรมาบ้าง มีทั้งวันที่มีความสุข วันที่เหนื่อย วันที่ยิ้มได้ และวันที่อาจจะอยากหยุดพักบ้าง แต่ไม่ว่าจะเป็นวันแบบไหน อยากบอกว่าคุณเก่งมาก ๆ ที่ผ่านมันมาได้จนถึงวันนี้",

  "สำหรับปีใหม่นี้ ขอให้คุณได้พบเจอแต่เรื่องราวดี ๆ ขอให้สิ่งที่ตั้งใจค่อย ๆ สำเร็จ ขอให้มีความสุขกับเรื่องเล็ก ๆ ในทุกวัน และขอให้มีรอยยิ้มเกิดขึ้นบ่อยกว่าปีที่ผ่านมา",

  "ถ้าวันไหนรู้สึกเหนื่อย ก็ขอให้ได้พักอย่างสบายใจ ไม่ต้องเก่งตลอดเวลาก็ได้ ขอให้ใจดีกับตัวเองให้มาก ๆ และอย่าลืมว่าคุณเองก็สมควรได้รับสิ่งดี ๆ เหมือนกันนะ",

  "ขอบคุณที่เข้ามาเป็นส่วนหนึ่งของช่วงเวลานี้ หวังว่าปี 2027 จะเป็นอีกหนึ่งปีที่เต็มไปด้วยความทรงจำที่สวยงามสำหรับคุณ",
];

const tarotDeck: TarotCard[] = [
  {
    name: "The Fool",
    english: "THE FOOL",
    symbol: "0",
    meaning: "การเริ่มต้นและโอกาสใหม่",
    overview: "ปีนี้เป็นช่วงเวลาที่เหมาะกับการเริ่มต้นสิ่งใหม่ ๆ คุณอาจได้พบประสบการณ์ที่ทำให้ชีวิตสดใสขึ้น เปิดใจให้กับโอกาสที่เข้ามา เพราะบางครั้งสิ่งที่ดีที่สุดก็เริ่มต้นจากก้าวเล็ก ๆ",
    love: "ความรักมีโอกาสเริ่มต้นด้วยความรู้สึกดี ๆ ได้ทำความรู้จักคนใหม่ หรือเติมความสดใสให้ความสัมพันธ์เดิม",
    money: "มีโอกาสเรียนรู้ช่องทางใหม่ในการสร้างรายได้ และเริ่มต้นวางแผนการเงินในแบบที่เหมาะกับตัวเอง",
    work: "เหมาะกับการลองทำสิ่งใหม่ พัฒนาความสามารถ และเปิดรับประสบการณ์ที่ช่วยให้เติบโต",
    luck: "โชคดีอาจมาในรูปแบบของโอกาสที่ไม่คาดคิด หรือการได้พบคนที่ช่วยเปิดประตูบานใหม่",
    growth: "อย่ากลัวที่จะเริ่มต้น แม้จะยังไม่รู้ทุกคำตอบ ขอเพียงกล้าก้าวไปทีละนิด",
  },
  {
    name: "The Magician",
    english: "THE MAGICIAN",
    symbol: "I",
    meaning: "พลัง ความสามารถ และความสำเร็จ",
    overview: "ปีนี้คุณมีพลังในการสร้างสิ่งที่ตั้งใจให้เป็นจริง ความสามารถที่มีอยู่จะกลายเป็นจุดแข็ง และหลายอย่างที่เคยคิดว่าไกลตัวอาจเริ่มเห็นหนทางชัดเจนขึ้น",
    love: "เสน่ห์และความมั่นใจช่วยให้ความสัมพันธ์สดใสขึ้น มีโอกาสสื่อสารความรู้สึกได้อย่างเข้าใจกัน",
    money: "ความสามารถส่วนตัวอาจต่อยอดเป็นรายได้ มีโอกาสจัดการเงินได้ดีขึ้นจากการวางแผน",
    work: "เป็นช่วงที่เหมาะกับการแสดงฝีมือ ความคิดสร้างสรรค์ และความสามารถที่คุณมี",
    luck: "โอกาสดีมักเกิดจากการลงมือทำและการใช้ความสามารถของตัวเองอย่างเต็มที่",
    growth: "เชื่อมั่นในสิ่งที่คุณทำได้ เพราะคุณมีต้นทุนและศักยภาพมากกว่าที่คิด",
  },
  {
    name: "The High Priestess",
    english: "THE HIGH PRIESTESS",
    symbol: "II",
    meaning: "สัญชาตญาณและปัญญาภายใน",
    overview: "ปีนี้คุณจะได้เรียนรู้ที่จะเข้าใจตัวเองมากขึ้น หลายเรื่องจะค่อย ๆ ชัดเจนเมื่อให้เวลากับตัวเองและรับฟังความรู้สึกอย่างมีสติ",
    love: "ความรักเติบโตจากความเข้าใจ การรับฟัง และการให้พื้นที่ซึ่งกันและกัน",
    money: "เหมาะกับการวางแผนการเงินอย่างรอบคอบ และศึกษาข้อมูลก่อนตัดสินใจ",
    work: "ความละเอียด ความคิดวิเคราะห์ และความรู้ที่สะสมมาจะช่วยให้ทำงานได้ดี",
    luck: "อาจได้พบคำตอบหรือโอกาสดี ๆ จากการสังเกตสิ่งเล็กน้อยรอบตัว",
    growth: "ให้เวลากับตัวเองมากขึ้น คุณจะค้นพบคำตอบที่กำลังตามหา",
  },
  {
    name: "The Empress",
    english: "THE EMPRESS",
    symbol: "III",
    meaning: "ความอุดมสมบูรณ์และความสุข",
    overview: "เป็นไพ่แห่งการเติบโต ความอบอุ่น และความอุดมสมบูรณ์ ปีนี้มีพลังของการได้รับสิ่งดี ๆ และการเห็นผลจากสิ่งที่ค่อย ๆ ดูแลมา",
    love: "ความสัมพันธ์มีแนวโน้มอบอุ่น ได้รับการดูแลเอาใจใส่และมีช่วงเวลาดี ๆ ร่วมกัน",
    money: "เป็นจังหวะที่ดีในการสร้างความมั่นคงและดูแลทรัพย์สินอย่างเป็นระบบ",
    work: "ความคิดสร้างสรรค์และผลงานที่ตั้งใจทำมีโอกาสได้รับการยอมรับ",
    luck: "มีโอกาสได้รับความช่วยเหลือ ของขวัญ หรือข่าวดีจากคนรอบตัว",
    growth: "อย่าลืมดูแลตัวเองให้ดีเหมือนที่คุณดูแลคนอื่น",
  },
  {
    name: "The Emperor",
    english: "THE EMPEROR",
    symbol: "IV",
    meaning: "ความมั่นคงและความสำเร็จ",
    overview: "ปีนี้เด่นเรื่องการสร้างรากฐานที่มั่นคง สิ่งที่คุณวางแผนอย่างจริงจังมีโอกาสค่อย ๆ เป็นรูปเป็นร่าง",
    love: "ความรักมีพลังของความจริงใจ ความชัดเจน และความสัมพันธ์ที่พึ่งพากันได้",
    money: "เหมาะกับการจัดระบบรายรับรายจ่ายและสร้างความมั่นคงทางการเงิน",
    work: "มีโอกาสรับผิดชอบงานสำคัญ หรือได้รับความไว้วางใจจากคนรอบข้าง",
    luck: "ความสำเร็จมาจากการวางแผนที่ดีและความสม่ำเสมอ",
    growth: "คุณกำลังสร้างชีวิตที่มั่นคงในแบบของตัวเอง จงภูมิใจกับทุกก้าว",
  },
  {
    name: "The Hierophant",
    english: "THE HIEROPHANT",
    symbol: "V",
    meaning: "ความรู้และคำแนะนำที่ดี",
    overview: "ปีนี้เป็นปีแห่งการเรียนรู้และเติบโต คุณอาจได้พบผู้คนที่มีประสบการณ์และคำแนะนำที่ช่วยให้มองเห็นเส้นทางชัดเจนขึ้น",
    love: "ความสัมพันธ์มีโอกาสพัฒนาไปสู่ความเข้าใจและความจริงจังมากขึ้น",
    money: "การเรียนรู้เรื่องการเงินและรับคำแนะนำจากผู้มีประสบการณ์จะเป็นประโยชน์",
    work: "มีโอกาสพัฒนาทักษะ เรียนรู้สิ่งใหม่ หรือได้รับคำแนะนำที่ช่วยต่อยอดงาน",
    luck: "คนรอบตัวอาจนำโอกาสหรือความรู้ดี ๆ มาให้",
    growth: "เปิดใจเรียนรู้ เพราะทุกประสบการณ์มีบางสิ่งที่ช่วยให้คุณเก่งขึ้น",
  },
  {
    name: "The Lovers",
    english: "THE LOVERS",
    symbol: "VI",
    meaning: "ความรักและความสัมพันธ์ที่ดี",
    overview: "ปีนี้มีพลังของความรัก ความเข้าใจ และการเลือกสิ่งที่ตรงกับหัวใจ คุณอาจได้พบความสัมพันธ์ที่มีความหมายมากขึ้น",
    love: "โดดเด่นเป็นพิเศษ มีโอกาสพบคนที่เข้ากันได้ หรือพัฒนาความสัมพันธ์ให้แน่นแฟ้น",
    money: "การตัดสินใจร่วมกันและการวางแผนอย่างเข้าใจจะช่วยให้เรื่องเงินราบรื่น",
    work: "การร่วมมือกับคนที่มีเป้าหมายใกล้เคียงกันช่วยให้เกิดผลงานที่ดี",
    luck: "โชคดีจากการพบเจอผู้คนและการสร้างความสัมพันธ์ที่ดี",
    growth: "เลือกสิ่งที่ทำให้คุณมีความสุข และอย่าลืมเห็นคุณค่าของตัวเอง",
  },
  {
    name: "The Chariot",
    english: "THE CHARIOT",
    symbol: "VII",
    meaning: "ความก้าวหน้าและชัยชนะ",
    overview: "ปีนี้เป็นปีของการเดินหน้าและความก้าวหน้า เป้าหมายที่เคยตั้งไว้มีโอกาสเข้าใกล้ความสำเร็จจากความมุ่งมั่นของคุณ",
    love: "ความสัมพันธ์มีโอกาสพัฒนาไปข้างหน้า เมื่อทั้งสองฝ่ายเข้าใจเป้าหมายร่วมกัน",
    money: "การตั้งเป้าหมายและควบคุมการใช้จ่ายช่วยให้การเงินเดินหน้าได้ดี",
    work: "มีโอกาสก้าวหน้า รับงานใหม่ หรือทำสิ่งที่ตั้งใจให้สำเร็จ",
    luck: "มีจังหวะดีจากการเดินทาง การติดต่อ หรือการกล้าลงมือทำ",
    growth: "อย่าหยุดเชื่อในเป้าหมายของตัวเอง คุณมาไกลกว่าที่คิดแล้ว",
  },
  {
    name: "Strength",
    english: "STRENGTH",
    symbol: "VIII",
    meaning: "ความเข้มแข็งและความอ่อนโยน",
    overview: "ปีนี้คุณจะค้นพบความเข้มแข็งในแบบที่อ่อนโยนกว่าเดิม คุณมีพลังที่จะผ่านเรื่องต่าง ๆ ด้วยความมั่นใจและใจเย็น",
    love: "ความรักเติบโตจากความอดทน ความเข้าใจ และการดูแลกันอย่างอ่อนโยน",
    money: "ความมีวินัยช่วยให้คุณจัดการเงินและสร้างความมั่นคงได้ดีขึ้น",
    work: "ความพยายามและความรับผิดชอบจะทำให้คนอื่นเห็นคุณค่าของคุณ",
    luck: "โอกาสดีมาจากความกล้าและความมั่นใจในตัวเอง",
    growth: "ความเข้มแข็งไม่ได้หมายถึงการไม่เหนื่อย แต่คือการรู้จักดูแลหัวใจตัวเอง",
  },
  {
    name: "The Hermit",
    english: "THE HERMIT",
    symbol: "IX",
    meaning: "การค้นพบตัวเองและความชัดเจน",
    overview: "ปีนี้คุณจะได้ใช้เวลาเข้าใจสิ่งที่ตัวเองต้องการมากขึ้น เป็นช่วงที่ดีสำหรับการค้นหาเป้าหมายและเลือกเส้นทางที่เหมาะกับตัวเอง",
    love: "ความรักที่ดีเริ่มจากการเข้าใจความต้องการของตัวเองและสื่อสารอย่างตรงไปตรงมา",
    money: "เหมาะกับการทบทวนแผนการเงินและตั้งเป้าหมายระยะยาว",
    work: "ความรู้และประสบการณ์ที่สะสมมาจะช่วยให้ตัดสินใจได้อย่างมั่นใจ",
    luck: "คำตอบดี ๆ อาจมาจากการให้เวลาตัวเองคิดอย่างรอบคอบ",
    growth: "การเติบโตบางครั้งเกิดขึ้นในช่วงเวลาที่เงียบสงบที่สุด",
  },
  {
    name: "Wheel of Fortune",
    english: "WHEEL OF FORTUNE",
    symbol: "X",
    meaning: "จังหวะชีวิตและโอกาสดี",
    overview: "ปีนี้เต็มไปด้วยพลังของการเปลี่ยนแปลงไปในทิศทางใหม่ คุณอาจได้พบโอกาสที่ทำให้ชีวิตน่าตื่นเต้นและมีเรื่องให้ยิ้มมากขึ้น",
    love: "มีโอกาสพบความสัมพันธ์ใหม่ ๆ หรือได้สัมผัสช่วงเวลาที่ดีในความรัก",
    money: "อาจมีช่องทางหรือโอกาสใหม่ ๆ ให้พัฒนารายได้",
    work: "จังหวะใหม่ ๆ อาจพาคุณไปพบงานหรือประสบการณ์ที่น่าสนใจ",
    luck: "เป็นไพ่ที่สื่อถึงจังหวะดีและโอกาสที่เข้ามาอย่างน่ายินดี",
    growth: "เปิดรับการเปลี่ยนแปลง เพราะบางครั้งเส้นทางใหม่ก็พาไปสู่สิ่งที่ดีกว่า",
  },
  {
    name: "Justice",
    english: "JUSTICE",
    symbol: "XI",
    meaning: "ความสมดุลและผลลัพธ์ที่เหมาะสม",
    overview: "ปีนี้คุณมีโอกาสจัดระเบียบชีวิตให้สมดุลมากขึ้น สิ่งที่ตั้งใจและลงมือทำอย่างเป็นระบบจะช่วยให้เห็นผลชัดเจน",
    love: "ความสัมพันธ์มีโอกาสเติบโตจากความเท่าเทียมและการพูดคุยอย่างจริงใจ",
    money: "เหมาะกับการจัดการรายรับรายจ่ายและวางแผนอย่างมีเหตุผล",
    work: "ผลงานและความรับผิดชอบมีโอกาสได้รับการมองเห็นอย่างเหมาะสม",
    luck: "การตัดสินใจอย่างรอบคอบจะนำไปสู่ผลลัพธ์ที่ดี",
    growth: "ให้ความสำคัญกับความสมดุลระหว่างหน้าที่และความสุขของตัวเอง",
  },
  {
    name: "The Hanged Man",
    english: "THE HANGED MAN",
    symbol: "XII",
    meaning: "มุมมองใหม่และการเติบโต",
    overview: "ปีนี้คุณอาจได้มองเรื่องเดิมด้วยมุมมองใหม่ และค้นพบวิธีที่เหมาะกับตัวเองมากกว่าเดิม",
    love: "การเข้าใจมุมมองของอีกฝ่ายจะช่วยให้ความสัมพันธ์อ่อนโยนและแน่นแฟ้นขึ้น",
    money: "การทบทวนวิธีใช้เงินอาจทำให้ค้นพบแนวทางที่เหมาะสมกว่าเดิม",
    work: "การเปลี่ยนวิธีคิดและเรียนรู้แนวทางใหม่จะช่วยต่อยอดความสามารถ",
    luck: "โอกาสดีอาจปรากฏเมื่อคุณลองมองสิ่งต่าง ๆ ในมุมที่ต่างออกไป",
    growth: "ไม่จำเป็นต้องรีบไปทุกเรื่อง บางช่วงเวลามีค่าเพราะทำให้เราเข้าใจตัวเอง",
  },
  {
    name: "Death",
    english: "DEATH",
    symbol: "XIII",
    meaning: "การเปลี่ยนผ่านและเริ่มต้นใหม่",
    overview: "ไพ่ใบนี้สื่อถึงการปิดบทเดิมเพื่อเปิดพื้นที่ให้สิ่งใหม่ ๆ ปีนี้เหมาะกับการปล่อยวางสิ่งที่ไม่จำเป็นและเริ่มต้นในแบบที่ต้องการ",
    love: "มีโอกาสปรับความสัมพันธ์ให้ดีขึ้น และเปิดใจให้กับความรักที่เหมาะสม",
    money: "การปรับแผนการเงินอาจช่วยให้คุณเริ่มต้นระบบที่มั่นคงกว่าเดิม",
    work: "เป็นจังหวะที่ดีในการเปลี่ยนแนวทางหรือเริ่มต้นเส้นทางใหม่",
    luck: "สิ่งใหม่ ๆ อาจนำโอกาสที่ไม่เคยคาดคิดมาให้",
    growth: "ทุกการเริ่มต้นใหม่คือโอกาสที่จะสร้างชีวิตในแบบที่คุณต้องการ",
  },
  {
    name: "Temperance",
    english: "TEMPERANCE",
    symbol: "XIV",
    meaning: "ความพอดีและความกลมกลืน",
    overview: "ปีนี้มีพลังของความสงบและสมดุล หลายเรื่องจะค่อย ๆ เข้าที่เมื่อคุณให้เวลากับกระบวนการและดูแลตัวเองอย่างเหมาะสม",
    love: "ความรักมีแนวโน้มอบอุ่นและราบรื่นจากการปรับตัวเข้าหากัน",
    money: "การแบ่งสัดส่วนการใช้เงินอย่างพอดีช่วยให้สบายใจมากขึ้น",
    work: "การทำงานอย่างเป็นขั้นตอนและรักษาสมดุลจะช่วยให้ผลงานดี",
    luck: "มีโอกาสได้พบความช่วยเหลือและความราบรื่นจากคนรอบตัว",
    growth: "ค่อย ๆ ไปในจังหวะของตัวเอง ไม่ต้องเปรียบเทียบกับใคร",
  },
  {
    name: "The Devil",
    english: "THE DEVIL",
    symbol: "XV",
    meaning: "การรู้จักคุณค่าและอิสรภาพ",
    overview: "ไพ่ใบนี้ชวนให้คุณเห็นคุณค่าในตัวเองและเลือกสิ่งที่ทำให้ชีวิตมีความสุข ปีนี้เป็นโอกาสดีในการสร้างขอบเขตและอิสระให้ตัวเอง",
    love: "เรียนรู้ที่จะรักโดยไม่ลืมความต้องการและคุณค่าของตัวเอง",
    money: "การรู้เท่าทันการใช้จ่ายช่วยให้คุณบริหารเงินได้อย่างมั่นใจ",
    work: "ใช้ความสามารถอย่างเต็มที่ พร้อมเลือกสิ่งที่สอดคล้องกับเป้าหมาย",
    luck: "โอกาสดีเกิดจากการกล้าตัดสินใจเลือกสิ่งที่เหมาะกับตัวเอง",
    growth: "คุณมีสิทธิ์เลือกเส้นทางที่ทำให้ตัวเองมีความสุข",
  },
  {
    name: "The Tower",
    english: "THE TOWER",
    symbol: "XVI",
    meaning: "การค้นพบความจริงและสร้างสิ่งที่ดีกว่า",
    overview: "ไพ่ใบนี้เป็นสัญลักษณ์ของการเปลี่ยนมุมมองและการสร้างรากฐานใหม่ ปีนี้คุณอาจค้นพบวิธีที่ดีกว่าในการจัดการชีวิต",
    love: "การสื่อสารอย่างจริงใจช่วยให้ความสัมพันธ์เข้าใจกันมากขึ้น",
    money: "การทบทวนแผนการเงินช่วยให้เห็นจุดที่สามารถปรับปรุงได้",
    work: "ความคิดใหม่อาจช่วยเปลี่ยนวิธีทำงานให้มีประสิทธิภาพขึ้น",
    luck: "โอกาสดีอาจเกิดจากการกล้าปรับเปลี่ยนสิ่งที่เคยทำ",
    growth: "คุณสามารถสร้างสิ่งที่ดีขึ้นจากประสบการณ์ที่ผ่านมาได้เสมอ",
  },
  {
    name: "The Star",
    english: "THE STAR",
    symbol: "XVII",
    meaning: "ความหวังและพรที่งดงาม",
    overview: "เป็นไพ่แห่งความหวังและพลังบวก ปีนี้มีความหมายของการฟื้นฟูหัวใจ ความฝัน และการได้พบเรื่องราวที่ทำให้ยิ้มได้อีกครั้ง",
    love: "มีโอกาสพบความรักที่อ่อนโยน หรือได้รับความเข้าใจและกำลังใจจากคนสำคัญ",
    money: "มีแนวโน้มได้เห็นความคืบหน้าจากการวางแผนและความพยายาม",
    work: "ความฝันและเป้าหมายที่ตั้งใจไว้มีโอกาสค่อย ๆ ชัดเจนขึ้น",
    luck: "เป็นไพ่ที่สื่อถึงความหวัง ข่าวดี และแรงสนับสนุน",
    growth: "อย่าทิ้งความฝันของตัวเอง เพราะอนาคตยังมีสิ่งสวยงามรออยู่",
  },
  {
    name: "The Moon",
    english: "THE MOON",
    symbol: "XVIII",
    meaning: "จินตนาการและการค้นพบหัวใจ",
    overview: "ปีนี้เป็นช่วงที่จินตนาการและความคิดสร้างสรรค์โดดเด่น คุณอาจได้ค้นพบความชอบหรือความสามารถใหม่ ๆ",
    love: "ให้ความสำคัญกับความรู้สึกและการสื่อสารอย่างอ่อนโยน ความสัมพันธ์จะค่อย ๆ เข้าใจกันมากขึ้น",
    money: "ใช้เวลาศึกษาข้อมูลและวางแผนอย่างรอบคอบ จะช่วยให้จัดการเงินได้ดี",
    work: "ความคิดสร้างสรรค์และไอเดียใหม่ ๆ เป็นจุดเด่นที่นำไปต่อยอดได้",
    luck: "แรงบันดาลใจหรือความคิดที่เกิดขึ้นอย่างไม่คาดคิดอาจนำไปสู่โอกาสดี",
    growth: "เชื่อในความสามารถของตัวเอง และให้พื้นที่กับความฝัน",
  },
  {
    name: "The Sun",
    english: "THE SUN",
    symbol: "XIX",
    meaning: "ความสุขและความสำเร็จ",
    overview: "หนึ่งในไพ่ที่สดใสที่สุด สื่อถึงความสำเร็จ ความสุข และพลังบวก ปีนี้มีโอกาสได้พบช่วงเวลาที่ภาคภูมิใจในตัวเอง",
    love: "ความรักสดใส มีโอกาสได้ใช้เวลาที่มีความสุขและสร้างความทรงจำดี ๆ",
    money: "มีโอกาสเห็นผลจากความพยายามและการจัดการการเงินที่ดี",
    work: "ผลงานมีโอกาสโดดเด่น ได้รับคำชื่นชมและความไว้วางใจ",
    luck: "เป็นสัญลักษณ์ของข่าวดี ความสำเร็จ และช่วงเวลาน่ายินดี",
    growth: "อนุญาตให้ตัวเองมีความสุขและภูมิใจกับสิ่งที่ทำสำเร็จ",
  },
  {
    name: "Judgement",
    english: "JUDGEMENT",
    symbol: "XX",
    meaning: "การตื่นรู้และโอกาสครั้งสำคัญ",
    overview: "ปีนี้เป็นช่วงที่คุณจะมองเห็นคุณค่าของประสบการณ์ที่ผ่านมา และพร้อมก้าวสู่บทใหม่ที่ตรงกับความต้องการมากขึ้น",
    love: "ความเข้าใจที่ลึกซึ้งขึ้นช่วยให้ความสัมพันธ์เดินหน้าอย่างมีความหมาย",
    money: "เหมาะกับการทบทวนเป้าหมายและปรับแผนเพื่ออนาคตที่มั่นคง",
    work: "มีโอกาสได้รับการยอมรับ หรือค้นพบเส้นทางที่เหมาะกับตัวเอง",
    luck: "โอกาสดีอาจมาพร้อมการตัดสินใจที่สำคัญ",
    growth: "ภูมิใจในตัวเองที่เติบโตมาถึงวันนี้ และพร้อมเปิดรับสิ่งใหม่",
  },
  {
    name: "The World",
    english: "THE WORLD",
    symbol: "XXI",
    meaning: "ความสมบูรณ์และความสำเร็จ",
    overview: "เป็นไพ่แห่งความสำเร็จและการเดินทางที่งดงาม ปีนี้มีพลังของการทำสิ่งที่ตั้งใจให้สำเร็จ และได้สัมผัสความภูมิใจในตัวเอง",
    love: "ความสัมพันธ์มีโอกาสเติบโตไปสู่ความเข้าใจและความสุขที่ลงตัว",
    money: "มีโอกาสสร้างความมั่นคงและเห็นผลจากการวางแผนที่ผ่านมา",
    work: "เป้าหมายสำคัญมีโอกาสสำเร็จ หรือได้รับโอกาสที่ช่วยขยายขอบเขตความสามารถ",
    luck: "เป็นไพ่ที่สื่อถึงความสมหวังและการได้รับผลลัพธ์ที่น่าภูมิใจ",
    growth: "คุณเดินทางมาไกลแล้ว ขอให้ชื่นชมทุกก้าวของตัวเอง",
  },
];

function drawCards() {
  const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [page, setPage] = useState<Page>("year");
  const [cards, setCards] = useState<TarotCard[]>([]);
  const [opened, setOpened] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (phase !== "celebrating") return;

    const timer = setTimeout(() => {
      setPhase("finished");
    }, 4400);

    return () => clearTimeout(timer);
  }, [phase]);

  function startTarot() {
    setCards(drawCards());
    setOpened([]);
    setCopied(false);
    setPage("tarot");
  }

  function revealCard(index: number) {
    if (opened.includes(index)) return;
    setOpened((current) => [...current, index]);
  }

  function newReading() {
    setCards(drawCards());
    setOpened([]);
    setCopied(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copyReading() {
    const content = cards
      .map(
        (card, index) =>
          `ไพ่ใบที่ ${index + 1}: ${card.name}\n${card.meaning}\n${card.overview}\nความรัก: ${card.love}\nการเงิน: ${card.money}\nการงาน: ${card.work}\nโชคลาภ: ${card.luck}\nการเติบโต: ${card.growth}`
      )
      .join("\n\n");

    const ending =
      "\n\nขอให้ปี 2027 เป็นปีที่สวยงามสำหรับคุณ ขอให้ทุกความตั้งใจพาคุณไปพบกับสิ่งที่หวัง ขอให้มีโอกาสดี ๆ เข้ามาในเวลาที่เหมาะสม และขอให้คุณมีความสุขกับทุกก้าวของชีวิต\n\nWith love, Pao";

    try {
      await navigator.clipboard.writeText(content + ending);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      alert("ไม่สามารถคัดลอกได้ กรุณาลองอีกครั้งนะคะ");
    }
  }

  return (
    <main className="app">
      {page === "year" && (
        <section className="year-screen">
          <div className="top-label">A NEW YEAR MESSAGE FROM PAO</div>

          <div className="welcome-text">
            <h1>ถึงคนรอบตัวของเปา ♡</h1>
            <p>
              ก่อนจะเริ่มต้นปีใหม่
              <br />
              เปาอยากส่งคำอวยพรเล็ก ๆ ให้ทุกคน
            </p>
          </div>

          <div className={`year-display ${phase}`}>
            <span className="year-static">202</span>
            <span className="digit-slot">
              <span className="digit digit-six">6</span>
              <span className="digit digit-seven">7</span>
            </span>
          </div>

          <div className="year-caption">
            {phase === "ready" && "A YEAR TO REMEMBER"}
            {phase === "celebrating" && "A NEW BEGINNING"}
            {phase === "finished" && "HELLO, 2027"}
          </div>

          {phase === "ready" && (
            <button
              className="main-button"
              onClick={() => setPhase("celebrating")}
            >
              ก้าวสู่ปีใหม่ ♡
            </button>
          )}

          {phase === "celebrating" && (
            <div className="celebration-text">Welcome to 2027</div>
          )}

          {phase === "finished" && (
            <button
              className="main-button"
              onClick={() => setPage("letter")}
            >
              ไปต่อ →
            </button>
          )}

          {phase === "celebrating" && (
            <div className="fireworks" aria-hidden="true">
              <span className="firework firework-one" />
              <span className="firework firework-two" />
              <span className="firework firework-three" />
              <span className="firework firework-four" />
              <span className="firework firework-five" />
              <span className="firework firework-six" />
            </div>
          )}

          <div className="bottom-label">A FRESH START · 2027</div>
        </section>
      )}

      {page === "letter" && (
        <section className="letter-screen">
          <div className="letter-top">A SPECIAL LETTER FROM PAO</div>

          <article className="letter-card">
            <div className="letter-date">NEW YEAR · 2027</div>

            <h1 className="letter-title">Happy New Year 2027</h1>

            <div className="letter-line" />

            <h2 className="letter-greeting">
              ถึงคุณที่กำลังอ่านข้อความนี้อยู่
            </h2>

            <div className="letter-body">
              {letterParagraphs.map((paragraph, index) => (
                <p
                  className="letter-text-line"
                  style={{ animationDelay: `${0.15 + index * 0.18}s` }}
                  key={index}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="letter-ending">
              <h3>ขอให้ปีนี้ใจดีกับคุณมาก ๆ</h3>
              <div className="signature">With love, Pao</div>
            </div>
          </article>

          <button className="main-button letter-next" onClick={startTarot}>
            ไปเปิดไพ่ทาโรต์ →
          </button>

          <button
            className="back-button"
            onClick={() => {
              setPage("year");
              setPhase("ready");
            }}
          >
            ← กลับหน้าแรก
          </button>

          <div className="bottom-label">MADE WITH LOVE · PAO</div>
        </section>
      )}

      {page === "tarot" && (
        <section className="tarot-screen">
          <div className="tarot-top">A LITTLE TAROT READING FROM PAO</div>

          <div className="tarot-heading">
            <div className="tarot-eyebrow">YOUR PERSONAL READING</div>
            <h1>Tarot Reading 2027</h1>
            <p>
              เปิดไพ่เพื่อค้นพบคำทำนายดี ๆ
              <br />
              ที่รอให้คุณได้พบในปีใหม่นี้
            </p>
          </div>

          <div className="tarot-instruction">
            <span className="tarot-star">✧</span>
            <h2>เลือกไพ่ 3 ใบ</h2>
            <p>
              ลองตั้งจิตนึกถึงปี 2027 ของคุณ
              <br />
              แล้วแตะเปิดไพ่ทีละใบตามความรู้สึก
            </p>
          </div>

          <div className="tarot-cards">
            {cards.map((card, index) => (
              <button
                key={`${card.name}-${index}`}
                className={`tarot-card ${opened.includes(index) ? "is-open" : ""}`}
                onClick={() => revealCard(index)}
                aria-label={`เปิดไพ่ใบที่ ${index + 1}`}
              >
                <span className="tarot-card-inner">
                  <span className="tarot-card-back">
                    <span className="card-corner">✦</span>
                    <span className="card-moon">☾</span>
                    <span className="card-ornament">✧</span>
                    <span className="card-number">{index + 1}</span>
                  </span>

                  <span className="tarot-card-front">
                    <span className="tarot-front-symbol">{card.symbol}</span>
                    <span className="tarot-front-star">✧</span>
                    <span className="tarot-front-name">{card.english}</span>
                    <span className="tarot-front-caption">
                      TAROT · 2027
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <p className="tarot-progress">
            เปิดไพ่แล้ว {opened.length} / 3 ใบ
          </p>

          {opened.length > 0 && (
            <div className="tarot-results">
              <div className="result-heading">
                <span>YOUR CARDS</span>
                <h2>คำทำนายของคุณ</h2>
                <p>ข้อความจากไพ่ทั้งสามใบสำหรับปี 2027</p>
              </div>

              {cards.map(
                (card, index) =>
                  opened.includes(index) && (
                    <article className="reading-card" key={card.name}>
                      <div className="reading-card-top">
                        <div className="reading-number">
                          CARD 0{index + 1}
                        </div>
                        <div className="reading-symbol">{card.symbol}</div>
                      </div>

                      <div className="reading-name">{card.name}</div>
                      <div className="reading-english">{card.english}</div>
                      <div className="reading-meaning">{card.meaning}</div>

                      <div className="reading-divider" />

                      <h3>ความหมายของไพ่</h3>
                      <p>{card.overview}</p>

                      <div className="reading-topics">
                        <div>
                          <strong>♡ ความรัก</strong>
                          <p>{card.love}</p>
                        </div>
                        <div>
                          <strong>✧ การเงิน</strong>
                          <p>{card.money}</p>
                        </div>
                        <div>
                          <strong>✦ การงาน</strong>
                          <p>{card.work}</p>
                        </div>
                        <div>
                          <strong>☼ โชคลาภ</strong>
                          <p>{card.luck}</p>
                        </div>
                        <div>
                          <strong>❀ การเติบโต</strong>
                          <p>{card.growth}</p>
                        </div>
                      </div>
                    </article>
                  )
              )}

              {opened.length === 3 && (
                <>
                  <article className="final-reading">
                    <div className="final-reading-label">
                      YOUR 2027 MESSAGE
                    </div>
                    <h2>ภาพรวมดวงชะตาของคุณ</h2>
                    <p>
                      ไพ่ทั้งสามใบสะท้อนถึงการเดินทางในปี 2027
                      ที่เต็มไปด้วยโอกาส การเรียนรู้ และการเติบโต
                      ขอให้คุณเปิดใจรับสิ่งดี ๆ ที่กำลังเข้ามา
                      เชื่อมั่นในความสามารถของตัวเอง
                      และอย่าลืมให้ความสุขกับตัวเองระหว่างทางด้วยนะ
                    </p>
                    <div className="final-divider" />
                    <p className="pao-message">
                      ขอให้ปี 2027 เป็นปีที่สวยงามสำหรับคุณ
                      ขอให้ทุกความตั้งใจพาคุณไปพบกับสิ่งที่หวัง
                      ขอให้มีโอกาสดี ๆ เข้ามาในเวลาที่เหมาะสม
                      และขอให้คุณมีความสุขกับทุกก้าวของชีวิต
                    </p>
                    <div className="pao-signature">With love, Pao</div>
                  </article>

                  <button
                    className="main-button tarot-copy"
                    onClick={copyReading}
                  >
                    {copied ? "คัดลอกแล้ว ✓" : "คัดลอกคำทำนาย"}
                  </button>
                </>
              )}

              <button className="back-button tarot-again" onClick={newReading}>
                เปิดไพ่ชุดใหม่ ↻
              </button>
            </div>
          )}

          <button
            className="back-button tarot-back"
            onClick={() => setPage("letter")}
          >
            ← กลับไปอ่านจดหมาย
          </button>

          <div className="bottom-label">WITH LOVE · PAO</div>
        </section>
      )}
    </main>
  );
}

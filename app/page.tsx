
"use client";

import { useEffect, useState } from "react";

type Phase = "ready" | "celebrating" | "finished";
type Page = "year" | "letter";

const letterLines = [
  "ในที่สุดเราก็เดินทางมาถึงปี 2027 กันแล้วนะ",
  "ไม่รู้ว่าปีที่ผ่านมา คุณต้องเจอกับเรื่องราวอะไรมาบ้าง",
  "มีทั้งวันที่มีความสุข วันที่เหนื่อย วันที่ยิ้มได้",
  "และวันที่อาจจะอยากหยุดพักบ้าง",
  "แต่ไม่ว่าจะเป็นวันแบบไหน",
  "อยากบอกว่าคุณเก่งมาก ๆ ที่ผ่านมันมาได้จนถึงวันนี้",
  "สำหรับปีใหม่นี้ ขอให้คุณได้พบเจอแต่เรื่องราวดี ๆ",
  "ขอให้สิ่งที่ตั้งใจค่อย ๆ สำเร็จ",
  "ขอให้มีความสุขกับเรื่องเล็ก ๆ ในทุกวัน",
  "และขอให้มีรอยยิ้มเกิดขึ้นบ่อยกว่าปีที่ผ่านมา",
  "ถ้าวันไหนรู้สึกเหนื่อย ก็ขอให้ได้พักอย่างสบายใจ",
  "ไม่ต้องเก่งตลอดเวลาก็ได้",
  "ขอให้ใจดีกับตัวเองให้มาก ๆ",
  "และอย่าลืมว่าคุณเองก็สมควรได้รับสิ่งดี ๆ เหมือนกันนะ",
  "ขอบคุณที่เข้ามาเป็นส่วนหนึ่งของช่วงเวลานี้",
  "หวังว่าปี 2027 จะเป็นอีกหนึ่งปี",
  "ที่เต็มไปด้วยความทรงจำที่สวยงามสำหรับคุณ",
];

export default function Home() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [page, setPage] = useState<Page>("year");

  useEffect(() => {
    if (phase !== "celebrating") return;

    const timer = setTimeout(() => {
      setPhase("finished");
    }, 4400);

    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <main className="app">
      {page === "year" ? (
        <section className="year-screen">
          <div className="top-label">
            A NEW YEAR MESSAGE FROM PAO
          </div>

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
            <div className="celebration-text">
              Welcome to 2027
            </div>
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

          <div className="bottom-label">
            A FRESH START · 2027
          </div>
        </section>
      ) : (
        <section className="letter-screen">
          <div className="letter-top">
            A SPECIAL LETTER FROM PAO
          </div>

          <article className="letter-card">
            <div className="letter-date">NEW YEAR · 2027</div>

            <h1 className="letter-title">
              Happy New Year 2027 ♡
            </h1>

            <div className="letter-line" />

            <h2 className="letter-greeting">
              ถึงคุณที่กำลังอ่านข้อความนี้อยู่ ♡
            </h2>

            <div className="letter-body">
              {letterLines.map((line, index) => (
                <p
                  className="letter-text-line"
                  style={{ animationDelay: `${0.7 + index * 0.48}s` }}
                  key={index}
                >
                  {line}
                </p>
              ))}
            </div>

            <div
              className="letter-ending"
              style={{
                animationDelay: `${0.7 + letterLines.length * 0.48}s`,
              }}
            >
              <h3>ขอให้ปีนี้ใจดีกับคุณมาก ๆ ♡</h3>
              <div className="signature">With love, Pao ♡</div>
            </div>
          </article>

          <button
            className="back-button"
            onClick={() => {
              setPage("year");
              setPhase("ready");
            }}
          >
            ← กลับหน้าแรก
          </button>

          <div className="bottom-label">
            MADE WITH LOVE · PAO
          </div>
        </section>
      )}
    </main>
  );
}

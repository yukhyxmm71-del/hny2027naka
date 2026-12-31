
"use client";

import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState<"home" | "wish">("home");

  return (
    <main className="app">
      <div className="floating" aria-hidden="true">
        ♡　✦　♡　✧　♡　✦　♡
      </div>

      {page === "home" ? (
        <section className="screen hero">
          <div className="eyebrow">A LITTLE NEW YEAR SURPRISE</div>

          <div className="year">
            <span>202</span>
            <span className="seven">7</span>
          </div>

          <h1>HAPPY NEW YEAR</h1>
          <p>ขอให้ปีใหม่นี้ใจดีกับคุณนะ ♡</p>

          <button onClick={() => setPage("wish")}>
            เริ่มต้น 2027 ♡
          </button>

          <div className="decoration">🎀 ✨ 💗 ✨ 🎀</div>
        </section>
      ) : (
        <section className="screen wishPage">
          <div className="decorations" aria-hidden="true">
            <span>💗</span>
            <span>✨</span>
            <span>🎀</span>
          </div>

          <div className="eyebrow">A WISH FOR YOU</div>

          <h1>Happy New Year 2027 ♡</h1>

          <div className="letter">
            <p>ถึงคุณที่กำลังอ่านข้อความนี้อยู่ ♡</p>

            <p>
              ขอให้ปีใหม่นี้เต็มไปด้วยความสุข
              ความสำเร็จ สุขภาพแข็งแรง
              และเรื่องราวดี ๆ
            </p>

            <p>
              ขอให้ทุกสิ่งที่ตั้งใจค่อย ๆ
              กลายเป็นความจริง
              พบเจอแต่ผู้คนที่ดี
              และมีรอยยิ้มในทุก ๆ วัน
            </p>

            <p>
              ขอให้ปี 2027 เป็นปีที่ใจดีกับคุณมาก ๆ นะ
            </p>

            <div className="signature">
              With love, From Me ♡
            </div>
          </div>

          <button
            className="ghost"
            onClick={() => setPage("home")}
          >
            กลับหน้าแรก ♡
          </button>
        </section>
      )}

      <footer>Made with love ♡ 2027</footer>
    </main>
  );
}

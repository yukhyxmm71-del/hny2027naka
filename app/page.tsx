
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  TarotApiCard,
  TarotCard,
  TAROT_DATA_URL,
  CURATED_CARD_IDS,
  POSITION_NAMES,
  getThaiCardName,
  getThaiSuit,
  getPositionReading,
} from "./tarot-data";

type Phase = "ready" | "celebrating";
type Page = "year" | "letter" | "tarot" | "ending";

const letterParagraphs = [
  "ในที่สุดเราก็เดินทางมาถึงปี 2027 กันแล้วนะ ไม่รู้ว่าปีที่ผ่านมา คุณต้องเจอกับเรื่องราวอะไรมาบ้าง มีทั้งวันที่มีความสุข วันที่เหนื่อย วันที่ยิ้มได้ และวันที่อาจจะอยากหยุดพักบ้าง แต่ไม่ว่าจะเป็นวันแบบไหน อยากบอกว่าคุณเก่งมาก ๆ ที่ผ่านมันมาได้จนถึงวันนี้",
  "สำหรับปีใหม่นี้ ขอให้คุณได้พบเจอแต่เรื่องราวดี ๆ ขอให้สิ่งที่ตั้งใจค่อย ๆ สำเร็จ ขอให้มีความสุขกับเรื่องเล็ก ๆ ในทุกวัน และขอให้มีรอยยิ้มเกิดขึ้นบ่อยกว่าปีที่ผ่านมา",
  "ถ้าวันไหนรู้สึกเหนื่อย ก็ขอให้ได้พักอย่างสบายใจ ไม่ต้องเก่งตลอดเวลาก็ได้ ขอให้ใจดีกับตัวเองให้มาก ๆ และอย่าลืมว่าคุณเองก็สมควรได้รับสิ่งดี ๆ เหมือนกันนะ",
  "ขอบคุณที่เข้ามาเป็นส่วนหนึ่งของช่วงเวลานี้ หวังว่าปี 2027 จะเป็นอีกหนึ่งปีที่เต็มไปด้วยความทรงจำที่สวยงามสำหรับคุณ",
];

export default function Home() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [page, setPage] = useState<Page>("year");
  const [deck, setDeck] = useState<TarotCard[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDeck() {
      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch(TAROT_DATA_URL);

        if (!response.ok) {
          throw new Error("โหลดข้อมูลไพ่ไม่สำเร็จ");
        }

        const data = await response.json();
        const apiCards: TarotApiCard[] = data.cards;

        if (!Array.isArray(apiCards)) {
          throw new Error("รูปแบบข้อมูลไพ่ไม่ถูกต้อง");
        }

        const prepared: TarotCard[] = CURATED_CARD_IDS.map((id) => {
          const card = apiCards.find((item) => item.id === id);

          if (!card) {
            throw new Error(`ไม่พบข้อมูลไพ่ ${id}`);
          }

          return {
            ...card,
            thai: getThaiCardName(card),
            suitThai: getThaiSuit(card),
          };
        });

        if (active) {
          setDeck(prepared);
        }
      } catch {
        if (active) {
          setLoadError(
            "ไม่สามารถโหลดข้อมูลไพ่ได้ในขณะนี้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDeck();

    return () => {
      active = false;
    };
  }, []);

  const filteredCards = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return deck;

    return deck.filter(
      (card) =>
        card.name.toLowerCase().includes(query) ||
        card.thai.includes(query) ||
        card.suitThai.toLowerCase().includes(query)
    );
  }, [deck, search]);

  const selectedCards = selected
    .map((id) => deck.find((card) => card.id === id))
    .filter((card): card is TarotCard => Boolean(card));

  function startTarot() {
    setSelected([]);
    setRevealed(false);
    setSearch("");
    setPage("tarot");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleCard(id: string) {
    if (revealed) return;

    setSelected((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 3) return current;

      return [...current, id];
    });
  }

  async function copyReading() {
    const content = selectedCards
      .map((card, index) => {
        const position = POSITION_NAMES[index];

        return [
          `${index + 1}. ${position.title}`,
          `${card.name} - ${card.thai}`,
          `ความหมายดั้งเดิม: ${card.upright}`,
          getPositionReading(card, index),
        ].join("\n");
      })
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
      {/* หน้าแรก */}
      {page === "year" && (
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
            {phase === "celebrating" && "HELLO, 2027"}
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
            <>
              <div className="celebration-text">
                Welcome to 2027
              </div>

              <button
                className="main-button year-next-button"
                onClick={() => {
                  setPage("letter");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              >
                ไปต่อ →
              </button>
            </>
          )}

          {phase === "celebrating" && (
            <div className="fireworks" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, index) => (
                <span
                  key={index}
                  className={`firework firework-${[
                    "one",
                    "two",
                    "three",
                    "four",
                    "five",
                    "six",
                  ][index]}`}
                />
              ))}
            </div>
          )}

          <div className="bottom-label">
            A FRESH START · 2027
          </div>
        </section>
      )}

      {/* หน้าจดหมาย */}
      {page === "letter" && (
        <section className="letter-screen">
          <div className="letter-top">
            A SPECIAL LETTER FROM PAO
          </div>

          <article className="letter-card">
            <div className="letter-date">
              NEW YEAR · 2027
            </div>

            <h1 className="letter-title">
              Happy New Year 2027
            </h1>

            <div className="letter-line" />

            <h2 className="letter-greeting">
              ถึงคุณที่กำลังอ่านข้อความนี้อยู่
            </h2>

            <div className="letter-body">
              {letterParagraphs.map((paragraph, index) => (
                <p
                  className="letter-text-line"
                  style={{
                    animationDelay: `${0.15 + index * 0.18}s`,
                  }}
                  key={index}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="letter-ending">
              <h3>ขอให้ปีนี้ใจดีกับคุณมาก ๆ</h3>
              <div className="signature">
                With love, Pao
              </div>
            </div>
          </article>

          <button
            className="main-button letter-next"
            onClick={startTarot}
          >
            ไปเปิดไพ่ทาโรต์ →
          </button>

          <div className="bottom-label">
            MADE WITH LOVE · PAO
          </div>
        </section>
      )}

      {/* หน้าเลือกไพ่และคำทำนาย */}
      {page === "tarot" && (
        <section className="tarot-screen">
          <div className="tarot-top">
            A LITTLE TAROT READING FROM PAO
          </div>

          <div className="tarot-heading">
            <div className="tarot-eyebrow">
              YOUR PERSONAL READING
            </div>

            <h1>Tarot Reading 2027</h1>

            <p>
              เลือกไพ่ที่รู้สึกถูกใจ 3 ใบ
              <br />
              แล้วมาดูข้อความที่ไพ่ทั้งสามอยากบอกคุณ
            </p>
          </div>

          {!revealed && (
            <>
              <div className="tarot-instruction">
                <span className="tarot-star">✧</span>

                <h2>เลือกไพ่ 3 ใบจากทั้งหมด 15 ใบ</h2>

                <p>
                  เราคัดเลือกไพ่ที่เกี่ยวกับความรัก การเงิน
                  โชคลาภ และเรื่องราวในชีวิตมาให้แล้ว
                  <br />
                  เลือกตามความรู้สึกได้เลย ไพ่ที่เลือกจะเรียงลำดับ 1, 2 และ 3
                  <br />
                  แตะไพ่ที่เลือกอีกครั้งเพื่อยกเลิกได้
                </p>
              </div>

              <div className="selection-slots">
                {POSITION_NAMES.map((position, index) => {
                  const card = selectedCards[index];

                  return (
                    <div
                      className={`selection-slot ${
                        card ? "has-card" : ""
                      }`}
                      key={position.title}
                    >
                      <span className="slot-number">
                        {index + 1}
                      </span>

                      <span className="slot-icon">
                        {position.icon}
                      </span>

                      <strong>{position.title}</strong>

                      <small>
                        {card ? card.thai : "ยังไม่ได้เลือกไพ่"}
                      </small>
                    </div>
                  );
                })}
              </div>

              <div className="deck-tools">
                <input
                  className="tarot-search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="ค้นหาชื่อไพ่..."
                  aria-label="ค้นหาชื่อไพ่"
                />
              </div>

              <div className="deck-count">
                {loading
                  ? "กำลังโหลดไพ่..."
                  : `ไพ่ทั้งหมด ${filteredCards.length} ใบ`}
              </div>

              {loading && (
                <div className="loading-message">
                  กำลังเตรียมไพ่ ♡
                </div>
              )}

              {loadError && (
                <div className="error-message">
                  <p>{loadError}</p>

                  <button
                    className="back-button"
                    onClick={() => window.location.reload()}
                  >
                    โหลดอีกครั้ง
                  </button>
                </div>
              )}

              {!loading && !loadError && (
                <>
                  {filteredCards.length === 0 ? (
                    <div className="loading-message">
                      ไม่พบไพ่ที่ค้นหา ลองใช้คำค้นอื่นนะ ♡
                    </div>
                  ) : (
                    <div className="full-deck">
                      {filteredCards.map((card) => {
                        const selectedIndex = selected.indexOf(card.id);
                        const isSelected = selectedIndex !== -1;

                        return (
                          <button
                            key={card.id}
                            className={`deck-card ${
                              isSelected ? "selected" : ""
                            }`}
                            onClick={() => toggleCard(card.id)}
                            disabled={
                              !isSelected && selected.length >= 3
                            }
                            aria-pressed={isSelected}
                          >
                            <span className="deck-image-wrap">
                              <img
                                src={card.image}
                                alt={`${card.name} - ${card.thai}`}
                                loading="lazy"
                              />

                              {isSelected && (
                                <span className="selection-badge">
                                  {selectedIndex + 1}
                                </span>
                              )}
                            </span>

                            <span className="deck-card-name">
                              {card.name}
                            </span>

                            <span className="deck-card-thai">
                              {card.thai}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              <div className="selection-footer">
                <p>เลือกแล้ว {selected.length} / 3 ใบ</p>

                <button
                  className="main-button"
                  disabled={selected.length !== 3}
                  onClick={() => {
                    setRevealed(true);
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  เปิดคำทำนายของฉัน ✧
                </button>
              </div>
            </>
          )}

          {revealed && (
            <div className="tarot-results">
              <div className="result-heading">
                <span>YOUR 2027 READING</span>
                <h2>คำทำนายของคุณ</h2>
                <p>ไพ่ทั้งสามใบที่คุณเลือกด้วยตัวเอง</p>
              </div>

              {selectedCards.map((card, index) => {
                const position = POSITION_NAMES[index];

                return (
                  <article
                    className="reading-card"
                    key={card.id}
                  >
                    <div className="reading-position">
                      <span>{position.icon}</span>

                      <div>
                        <small>
                          ตำแหน่งที่ {index + 1}
                        </small>

                        <h2>{position.title}</h2>
                        <p>{position.subtitle}</p>
                      </div>
                    </div>

                    <div className="reading-card-content">
                      <img
                        className="reading-image"
                        src={card.image}
                        alt={card.name}
                      />

                      <div className="reading-details">
                        <div className="reading-name">
                          {card.name}
                        </div>

                        <div className="reading-thai">
                          {card.thai}
                        </div>

                        <div className="reading-suit">
                          {card.suitThai}
                        </div>
                      </div>
                    </div>

                    <div className="reading-divider" />

                    <h3>ความหมายดั้งเดิมของไพ่</h3>

                    <p className="original-meaning">
                      {card.upright}
                    </p>

                    <h3>คำทำนายในตำแหน่งนี้</h3>

                    <p>
                      {getPositionReading(card, index)}
                    </p>

                    <div className="keyword-list">
                      {card.keywords.slice(0, 5).map((keyword) => (
                        <span key={keyword}>{keyword}</span>
                      ))}
                    </div>
                  </article>
                );
              })}

              <article className="final-reading">
                <div className="final-reading-label">
                  YOUR 2027 MESSAGE
                </div>

                <h2>ภาพรวมดวงชะตาของคุณ</h2>

                <p>
                  ไพ่ทั้งสามใบสะท้อนเรื่องราวและโอกาสที่อาจเกิดขึ้น
                  ในปีนี้ ทั้งการเริ่มต้นใหม่ ความสัมพันธ์
                  ความมั่นคง และการเติบโตในชีวิต
                  ลองนำความหมายของไพ่แต่ละใบมาพิจารณาร่วมกัน
                  เพื่อใช้เป็นแนวทางในการตัดสินใจ
                  และสร้างปีที่ดีในแบบของคุณ
                </p>

                <div className="final-divider" />

                <p className="pao-message">
                  ขอให้ปี 2027 เป็นปีที่สวยงามสำหรับคุณ
                  ขอให้ทุกความตั้งใจพาคุณไปพบกับสิ่งที่หวัง
                  ขอให้มีโอกาสดี ๆ เข้ามาในเวลาที่เหมาะสม
                  และขอให้คุณมีความสุขกับทุกก้าวของชีวิต
                </p>

                <div className="pao-signature">
                  With love, Pao
                </div>
              </article>

              <button
                className="main-button tarot-copy"
                onClick={copyReading}
              >
                {copied ? "คัดลอกแล้ว ✓" : "คัดลอกคำทำนาย"}
              </button>

              <button
                className="main-button tarot-finish"
                onClick={() => {
                  setPage("ending");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              >
                ไปเติมพลังกันต่อ ✨
              </button>
            </div>
          )}

          <div className="bottom-label">
            WITH LOVE · PAO
          </div>
        </section>
      )}

      {/* หน้าสุดท้าย เติมพลัง */}
      {page === "ending" && (
        <section className="ending-screen">
          <div className="ending-decoration ending-star-one">✦</div>
          <div className="ending-decoration ending-star-two">✧</div>
          <div className="ending-decoration ending-star-three">♡</div>
          <div className="ending-decoration ending-star-four">✧</div>

          <div className="ending-content">
            <div className="ending-eyebrow">
              A NEW CHAPTER BEGINS
            </div>

            <div className="ending-icon">
              ✨
            </div>

            <h1>
              READY FOR
              <br />
              <span>2027?</span>
            </h1>

            <div className="ending-line" />

            <h2>
              เติมพลังให้เต็ม
              <br />
              แล้วไปลุยกันต่อ!
            </h2>

            <p>
              ปีใหม่เริ่มต้นแล้ว ขอให้คุณพกความกล้า
              ความหวัง และความฝันไปด้วยกันนะ
            </p>

            <p>
              ไม่ว่าปีนี้จะมีเรื่องอะไรเข้ามา
              ขอให้คุณพร้อมรับมือ เติบโต
              และสนุกกับทุกช่วงเวลาของชีวิต
              อย่าลืมเชื่อมั่นในตัวเอง
              และอย่าหยุดเดินตามสิ่งที่ตั้งใจไว้
            </p>

            <div className="ending-divider" />

            <div className="ending-final">
              ปี 2027 ลุยให้สุดไปเลย! ♡
            </div>

            <div className="ending-signature">
              With love, Pao
            </div>
          </div>

          <div className="bottom-label">
            A BRAND NEW CHAPTER · 2027
          </div>
        </section>
      )}
    </main>
  );
}

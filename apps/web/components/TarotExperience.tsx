"use client";

import { useEffect, useRef, useState } from "react";
import { shuffleDeck, type DrawnCard, type TarotCard } from "@/lib/tarot";

type Phase = "welcome" | "shuffling" | "choosing" | "laying" | "revealed";

const majorSymbols = [
  "✧", "☿", "☾", "♀", "♈", "♉", "☯", "☼", "∞", "✶", "☸",
  "⚖", "◇", "✿", "△", "♑", "↯", "✵", "☽", "☼", "✺", "⊕",
];

function CardBack() {
  return (
    <span className="tarot-card-back" aria-hidden="true">
      <span className="back-border"><span className="back-sun">✺</span><span className="back-moon">☽</span></span>
    </span>
  );
}

function CardFace({ card, reversed }: { card: TarotCard; reversed: boolean }) {
  const majorIndex = card.id.startsWith("major-") ? Number(card.id.slice(6)) : -1;
  const symbol = majorIndex >= 0 ? majorSymbols[majorIndex] : card.symbol;
  return (
    <div className={`card-face${reversed ? " card-face-reversed" : ""}`} aria-label={`${card.name}, ${reversed ? "umgekehrt" : "aufrecht"}`}>
      <div className="card-face-border">
        <span className="card-number">{card.number}</span>
        <div className="card-art" aria-hidden="true">
          <span className="art-stars">✧ · ✦ · ✧</span>
          <span className="art-orbit orbit-outer" />
          <span className="art-orbit orbit-inner" />
          <span className="art-symbol">{symbol}</span>
          <span className="art-bottom">✧ &nbsp; ✦ &nbsp; ✧</span>
        </div>
        <span className="card-title">{card.name}</span>
        <span className="card-family">{card.family}</span>
      </div>
    </div>
  );
}

export function TarotExperience() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [deck, setDeck] = useState<DrawnCard[]>([]);
  const [selected, setSelected] = useState<DrawnCard | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = useRef(false);
  const resultRef = useRef<HTMLElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function shuffle() {
    if (busy.current) return;
    let shuffled: DrawnCard[];
    try {
      shuffled = shuffleDeck();
    } catch {
      setError("Die Karten konnten nicht sicher gemischt werden. Bitte versuche es in einem aktuellen Browser erneut.");
      return;
    }
    busy.current = true;
    setError("");
    setSelected(null);
    setDeck(shuffled);
    setPhase("shuffling");
    timer.current = setTimeout(() => {
      busy.current = false;
      setPhase("choosing");
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500);
  }

  function draw(choice: DrawnCard) {
    if (phase !== "choosing" || busy.current) return;
    busy.current = true;
    setSelected(choice);
    setPhase("laying");
    timer.current = setTimeout(() => {
      setPhase("revealed");
      busy.current = false;
      resultRef.current?.focus({ preventScroll: true });
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400);
  }

  function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const buttons = Array.from(fanRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    event.preventDefault();
    buttons[Math.max(0, Math.min(buttons.length - 1, index + (event.key === "ArrowRight" ? 1 : -1)))]?.focus();
  }

  return (
    <main className="tarot-page">
      <div className="sky sky-one" aria-hidden="true" />
      <div className="sky sky-two" aria-hidden="true" />
      <header className="tarot-header">
        <div className="brand-mark" aria-hidden="true">✷</div>
        <div><p className="brand-name">DAS STILLE ORAKEL</p><p className="brand-caption">Ein Moment nur für dich</p></div>
        <div className="header-detail">EINE KARTE · EIN IMPULS</div>
      </header>

      <section className="tarot-intro">
        <div className="eyebrow"><span /> EIN KLEINES RITUAL <span /></div>
        <h1>Die Antwort liegt <em>in dir.</em></h1>
        <p>Halte einen Moment inne. Atme durch und denke an eine Frage, die dich gerade begleitet. Die Karten schenken dir einen neuen Blickwinkel.</p>
        <div className="intro-stars" aria-hidden="true">✦ &nbsp; · &nbsp; ✧</div>
      </section>

      <section className="reading-table" aria-labelledby="table-title">
        <div className="table-heading">
          <div><p className="section-kicker">DEIN MOMENT</p><h2 id="table-title">{phase === "choosing" ? "Wähle deine Karte" : phase === "revealed" ? "Deine Karte" : "Deine Legung"}</h2></div>
          <span className="deck-count">✧ &nbsp; 78 KARTEN</span>
        </div>
        <div className="table-rule" />
        <p className="phase-message" aria-live="polite">
          {phase === "welcome" && "Mische das Deck und lass dich von einer Karte anziehen."}
          {phase === "shuffling" && "Die Karten werden gemischt …"}
          {phase === "choosing" && "Wähle intuitiv eine Karte aus dem Fächer. Wische oder scrolle, um alle 78 zu sehen."}
          {phase === "laying" && "Deine Karte findet ihren Platz …"}
          {phase === "revealed" && "Nimm dir Zeit für die Botschaft deiner Karte."}
        </p>

        {(phase === "welcome" || phase === "shuffling") && (
          <div className={`deck-stage${phase === "shuffling" ? " is-shuffling" : ""}`} aria-hidden="true">
            <div className="stack-card stack-left"><CardBack /></div>
            <div className="stack-card stack-right"><CardBack /></div>
            <div className="stack-card stack-top"><CardBack /></div>
            <span className="stage-spark stage-spark-one">✧</span><span className="stage-spark stage-spark-two">✦</span>
          </div>
        )}

        {phase === "choosing" && (
          <div className="fan-shell">
            <div className="fan-scroll" ref={fanRef} onKeyDown={moveFocus} aria-label="Kartenfächer">
              <div className="card-fan">
                {deck.map((choice, index) => (
                  <button
                    className="fan-card"
                    key={choice.card.id}
                    type="button"
                    aria-label={`Verdeckte Karte ${index + 1} von ${deck.length} ziehen`}
                    onClick={() => draw(choice)}
                  ><CardBack /></button>
                ))}
              </div>
            </div>
            <div className="fan-hint"><span>←</span> ZUM ENTDECKEN WISCHEN <span>→</span></div>
          </div>
        )}

        {(phase === "laying" || phase === "revealed") && selected && (
          <div className={`result-layout ${phase === "revealed" ? "is-revealed" : "is-laying"}`}>
            <div className="result-card-wrap">
              <div className="result-card"><CardFace card={selected.card} reversed={selected.reversed} /></div>
              <p className="orientation">{selected.reversed ? "✧  UMGEKEHRT GELEGT" : "✧  AUFRECHT GELEGT"}</p>
            </div>
            <section className="reading-copy" ref={resultRef} tabIndex={-1} aria-label="Deine Kartendeutung">
              {phase === "revealed" && <>
                <p className="section-kicker">{selected.card.family.toUpperCase()} &nbsp; / &nbsp; {selected.reversed ? "UMGEKEHRT" : "AUFRECHT"}</p>
                <h3>{selected.card.name}</h3>
                <div className="reading-divider">✦</div>
                <p className="meaning-label">DEINE DEUTUNG</p>
                <p className="meaning-text">{selected.reversed ? selected.card.reversed : selected.card.upright}</p>
                <div className="reflection"><span>✧</span><p><strong>Ein Gedanke für dich</strong><br />Was berührt dich an dieser Karte – und was möchtest du für deine Frage mitnehmen?</p></div>
              </>}
            </section>
          </div>
        )}

        {error && <p className="tarot-error" role="alert">{error}</p>}
        <div className="table-actions">
          {(phase === "welcome" || phase === "revealed") && (
            <button type="button" className="primary-action" onClick={shuffle}>
              <span>✧</span> {phase === "revealed" ? "Erneut mischen" : "Karten mischen"} <span>→</span>
            </button>
          )}
          {phase === "choosing" && <button type="button" className="secondary-action" onClick={shuffle}>↻ &nbsp; Noch einmal mischen</button>}
        </div>
      </section>

      <div className="tarot-footer">
        <div className="footer-ornament" aria-hidden="true">✧ &nbsp; ☾ &nbsp; ✧</div>
        <p>Tarot ist eine Einladung zur Selbstreflexion, keine Vorhersage und kein Ersatz für professionelle Beratung.</p>
        <details>
          <summary>Über das Kartenset</summary>
          <p>Dieses Set umfasst 22 Karten der Großen und 56 der Kleinen Arkana mit Stäben, Kelchen, Schwertern und Münzen. Es folgt der Rider-Waite-Smith-Reihenfolge mit Kraft VIII und Gerechtigkeit XI. Umgekehrte Karten werden als eigene Perspektive gelesen; nicht alle Tarottraditionen verwenden sie.</p>
          <p>Die Kartenmotive und deutschen Deutungen sind eigens für dieses Spiel gestaltet. Die Karten werden lokal im Browser zufällig gemischt; es werden keine Fragen oder Legungen gespeichert.</p>
          <p>Weiterlesen: <a href="https://ekliptio.com/learn/tarot-major-arcana/" target="_blank" rel="noopener nofollow">Große Arkana und Nummerierung</a> · <a href="https://crystalstones.com/learn-tarot" target="_blank" rel="noopener nofollow">Aufbau und Deutung</a></p>
        </details>
      </div>
    </main>
  );
}

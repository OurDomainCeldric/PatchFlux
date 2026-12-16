"use client";

import { useEffect, useRef, useState } from "react";
import { TAROT_CARDS, shuffleDeck, type DrawnCard, type TarotCard } from "@/lib/tarot";
import { getDetailedMeaning } from "@/lib/tarot-meanings";
import { deleteDaily, readDaily, writeDaily, type DailyCard } from "@/lib/tarot-storage";
import { TarotArt } from "@/components/TarotArt";

type Phase = "welcome" | "shuffling" | "choosing" | "laying" | "revealed";
type Spread = "single" | "three" | "daily";
const positions = ["Vergangenheit", "Gegenwart", "Mögliche Entwicklung"];

function localDate(): string {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function CardBack() {
  return (
    <span className="tarot-card-back" aria-hidden="true">
      <span className="back-border"><span className="back-sun">✺</span><span className="back-moon">☽</span></span>
    </span>
  );
}

function CardFace({ card, reversed }: { card: TarotCard; reversed: boolean }) {
  return (
    <div className={`card-face${reversed ? " card-face-reversed" : ""}`} aria-label={`${card.name}, ${reversed ? "umgekehrt" : "aufrecht"}`}>
      <div className="card-face-border">
        <span className="card-number">{card.number}</span>
        <div className="card-art" aria-hidden="true">
          <TarotArt card={card} />
        </div>
        <span className="card-title">{card.name}</span>
        <span className="card-family">{card.family}</span>
      </div>
    </div>
  );
}

export function TarotExperience() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [spread, setSpread] = useState<Spread>("single");
  const [deck, setDeck] = useState<DrawnCard[]>([]);
  const [selected, setSelected] = useState<DrawnCard[]>([]);
  const [rememberDaily, setRememberDaily] = useState(true);
  const [daily, setDaily] = useState<DailyCard | null>(null);
  const [dailyReadable, setDailyReadable] = useState(false);
  const [dailyError, setDailyError] = useState("");
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = useRef(false);
  const resultRef = useRef<HTMLElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (phase === "revealed") resultRef.current?.focus({ preventScroll: true });
  }, [phase, selected]);

  useEffect(() => {
    function refreshDaily() {
      try {
        setDaily(readDaily(window.localStorage));
        setDailyReadable(true);
        setDailyError("");
      } catch {
        setDailyReadable(false);
        setDailyError("Die gespeicherte Tageskarte konnte nicht gelesen werden. Vorhandene Daten werden nicht überschrieben.");
      }
    }
    refreshDaily();
    window.addEventListener("storage", refreshDaily);
    return () => window.removeEventListener("storage", refreshDaily);
  }, []);

  function showDaily(saved: DailyCard) {
    const card = TAROT_CARDS.find((item) => item.id === saved.card.id);
    if (!card) {
      setDailyError("Die gespeicherte Tageskarte ist nicht mehr im Kartenset enthalten und kann nicht angezeigt werden.");
      return;
    }
    setSelected([{ card, reversed: saved.card.reversed }]);
    setSpread("daily");
    setPhase("revealed");
    setError("");
  }

  function clearDaily() {
    if (!window.confirm("Die gespeicherte Tageskarte von diesem Gerät löschen?")) return;
    try {
      deleteDaily(window.localStorage);
      setDaily(null);
      setDailyReadable(true);
      setDailyError("");
    } catch {
      setDailyError("Die Tageskarte konnte nicht gelöscht werden.");
    }
  }

  function shuffle() {
    if (busy.current) return;
    if (spread === "daily" && rememberDaily) {
      if (!dailyReadable) {
        setDailyError("Die Tageskarte kann nicht sicher gespeichert werden. Prüfe die Browserspeicherung oder deaktiviere das Merken.");
        return;
      }
      try {
        const saved = readDaily(window.localStorage);
        setDaily(saved);
        if (saved?.date === localDate()) {
          showDaily(saved);
          return;
        }
      } catch {
        setDailyReadable(false);
        setDailyError("Die gespeicherte Tageskarte konnte nicht gelesen werden und wird nicht überschrieben.");
        return;
      }
    }
    let shuffled: DrawnCard[];
    try {
      shuffled = shuffleDeck();
    } catch {
      setError("Die Karten konnten nicht sicher gemischt werden. Bitte versuche es in einem aktuellen Browser erneut.");
      return;
    }
    busy.current = true;
    setError("");
    setSelected([]);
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
    if (spread === "daily" && rememberDaily) {
      try {
        const date = localDate();
        const current = readDaily(window.localStorage);
        if (current?.date === date) {
          setDaily(current);
          showDaily(current);
          setDailyError("Auf diesem Gerät wurde heute bereits eine Tageskarte gespeichert. Sie wird hier angezeigt.");
          busy.current = false;
          return;
        } else {
          const saved = { date, card: { id: choice.card.id, reversed: choice.reversed } };
          writeDaily(window.localStorage, saved);
          setDaily(saved);
          setDailyError("");
        }
      } catch {
        setDailyError("Die Tageskarte konnte nicht gespeichert werden. Deine aktuelle Legung bleibt sichtbar.");
      }
    }
    const nextSelected = [...selected, choice];
    setSelected(nextSelected);
    setDeck((current) => current.filter((entry) => entry.card.id !== choice.card.id));
    setPhase("laying");
    timer.current = setTimeout(() => {
      const complete = spread !== "three" || nextSelected.length === 3;
      setPhase(complete ? "revealed" : "choosing");
      busy.current = false;
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400);
  }

  function changeSpread(next: Spread) {
    if (busy.current || next === spread) return;
    setSpread(next);
    setSelected([]);
    setPhase("welcome");
    setError("");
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
        <div className="header-detail">KARTEN · IMPULSE · REFLEXION</div>
      </header>

      <section className="tarot-intro">
        <div className="eyebrow"><span /> EIN KLEINES RITUAL <span /></div>
        <h1>Die Antwort liegt <em>in dir.</em></h1>
        <p>Halte einen Moment inne. Atme durch und denke an eine Frage, die dich gerade begleitet. Die Karten schenken dir einen neuen Blickwinkel.</p>
        <div className="intro-stars" aria-hidden="true">✦ &nbsp; · &nbsp; ✧</div>
      </section>

      <section className="reading-table" aria-labelledby="table-title">
        <div className="table-heading">
          <div><p className="section-kicker">DEIN MOMENT</p><h2 id="table-title">{phase === "choosing" ? "Wähle deine Karte" : phase === "revealed" ? "Deine Legung" : "Dein Ritual"}</h2></div>
          <span className="deck-count">✧ &nbsp; 78 KARTEN</span>
        </div>
        <div className="table-rule" />
        {(phase === "welcome" || phase === "revealed") && (
          <fieldset className="spread-selector">
            <legend>Wie möchtest du heute legen?</legend>
            <div className="spread-grid">
              <label className="spread-option"><input type="radio" name="spread" checked={spread === "daily"} onChange={() => changeSpread("daily")} /><span className="spread-icon" aria-hidden="true">☼</span><span><strong>Tageskarte</strong><small>{daily?.date === localDate() ? "Dein heutiger Impuls wartet" : "Dein Impuls für heute"}</small></span></label>
              <label className="spread-option"><input type="radio" name="spread" checked={spread === "single"} onChange={() => changeSpread("single")} /><span className="spread-icon" aria-hidden="true">✦</span><span><strong>Einzelkarte</strong><small>Eine Frage, ein Impuls</small></span></label>
              <label className="spread-option"><input type="radio" name="spread" checked={spread === "three"} onChange={() => changeSpread("three")} /><span className="spread-icon" aria-hidden="true">✧</span><span><strong>Drei Karten</strong><small>Vergangenheit, Gegenwart, Ausblick</small></span></label>
            </div>
          </fieldset>
        )}
        {phase === "welcome" && spread !== "daily" && dailyReadable && daily?.date !== localDate() && (
          <div className="daily-invitation">
            <div><p className="section-kicker">DEIN MOMENT HEUTE</p><strong>Deine Tageskarte wartet auf dich</strong><span>Ein kleiner Impuls, nur für diesen Tag.</span></div>
            <button type="button" className="secondary-action" onClick={() => changeSpread("daily")}>Tageskarte wählen →</button>
          </div>
        )}
        {spread === "daily" && (
          <div className="daily-options">
            {(phase === "welcome" || phase === "revealed") && <label><input type="checkbox" checked={rememberDaily} onChange={(event) => setRememberDaily(event.target.checked)} /> Tageskarte auf diesem Gerät merken</label>}
            <p>Nur in diesem Browser gespeichert; du kannst das Merken abschalten oder die Karte löschen. Eine neue Tageskarte ersetzt die bisherige.</p>
            {daily && (phase === "welcome" || phase === "revealed") && <div className="daily-saved">
              <span>Zuletzt gemerkt: {daily.date.split("-").reverse().join(".")}</span>
              <button type="button" className="text-action" onClick={() => showDaily(daily)}>Karte ansehen</button>
              <button type="button" className="text-action" onClick={clearDaily}>Vergessen</button>
            </div>}
            {dailyError && <p className="tarot-error" role="alert">{dailyError}</p>}
          </div>
        )}
        <p className="phase-message" aria-live="polite">
          {phase === "welcome" && "Mische das Deck und lass dich von einer Karte anziehen."}
          {phase === "shuffling" && "Die Karten werden gemischt …"}
          {phase === "choosing" && (spread === "three" ? `Wähle Karte ${selected.length + 1} für ${positions[selected.length]}. Wische oder scrolle durch den Fächer.` : "Wähle intuitiv eine Karte aus dem Fächer. Wische oder scrolle durch das Deck.")}
          {phase === "laying" && "Deine Karte findet ihren Platz …"}
          {phase === "revealed" && (spread === "three" ? "Nimm dir Zeit für die Botschaft deiner Karten." : "Nimm dir Zeit für die Botschaft deiner Karte.")}
        </p>

        {spread === "three" && phase !== "welcome" && phase !== "shuffling" && (
          <ol className="spread-progress" aria-label="Positionen der Drei-Karten-Legung">
            {positions.map((position, index) => <li key={position} className={index < selected.length ? "is-filled" : ""}><span>{index < selected.length ? "✦" : `${index + 1}`}</span>{position}</li>)}
          </ol>
        )}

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

        {(phase === "laying" || phase === "revealed") && selected.length > 0 && (
          <section className="readings" ref={resultRef} tabIndex={-1} aria-label="Deine Kartendeutung">
            {(phase === "laying" ? [selected[selected.length - 1]] : selected).map((choice, index) => {
              const details = getDetailedMeaning(choice.card, choice.reversed);
              const position = phase === "laying" ? selected.length - 1 : index;
              return (
                <article className={`result-layout ${phase === "revealed" ? "is-revealed" : "is-laying"}`} key={choice.card.id}>
                  <div className="result-card-wrap">
                    {spread === "three" && <p className="position-label">{positions[position]}</p>}
                    <div className="result-card"><CardFace card={choice.card} reversed={choice.reversed} /></div>
                    <p className="orientation">{choice.reversed ? "✧  UMGEKEHRT GELEGT" : "✧  AUFRECHT GELEGT"}</p>
                  </div>
                  {phase === "revealed" && <div className="reading-copy">
                    <p className="section-kicker">{choice.card.family.toUpperCase()} &nbsp; / &nbsp; {choice.reversed ? "UMGEKEHRT" : "AUFRECHT"}</p>
                    <h3>{choice.card.name}</h3>
                    <div className="reading-divider">✦</div>
                    <p className="meaning-label">DEINE DEUTUNG</p>
                    <p className="meaning-text">{choice.reversed ? choice.card.reversed : choice.card.upright}</p>
                    <dl className="meaning-details">
                      <div><dt>Beziehungen</dt><dd>{details.relationships}</dd></div>
                      <div><dt>Beruf</dt><dd>{details.work}</dd></div>
                      <div><dt>Persönliche Entwicklung</dt><dd>{details.growth}</dd></div>
                    </dl>
                    <div className="reflection"><span>✧</span><p><strong>Ein Gedanke für dich</strong><br />Was berührt dich an dieser Karte – und was möchtest du für deine Frage mitnehmen?</p></div>
                  </div>}
                </article>
              );
            })}
          </section>
        )}
        {error && <p className="tarot-error" role="alert">{error}</p>}
        <div className="table-actions">
          {(phase === "welcome" || phase === "revealed") && (
            <button type="button" className="primary-action" onClick={shuffle}>
              <span>✧</span> {spread === "daily" && rememberDaily && daily?.date === localDate()
                ? "Heutige Tageskarte ansehen"
                : phase === "revealed" ? "Erneut mischen" : "Karten mischen"} <span>→</span>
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
          <p>Die Kartenmotive und deutschen Deutungen sind eigens für dieses Spiel gestaltet. Die Karten werden lokal im Browser zufällig gemischt. Die Tageskarte kann auf diesem Gerät gespeichert werden.</p>
          <p>Weiterlesen: <a href="https://ekliptio.com/learn/tarot-major-arcana/" target="_blank" rel="noopener nofollow">Große Arkana und Nummerierung</a> · <a href="https://crystalstones.com/learn-tarot" target="_blank" rel="noopener nofollow">Aufbau und Deutung</a></p>
        </details>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { TAROT_CARDS, type DrawnCard } from "@/lib/tarot";
import { readJournal, writeJournal, type JournalEntry } from "@/lib/tarot-storage";

type Spread = JournalEntry["spread"];
const cardNames = new Map(TAROT_CARDS.map((card) => [card.id, card.name]));
const spreadNames: Record<Spread, string> = {
  single: "Einzelkarte",
  three: "Drei-Karten-Legung",
  daily: "Tageskarte",
};

function describeCards(cards: JournalEntry["cards"]): string {
  return cards.map((card) => {
    const name = cardNames.get(card.id) ?? `Unbekannte Karte (${card.id})`;
    return `${name} (${card.reversed ? "umgekehrt" : "aufrecht"})`;
  }).join(" · ");
}

export function TarotJournal({ selected, spread }: { selected: DrawnCard[]; spread: Spread }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function refresh() {
      try {
        setEntries(readJournal(window.localStorage));
        setLoaded(true);
        setError("");
      } catch {
        setLoaded(false);
        setError("Das Tagebuch konnte nicht gelesen werden. Bitte prüfe die Browserspeicherung; vorhandene Einträge wurden nicht überschrieben.");
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  function save() {
    if (!text.trim()) return;
    try {
      const current = readJournal(window.localStorage);
      const entry: JournalEntry = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        text: text.trim(),
        cards: selected.map(({ card, reversed }) => ({ id: card.id, reversed })),
        spread,
      };
      const updated = [entry, ...current];
      writeJournal(window.localStorage, updated);
      setEntries(updated);
      setLoaded(true);
      setText("");
      setError("");
      setNotice("Dein Eintrag wurde auf diesem Gerät gespeichert.");
    } catch {
      setNotice("");
      setError("Der Eintrag konnte nicht gespeichert werden. Dein Text bleibt im Eingabefeld erhalten.");
    }
  }

  function remove(id: string) {
    if (!window.confirm("Diesen Tagebucheintrag unwiderruflich von diesem Gerät löschen?")) return;
    try {
      const updated = readJournal(window.localStorage).filter((entry) => entry.id !== id);
      writeJournal(window.localStorage, updated);
      setEntries(updated);
      setLoaded(true);
      setError("");
      setNotice("Der Eintrag wurde gelöscht.");
    } catch {
      setNotice("");
      setError("Der Eintrag konnte nicht gelöscht werden. Bitte prüfe die Browserspeicherung.");
    }
  }

  return (
    <section className="journal" aria-labelledby="journal-title">
      <p className="section-kicker">DEIN PERSÖNLICHER RAUM</p>
      <h2 id="journal-title">Dein Tarot-Tagebuch</h2>
      <p>Halte fest, was dich bewegt. Einträge werden nur auf Wunsch in diesem Browser auf diesem Gerät gespeichert – nicht an uns gesendet. Beim Löschen der Browserdaten können sie verloren gehen.</p>
      <label htmlFor="journal-text">Deine Gedanken</label>
      <textarea id="journal-text" value={text} onChange={(event) => setText(event.target.value)} placeholder="Was möchtest du für dich festhalten?" rows={5} />
      <p className="journal-context">
        {selected.length ? `Wird mit dieser ${spreadNames[spread]} gespeichert: ${describeCards(selected.map(({ card, reversed }) => ({ id: card.id, reversed })))}` : "Du kannst auch ohne gezogene Karte schreiben."}
      </p>
      <button type="button" className="secondary-action" onClick={save} disabled={!text.trim()}>Eintrag lokal speichern</button>
      {notice && <p className="storage-notice" role="status">{notice}</p>}
      {error && <p className="tarot-error" role="alert">{error}</p>}
      <div className="journal-entries">
        <h3>Deine Einträge</h3>
        {loaded && entries.length === 0 && <p>Noch keine Einträge auf diesem Gerät.</p>}
        {loaded && entries.map((entry) => (
          <article className="journal-entry" key={entry.id}>
            <div className="journal-entry-heading">
              <span>{new Date(entry.createdAt).toLocaleString("de-DE")} · {spreadNames[entry.spread]}</span>
              <button type="button" className="journal-delete" onClick={() => remove(entry.id)} aria-label={`Eintrag vom ${new Date(entry.createdAt).toLocaleString("de-DE")} löschen`}>Löschen</button>
            </div>
            {entry.cards.length > 0 && <p className="journal-context">{describeCards(entry.cards)}</p>}
            <p className="journal-entry-text">{entry.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

import type { TarotCard } from "./tarot";

type DetailedMeaning = {
  relationships: string;
  work: string;
  growth: string;
};

type Areas = readonly [relationships: string, work: string, growth: string];
type CardMeanings = readonly [upright: Areas, reversed: Areas];

const meanings: Record<string, CardMeanings> = {
  "major-0": [
    ["Eine neue Begegnung darf neugierig beginnen, ohne dass ihr schon wisst, wohin sie führt.", "Ein ungewohnter Aufgabenbereich könnte dich reizen; erkunde ihn, bevor du dich verbindlich festlegst.", "Ein erster Schritt ins Unbekannte kann Vertrauen stärken, wenn du zugleich deine Grenzen beachtest."],
    ["Vielleicht schützt dich Vorsicht vor Enttäuschung, hält dich aber auch von Begegnungen fern.", "Prüfe bei einer verlockenden Chance Bedingungen und Aufwand, bevor du dich kopfüber hineinstürzt.", "Unterscheide zwischen einem mutigen Experiment und einem Risiko, dessen Folgen du noch nicht bedacht hast."],
  ],
  "major-1": [
    ["Mit klaren Worten und aufmerksamen Gesten kannst du eine Verbindung bewusst mitgestalten.", "Setze deine vorhandenen Fähigkeiten gezielt für ein konkretes Vorhaben ein.", "Erkunde, welche Mittel dir bereits zur Verfügung stehen, statt auf den perfekten Moment zu warten."],
    ["Wenn Worte und Absichten auseinandergehen, kann ein ehrliches Gespräch Vertrauen schützen.", "Viele Ideen zugleich könnten deine Energie zerstreuen; wähle eine umsetzbare Priorität.", "Frage dich, ob Selbstzweifel deine Fähigkeiten verdecken oder ob dir tatsächlich noch Wissen fehlt."],
  ],
  "major-2": [
    ["Achte auf unausgesprochene Gefühle, ohne aus Zwischentönen sichere Schlüsse über andere zu ziehen.", "Beobachte eine Situation zunächst aufmerksam, bevor du vertrauliche Informationen weitergibst.", "Stille kann dir helfen, eine eigene Wahrnehmung von fremden Erwartungen zu unterscheiden."],
    ["Unklarheit zwischen euch muss nicht durch Vermutungen gefüllt werden; behutsames Nachfragen kann helfen.", "Wenn wichtige Informationen fehlen, bitte um Klarheit statt allein auf dein Bauchgefühl zu bauen.", "Vielleicht überhörst du deine Bedürfnisse im Alltagslärm; gönne ihnen einen ruhigen Moment."],
  ],
  "major-3": [
    ["Zuwendung und gemeinsame Zeit können Nähe nähren, wenn auch deine eigenen Bedürfnisse Platz haben.", "Eine kreative Idee könnte unter geduldiger Pflege und mit praktischer Unterstützung wachsen.", "Erlaube dir, Genuss und Erholung als Teil deiner Entwicklung ernst zu nehmen."],
    ["Fürsorge fühlt sich womöglich einseitig an; sprich darüber, was du geben kannst und was du brauchst.", "Kreativer Druck oder zu viele Anforderungen können einen Entwurf ersticken; schaffe wieder Freiraum.", "Prüfe, ob du dich selbst nur dann wertschätzt, wenn du für andere etwas leistest."],
  ],
  "major-4": [
    ["Verlässliche Absprachen und respektierte Grenzen können einer Beziehung Halt geben.", "Ein klarer Zuständigkeitsrahmen hilft dir, Verantwortung nachvollziehbar zu übernehmen.", "Struktur kann dich tragen, solange du sie an veränderte Bedürfnisse anpassen darfst."],
    ["Zu starre Regeln oder fehlende Verbindlichkeit könnten Nähe erschweren; handelt Grenzen gemeinsam aus.", "Hinterfrage Kontrolle, die Entscheidungen blockiert, und kläre zugleich offene Verantwortlichkeiten.", "Beobachte, wo dein Bedürfnis nach Sicherheit wenig Raum für Flexibilität lässt."],
  ],
  "major-5": [
    ["Gemeinsame Werte oder Rituale können verbinden, wenn sie für alle Beteiligten stimmig sind.", "Eine erfahrene Person oder ein bewährtes Verfahren könnte beim Lernen Orientierung bieten.", "Prüfe, welche Traditionen dich tragen und welche du bewusst neu auslegen möchtest."],
    ["Eine Beziehung muss nicht fremden Vorstellungen entsprechen; sprecht über eure eigenen Vereinbarungen.", "Wenn eine Regel den Zweck verfehlt, erkunde respektvoll alternative Vorgehensweisen.", "Hinterfrage übernommene Überzeugungen, ohne alles Vertraute vorschnell verwerfen zu müssen."],
  ],
  "major-6": [
    ["Aufrichtige Gespräche über Bedürfnisse und Werte können eine Verbindung vertiefen.", "Eine Entscheidung im Team gelingt eher, wenn Ziele und Erwartungen offen auf dem Tisch liegen.", "Frage dich, ob eine anstehende Wahl zu dem passt, was dir wirklich wichtig ist."],
    ["Unterschiedliche Wünsche verdienen Aufmerksamkeit, statt um der Harmonie willen übergangen zu werden.", "Ein Loyalitätskonflikt im Beruf lässt sich möglicherweise durch klare Prioritäten entwirren.", "Wenn du eine Wahl aus Angst aufschiebst, erkunde zunächst die Werte hinter beiden Möglichkeiten."],
  ],
  "major-7": [
    ["Unterschiedliche Bedürfnisse können nebeneinander bestehen, wenn ihr eine gemeinsame Richtung aushandelt.", "Ein klares Ziel und abgestimmte Schritte helfen, ein anspruchsvolles Projekt voranzubringen.", "Lenke deinen Ehrgeiz bewusst, statt dich allein vom Tempo antreiben zu lassen."],
    ["Wenn eine Person das Tempo bestimmt, kann ein Gespräch über Mitbestimmung hilfreich sein.", "Widersprüchliche Vorgaben oder hoher Druck laden dazu ein, den Kurs neu zu prüfen.", "Eine Pause kann zeigen, ob du aus Überzeugung handelst oder nur Kontrolle zurückgewinnen willst."],
  ],
  "major-8": [
    ["Geduld und ein freundlicher Umgang mit schwierigen Gefühlen können Vertrauen stärken.", "Bei Widerstand hilft möglicherweise ruhige Beharrlichkeit mehr als ein Kräftemessen.", "Selbstmitgefühl erlaubt dir, Mut zu zeigen, ohne deine Verletzlichkeit zu verleugnen."],
    ["Unsicherheit kann zu Rückzug oder Härte führen; bitte um Unterstützung, statt alles allein zu tragen.", "Erschöpfung ist ein Anlass, Belastung und verfügbare Hilfe zu prüfen, kein persönliches Versagen.", "Begegne deiner inneren Kritik mit derselben Geduld, die du einem nahestehenden Menschen schenken würdest."],
  ],
  "major-9": [
    ["Zeit für dich kann eine Verbindung bereichern, wenn du deinen Rückzugswunsch verständlich mitteilst.", "Vertiefte Recherche oder ungestörtes Arbeiten könnte eine eigene Antwort sichtbar machen.", "Alleinsein bietet Raum, deine Erfahrungen ohne den Druck schneller Meinungen zu betrachten."],
    ["Wenn Rückzug zur Einsamkeit wird, könnte ein vorsichtiger Kontakt zu einer vertrauten Person guttun.", "Du musst ein schwieriges Problem nicht isoliert lösen; hole bei Bedarf fachlichen Rat ein.", "Prüfe, ob deine Suche nach Klarheit dir dient oder dich vor Begegnungen abschirmt."],
  ],
  "major-10": [
    ["Veränderungen im Alltag können eure Rollen verschieben; sprecht darüber, was weiterhin Halt gibt.", "Ein Wechsel der Rahmenbedingungen lädt dazu ein, Pläne beweglich zu halten.", "Wiederkehrende Muster lassen sich beobachten, ohne jeden Wandel als vorherbestimmt zu deuten."],
    ["Ein vertrauter Beziehungskonflikt könnte erneut auftauchen; überlege, was du diesmal anders ansprechen möchtest.", "Verzögerungen liegen nicht immer in deiner Hand; konzentriere dich auf beeinflussbare nächste Schritte.", "Erkenne wiederkehrende Reaktionen und frage dich, welche kleine Entscheidung den Ablauf verändern kann."],
  ],
  "major-11": [
    ["Fairness entsteht, wenn beide Sichtweisen gehört und Vereinbarungen eingehalten werden.", "Wäge Fakten und Auswirkungen einer Entscheidung sorgfältig ab und dokumentiere Absprachen klar.", "Verantwortung für den eigenen Anteil schließt einen freundlichen Blick auf dich selbst ein."],
    ["Ein vorschnelles Urteil könnte ein Gespräch belasten; prüfe, welche Perspektive noch fehlt.", "Bei einer als unfair empfundenen Entscheidung kann es helfen, Kriterien und Zuständigkeiten zu klären.", "Unterscheide zwischen berechtigter Verantwortung und Schuldgefühlen für Dinge außerhalb deiner Kontrolle."],
  ],
  "major-12": [
    ["Ein Innehalten kann helfen, die Sicht eines anderen Menschen zu verstehen, ohne eigene Grenzen aufzugeben.", "Wenn ein Projekt feststeckt, betrachte die Aufgabe aus einer ungewohnten Perspektive.", "Nicht jede Pause muss gefüllt werden; Abstand kann neue Prioritäten sichtbar machen."],
    ["Dauerndes Nachgeben kann Unmut erzeugen; frage dich, welches Entgegenkommen noch freiwillig ist.", "Wenn Warten zum Dauerzustand wird, prüfe, welche Entscheidung du selbst treffen kannst.", "Ein Opfer ist nicht automatisch sinnvoll; du darfst eine alte Verpflichtung neu bewerten."],
  ],
  "major-13": [
    ["Eine überholte Dynamik darf sich verändern; ein Abschied von Gewohnheiten muss nicht das Ende der Verbindung bedeuten.", "Der Abschluss einer Aufgabe kann Platz für eine andere berufliche Richtung schaffen.", "Lass eine Rolle los, die nicht mehr zu dir passt, und gib dem Übergang Zeit."],
    ["Festhalten an früherer Nähe könnte ein notwendiges Gespräch erschweren; gehe behutsam mit der Veränderung um.", "Wenn ein ausgedienter Prozess weiterläuft, prüfe, welche kleinen Schritte eine Umstellung erleichtern.", "Widerstand gegen Abschied ist verständlich; erkunde, was du bewahren und was du loslassen möchtest."],
  ],
  "major-14": [
    ["Unterschiedliche Bedürfnisse lassen sich möglicherweise durch geduldiges Aushandeln verbinden.", "Abgestimmte Teilschritte und realistische Pausen können Zusammenarbeit nachhaltiger machen.", "Suche ein Maß, das Anstrengung und Erholung miteinander vereinbart."],
    ["Ein Ungleichgewicht beim Geben und Nehmen verdient ein ruhiges, konkretes Gespräch.", "Zu viele parallele Anforderungen können den Arbeitsrhythmus stören; justiere deine Prioritäten.", "Wenn du zwischen Extremen schwankst, probiere eine kleine, alltagstaugliche Anpassung."],
  ],
  "major-15": [
    ["Beobachte, ob Abhängigkeit, Eifersucht oder Schuldgefühle eure Freiheit einschränken, ohne vorschnell zu urteilen.", "Ein verlockendes Angebot verdient einen Blick auf Bedingungen und mögliche Verpflichtungen.", "Erkunde eine Gewohnheit, die kurzfristig entlastet, aber langfristig deinen Spielraum verengt."],
    ["Eine einengende Dynamik kann sich lockern, wenn du Unterstützung suchst und deine Grenzen ernst nimmst.", "Du darfst prüfen, wie du dich schrittweise aus einer belastenden Verpflichtung lösen kannst.", "Würdige kleine Veränderungen bei alten Mustern, statt sofortige Befreiung von dir zu verlangen."],
  ],
  "major-16": [
    ["Ein erschüttertes Bild voneinander kann Raum für Ehrlichkeit schaffen; Sicherheit und Grenzen gehen dabei vor.", "Wenn eine Annahme im Projekt nicht trägt, hilft es, Grundlagen und Risiken neu zu prüfen.", "Unerwartete Einsichten dürfen verunsichern; suche Halt in dem, was dir gerade guttut."],
    ["Ein schwelender Konflikt muss nicht eskalieren, bevor er angesprochen werden darf.", "Prüfe, ob eine bekannte Schwachstelle aus Sorge vor Veränderung zu lange bestehen bleibt.", "Innere Neuordnung kann langsam geschehen; du musst nicht alles auf einmal umwerfen."],
  ],
  "major-17": [
    ["Nach einer Enttäuschung kann vorsichtige Offenheit wieder Vertrauen ermöglichen.", "Ein sinnvolles Ziel kann nach einer schwierigen Phase Orientierung geben, ohne sofortige Ergebnisse zu verlangen.", "Gib deiner Erholung Raum und achte auf kleine Quellen von Zuversicht."],
    ["Wenn Vertrauen noch verletzt ist, darf Nähe langsam wachsen und braucht keine erzwungene Zuversicht.", "Enttäuschte Erwartungen können die Motivation dämpfen; ein erreichbarer Zwischenschritt hilft bei der Neuorientierung.", "Du musst Hoffnung nicht vorspielen; suche zunächst nach dem, was dich konkret unterstützt."],
  ],
  "major-18": [
    ["Unsicherheit kann Vermutungen über andere verstärken; frage behutsam nach, bevor du Schlüsse ziehst.", "Bei unklaren Informationen lohnt sich eine Überprüfung, bevor du eine Zusage machst.", "Gefühle und Träume können Hinweise geben, sind aber keine Beweise für befürchtete Ereignisse."],
    ["Ein Missverständnis könnte sich klären, wenn ihr Vermutungen und tatsächliche Aussagen voneinander trennt.", "Prüfe neu verfügbare Fakten, auch wenn frühere Zweifel noch nachwirken.", "Ein alter Zweifel darf langsam an Einfluss verlieren; vertraue auf überprüfbare kleine Schritte."],
  ],
  "major-19": [
    ["Geteilte Freude und offene Wertschätzung können Nähe stärken, ohne schwierige Themen auszuschließen.", "Ein sichtbarer Fortschritt darf gefeiert und der Beitrag aller Beteiligten anerkannt werden.", "Nimm wahr, was dir Energie schenkt, und erlaube dir unbeschwerte Momente."],
    ["Wenn Freude von unausgesprochenen Erwartungen überlagert wird, sprecht über das, was tatsächlich gut tut.", "Ein Erfolg fühlt sich vielleicht weniger leicht an als erwartet; achte auch auf deine Erholung.", "Du musst nicht ständig strahlen; auch gedämpfte Stimmung verdient freundliche Aufmerksamkeit."],
  ],
  "major-20": [
    ["Ein rückblickendes Gespräch kann helfen, alte Rollen zu verstehen und neue Absprachen zu treffen.", "Bewerte Erfahrungen aus einem abgeschlossenen Projekt, bevor du eine neue Richtung wählst.", "Erlaube dir, aus früheren Entscheidungen zu lernen, ohne dich dauerhaft an ihnen zu messen."],
    ["Angst vor Bewertung könnte ein klärendes Gespräch verzögern; wähle einen Rahmen, der sich sicher anfühlt.", "Starke Selbstkritik kann den Blick auf deine Fortschritte verstellen; suche differenziertes Feedback.", "Ein Neubeginn braucht kein endgültiges Urteil über dein früheres Ich."],
  ],
  "major-21": [
    ["Würdigt gemeinsam, was ihr erreicht habt, und lasst einer Verbindung Raum, sich weiterzuentwickeln.", "Ein abgeschlossener Auftrag lädt dazu ein, Ergebnisse zu teilen und Erfahrungen zu sichern.", "Erkenne deinen Weg als Ganzes an, bevor du das nächste Ziel formulierst."],
    ["Ein offenes Gespräch oder ein nicht ausgesprochener Abschied könnte noch Aufmerksamkeit brauchen.", "Vor dem Projektabschluss lohnt ein Blick auf verbliebene Aufgaben und realistische Erwartungen.", "Vollendung muss nicht Perfektion bedeuten; entscheide, was du guten Gewissens ruhen lassen kannst."],
  ],
  "staebe-1": [
    ["Ein gemeinsamer Einfall kann frischen Schwung in eine Begegnung bringen.", "Probiere eine kreative Idee in einem kleinen ersten Schritt aus.", "Folge deiner Neugier und beobachte, was deine Begeisterung wirklich weckt."],
    ["Wenn der Funke gerade fehlt, schafft ein ehrliches Gespräch mehr Nähe als gespielte Begeisterung.", "Ein neuer Ansatz braucht vielleicht noch Zeit oder passende Ressourcen, bevor du startest.", "Prüfe, ob Müdigkeit oder eine fremde Erwartung deinen Antrieb dämpft."],
  ],
  "staebe-2": [
    ["Sprecht darüber, welche gemeinsamen Möglichkeiten euch reizen und wo eure Wege unterschiedlich sind.", "Vergleiche bei einem Vorhaben Reichweite, Aufwand und nächste Schritte, bevor du dich festlegst.", "Du darfst über vertraute Grenzen hinausdenken und dennoch vorsichtig planen."],
    ["Die Angst vor Veränderung könnte gemeinsame Pläne bremsen; beginnt mit einer überschaubaren Entscheidung.", "Wenn zu viele Optionen lähmen, lege ein einfaches Kriterium für die Auswahl fest.", "Erkunde, ob du aus guter Vorbereitung wartest oder weil das Unbekannte dich einschüchtert."],
  ],
  "staebe-3": [
    ["Gemeinsame Pläne können wachsen, wenn ihr offen über Erwartungen und Unterstützung sprecht.", "Ein erster Erfolg lädt ein, Kooperationen und nächste Entwicklungsschritte zu prüfen.", "Richte den Blick über den Anfang hinaus und würdige zugleich das bereits Erreichte."],
    ["Unterschiedliche Vorstellungen von der Zukunft verdienen Klärung, bevor Enttäuschung entsteht.", "Wenn Ergebnisse auf sich warten lassen, überprüfe Zeitplan und Annahmen statt deinen Einsatz abzuwerten.", "Ein Umweg kann zeigen, welche Erwartungen du an deinen Fortschritt anpassen möchtest."],
  ],
  "staebe-4": [
    ["Ein gemeinsamer Meilenstein oder ein einfaches Treffen kann Zugehörigkeit spürbar machen.", "Feiere mit deinem Team einen erreichten Abschnitt, bevor das nächste Projekt beginnt.", "Nimm dir Zeit, einen sicheren Ort und deine bisherigen Schritte zu würdigen."],
    ["Bei einer Feier musst du dich nicht zugehörig fühlen, wenn offene Spannungen im Raum stehen.", "Unklare Rollen im Team können einen Erfolg überschatten; erkenne unterschiedliche Beiträge an.", "Frage dich, welche Form von Gemeinschaft dir wirklich Geborgenheit gibt."],
  ],
  "staebe-5": [
    ["Verschiedene Wünsche können Reibung erzeugen; versucht, einander ausreden zu lassen.", "Ein Wettbewerb der Ideen kann nützlich sein, solange Diskussionen respektvoll bleiben.", "Übe, Widerspruch auszuhalten, ohne ihn sofort als Angriff zu verstehen."],
    ["Ein vermiedener Streit könnte weiter Energie binden; sprich das konkrete Thema in ruhigem Rahmen an.", "Entscheide, welche Auseinandersetzung im Team klärend ist und welche nur Kräfte verbraucht.", "Du darfst aus einem unnötigen Kräftemessen aussteigen, ohne deine Meinung aufzugeben."],
  ],
  "staebe-6": [
    ["Anerkenne die Unterstützung anderer und erlaube dir zugleich, Lob anzunehmen.", "Ein sichtbarer Erfolg kann ein Anlass sein, Leistungen fair mit dem Team zu teilen.", "Freue dich über Fortschritt, ohne deinen Wert allein an Beifall zu knüpfen."],
    ["Wenn du dich übersehen fühlst, teile deinen Wunsch nach Wertschätzung konkret mit.", "Fehlende Anerkennung muss nicht deinen Beitrag entwerten; halte deine Ergebnisse nachvollziehbar fest.", "Erkunde, welche eigenen Maßstäbe dir Halt geben, wenn Zustimmung ausbleibt."],
  ],
  "staebe-7": [
    ["Eine klare Grenze kann eine Verbindung schützen, auch wenn sie zunächst auf Widerstand trifft.", "Vertrete einen gut begründeten Standpunkt und bleibe offen für sachliche Einwände.", "Wähle bewusst, wofür du einstehst, statt jede Kritik bekämpfen zu müssen."],
    ["Ständige Verteidigung kann Nähe erschweren; prüfe, wo ein Gespräch sicher genug für Offenheit ist.", "Wenn du dich überfordert fühlst, suche Verbündete und priorisiere die wichtigsten Aufgaben.", "Nicht jede Herausforderung verlangt eine Antwort; du darfst deine Kräfte schonen."],
  ],
  "staebe-8": [
    ["Eine offene Nachricht kann Bewegung in einen Austausch bringen, wenn beide Zeit zum Antworten haben.", "Bei schnellem Fortschritt helfen kurze, klare Absprachen über die nächsten Schritte.", "Nutze einen Motivationsschub, ohne deine Bedürfnisse dem Tempo unterzuordnen."],
    ["Verzögerte Antworten müssen keine Ablehnung bedeuten; frage bei Bedarf freundlich nach.", "Viele Nachrichten zugleich können Fehler begünstigen; sortiere Dringendes vor einer Entscheidung.", "Verlangsame bewusst, wenn dich die Geschwindigkeit anderer mitreißt."],
  ],
  "staebe-9": [
    ["Frühere Verletzungen können Vorsicht erklären; teile deine Grenzen, ohne Nähe erzwingen zu müssen.", "Deine Erfahrung hilft bei einer letzten Anstrengung, doch plane ausreichend Erholung ein.", "Ausdauer und Selbstschutz dürfen zusammengehören; du musst nicht ständig wachsam sein."],
    ["Wenn Misstrauen jede Begegnung prägt, kann ein Gespräch mit einer vertrauten Person entlasten.", "Erschöpfung nach langem Einsatz ist ein Signal, Aufgaben und Unterstützung neu zu verteilen.", "Eine Pause ist keine Niederlage, sondern kann deine Kraft bewahren."],
  ],
  "staebe-10": [
    ["Wenn du zu viel für andere trägst, sprich über eine fairere Verteilung der Verantwortung.", "Priorisiere deine Aufgaben und prüfe, was du delegieren oder verschieben kannst.", "Frage dich, welche Verpflichtungen du freiwillig trägst und welche du loslassen darfst."],
    ["Eine Last abzugeben kann Nähe ermöglichen, auch wenn es zunächst ungewohnt ist, um Hilfe zu bitten.", "Ein übervoller Aufgabenplan verlangt konkrete Entlastung statt bloß mehr Anstrengung.", "Lerne, ein Nein als Schutz deiner Kräfte und nicht als persönliches Versagen zu sehen."],
  ],
  "staebe-11": [
    ["Eine spielerische Einladung kann eine Verbindung beleben, wenn sie für beide passt.", "Erkunde eine neue Idee experimentell, bevor du einen vollständigen Plan erwartest.", "Neugier darf ein Anfang sein; Fehler können Teil des Ausprobierens sein."],
    ["Ein angekündigtes Vorhaben bleibt vielleicht vage; frage nach, was wirklich gewünscht ist.", "Begeisterung allein ersetzt keinen nächsten Schritt; halte den Einstieg klein und konkret.", "Wenn du dich schnell ablenken lässt, wähle ein Experiment, dem du etwas Zeit gibst."],
  ],
  "staebe-12": [
    ["Leidenschaft und Unternehmungslust können verbinden, solange Absprachen nicht übergangen werden.", "Dein Tatendrang kann ein Projekt beleben; prüfe vor dem Start Kapazitäten und Richtung.", "Mut zum Handeln gewinnt durch die Bereitschaft, unterwegs zuzuhören."],
    ["Ein schnelles Annähern und Zurückziehen kann verunsichern; sprecht über Tempo und Erwartungen.", "Überstürzte Zusagen können später belasten; plane vor dem nächsten Sprint einen kurzen Halt ein.", "Beobachte, ob du aus echter Begeisterung handelst oder vor Langeweile davonläufst."],
  ],
  "staebe-13": [
    ["Wärme und Selbstvertrauen können andere ermutigen, sich ebenfalls offen zu zeigen.", "Bringe deine kreative Sicht ein und gib auch den Ideen anderer Raum.", "Pflege Tätigkeiten, bei denen du deine Lebendigkeit ohne Vergleich mit anderen spürst."],
    ["Vergleiche oder Eifersucht können Unsicherheit verdecken; sprich über Bedürfnisse statt über Konkurrenz.", "Wenn du dich zurückhältst, erinnere dich an konkrete Beiträge, die dir bereits gelungen sind.", "Dein Selbstwert muss nicht von ständiger Ausstrahlung oder Zustimmung abhängen."],
  ],
  "staebe-14": [
    ["Eine gemeinsame Vision kann verbinden, wenn Entscheidungen nicht allein von einer Person bestimmt werden.", "Vermittle ein klares Ziel und höre auf praktische Einwände der Beteiligten.", "Verantworte deinen Einfluss, ohne deine Vorstellungen anderen aufzudrängen."],
    ["Wenn Führung in einer Beziehung zu Dominanz wird, sind Mitbestimmung und Grenzen besonders wichtig.", "Eine starre Vision kann gute Hinweise übersehen; lade andere ausdrücklich zum Widerspruch ein.", "Prüfe, ob dein Ehrgeiz noch deinen Werten dient oder vor allem Kontrolle sichern soll."],
  ],
  "kelche-1": [
    ["Ein offenes Gespräch über Gefühle kann einer Verbindung neue Tiefe geben.", "Ein herzliches Miteinander kann kreative Zusammenarbeit fördern, ohne professionelle Grenzen aufzulösen.", "Nimm neue Gefühle neugierig wahr, ohne sie sofort erklären zu müssen."],
    ["Wenn Verletzlichkeit schwerfällt, darfst du Vertrauen langsam und in sicherem Rahmen aufbauen.", "Emotionale Erschöpfung kann die Zusammenarbeit beeinflussen; achte auf Pausen und klare Grenzen.", "Gib unterdrückten Gefühlen behutsam Raum, statt dich zu einem Ausdruck zu drängen."],
  ],
  "kelche-2": [
    ["Gegenseitiges Zuhören und freiwilliges Entgegenkommen können eine Verbindung vertiefen.", "Eine faire Partnerschaft im Beruf profitiert von klaren Erwartungen und geteiltem Vertrauen.", "Erkunde, wie du Verbundenheit erleben kannst, ohne deine Eigenständigkeit aufzugeben."],
    ["Ein Ungleichgewicht zwischen Geben und Nehmen kann durch konkrete Absprachen sichtbar werden.", "Wenn eine Zusammenarbeit stockt, klärt Beiträge und Erwartungen auf beiden Seiten.", "Nimm eigene Bedürfnisse ernst, auch wenn du dir Harmonie wünschst."],
  ],
  "kelche-3": [
    ["Freundschaft und gemeinsame Freude können ein unterstützendes Netz stärken.", "Würdige einen Teamerfolg und die Menschen, die dazu beigetragen haben.", "Erlaube dir Gemeinschaft, in der du nicht erst etwas leisten musst."],
    ["Gefühle von Ausschluss verdienen Beachtung; suche Menschen, bei denen du dich willkommen fühlst.", "Zu viele soziale Verpflichtungen im Team können Kraft kosten; wähle bewusst, woran du teilnimmst.", "Unterscheide nährende Geselligkeit von Treffen, nach denen du dich erschöpft fühlst."],
  ],
  "kelche-4": [
    ["Innere Distanz kann ein Hinweis auf unerfüllte Bedürfnisse sein; teile sie ohne Vorwurf mit.", "Betrachte ein Angebot in Ruhe und prüfe, ob es deinen Interessen entspricht.", "Eine nachdenkliche Pause kann zeigen, wonach du dich emotional sehnst."],
    ["Nach einer Phase des Rückzugs darfst du eine Einladung vorsichtig neu betrachten.", "Eine bisher übersehene Möglichkeit könnte interessant sein, wenn sie zu deinen Zielen passt.", "Öffne dich kleinen Anregungen, ohne dich zu einer sofortigen Veränderung zu verpflichten."],
  ],
  "kelche-5": [
    ["Enttäuschung über eine Verbindung darf betrauert werden; vorhandene Unterstützung bleibt dennoch beachtenswert.", "Ein Rückschlag verdient Raum, bevor du auswertest, welche Möglichkeiten noch offenstehen.", "Gib Verlustgefühlen Zeit, ohne von dir einen schnellen positiven Blick zu verlangen."],
    ["Wenn du bereit bist, kann ein vertrautes Gespräch den Blick über eine Enttäuschung hinaus weiten.", "Nach einem misslungenen Vorhaben darfst du behutsam wieder nutzbare Erfahrungen sammeln.", "Heilung verläuft nicht geradlinig; würdige kleine Momente neuer Zuversicht."],
  ],
  "kelche-6": [
    ["Eine freundliche Erinnerung oder vertraute Geste kann Nähe schaffen, wenn sie für beide angenehm ist.", "Frühere Erfahrungen können bei einer aktuellen Aufgabe helfen; prüfe, was heute noch passt.", "Erinnere dich an eine frühere Freude und erkunde, ob sie auch heute Raum haben darf."],
    ["Nostalgie kann frühere Schwierigkeiten verdecken; begegne einer Verbindung so, wie sie heute ist.", "Ein altes Vorgehen muss nicht allein deshalb richtig sein, weil es früher funktioniert hat.", "Würdige deine Geschichte, ohne dich an ein früheres Selbstbild zu binden."],
  ],
  "kelche-7": [
    ["Viele Vorstellungen von Nähe können verwirren; sprich darüber, was du tatsächlich brauchst.", "Vergleiche attraktive Angebote anhand konkreter Bedingungen statt allein anhand großer Versprechen.", "Unterscheide Wunschbilder von Möglichkeiten, die du praktisch erkunden möchtest."],
    ["Klarere Prioritäten können helfen, eine Beziehung nicht länger an unrealistischen Idealen zu messen.", "Wähle aus mehreren Optionen eine aus und überprüfe sie mit einem kleinen Versuch.", "Du darfst eine Fantasie loslassen, wenn sie nicht mehr zu deinen Werten passt."],
  ],
  "kelche-8": [
    ["Wenn eine Verbindung wichtige Bedürfnisse dauerhaft unberücksichtigt lässt, darfst du deine Möglichkeiten in Ruhe prüfen.", "Der Wunsch nach sinnvollerer Arbeit kann Anlass sein, Alternativen zu erkunden, bevor du entscheidest.", "Ein bewusster Abschied von Vertrautem kann Raum für persönliche Werte schaffen."],
    ["Zwischen Bleiben und Gehen zu schwanken ist verständlich; kläre, was du noch ansprechen möchtest.", "Bevor du eine Aufgabe verlässt oder weiterführst, prüfe Ressourcen und offene Fragen.", "Erkunde, ob du aus Gewohnheit festhältst oder ob noch etwas Wertvolles Aufmerksamkeit braucht."],
  ],
  "kelche-9": [
    ["Genieße angenehme Nähe und achte darauf, dass auch die Wünsche anderer gehört werden.", "Ein erreichtes Ziel darf Zufriedenheit schenken; teile Freude ohne Leistungsdruck.", "Nimm bewusst wahr, was dir bereits guttut, und erlaube dir Genuss."],
    ["Ein erfüllter Wunsch garantiert keine Nähe; frage dich, welche Verbindung du dir wirklich erhoffst.", "Äußere Anerkennung kann sich leer anfühlen, wenn die Aufgabe deinen Werten widerspricht.", "Hinterfrage, ob ein lang gehegter Wunsch dich noch nährt oder nur ein altes Ideal erfüllt."],
  ],
  "kelche-10": [
    ["Emotionale Sicherheit wächst durch gelebte Fürsorge und Platz für unterschiedliche Gefühle.", "Ein unterstützendes Arbeitsumfeld entsteht durch gemeinsame Werte und verlässliche Absprachen.", "Erlaube dir, Zugehörigkeit auch in unvollkommenen Momenten wahrzunehmen."],
    ["Ein Bild von perfekter Harmonie kann Konflikte verdecken; gebt auch schwierigen Gefühlen Raum.", "Wenn die Teamkultur nur nach außen harmonisch wirkt, können ehrliche Rückmeldungen helfen.", "Du musst kein fremdes Ideal von Familie oder Glück erfüllen, um Verbundenheit zu verdienen."],
  ],
  "kelche-11": [
    ["Eine zarte Nachricht oder ein ehrliches Kompliment kann Nähe vorsichtig eröffnen.", "Ein ungewohnter kreativer Impuls verdient einen spielerischen Versuch.", "Nimm ein überraschendes Gefühl ernst, ohne sofort eine feste Bedeutung daraus abzuleiten."],
    ["Unsicherheit beim Zeigen von Gefühlen braucht Geduld; wähle Worte, die sich sicher anfühlen.", "Wenn eine kreative Idee schwer greifbar bleibt, skizziere sie zunächst ohne Anspruch auf Perfektion.", "Du darfst verletzlich sein und gleichzeitig selbst bestimmen, wem du dich öffnest."],
  ],
  "kelche-12": [
    ["Eine herzliche Einladung kann Nähe fördern, wenn Worte und tatsächliche Bedürfnisse zusammenpassen.", "Verbinde eine inspirierende Vision mit konkreten Vereinbarungen und erreichbaren Schritten.", "Folge einer sinnvollen Sehnsucht und prüfe zugleich, was im Alltag tragfähig ist."],
    ["Idealisierung kann den Blick auf eine Person verstellen; achte auf Verhalten ebenso wie auf Worte.", "Ein schönes Versprechen verdient eine Prüfung von Umfang, Zeit und Zuständigkeiten.", "Wenn Stimmungen deine Richtung häufig ändern, gib einer Entscheidung etwas Abstand."],
  ],
  "kelche-13": [
    ["Einfühlsames Zuhören kann Vertrauen stärken, solange du nicht alle Gefühle anderer übernehmen musst.", "Deine Sensibilität für Zwischentöne kann im Team helfen, wenn du Beobachtungen behutsam ansprichst.", "Mitgefühl für andere darf mit Fürsorge für dich selbst einhergehen."],
    ["Wenn dich die Stimmung anderer überwältigt, schaffe freundliche Grenzen und Zeit für dich.", "Emotionale Anforderungen im Beruf dürfen benannt und angemessen verteilt werden.", "Frage dich, welche Gefühle deine eigenen sind und welche du von außen aufnimmst."],
  ],
  "kelche-14": [
    ["Besonnenheit und ehrliche Gefühle können auch in schwierigen Gesprächen Sicherheit vermitteln.", "Bei Spannungen im Team hilft ruhiges Zuhören, ohne notwendige Entscheidungen zu vermeiden.", "Emotionale Reife bedeutet nicht Gefühllosigkeit, sondern einen bewussten Umgang mit dem Erlebten."],
    ["Zurückgehaltene Gefühle können Distanz schaffen; suche einen sicheren Weg, sie auszusprechen.", "Wenn Stimmungen Entscheidungen beeinflussen, verschaffe dir Abstand und hole eine weitere Sicht ein.", "Du musst Belastungen nicht hinter einer ruhigen Fassade verbergen; Unterstützung anzunehmen ist erlaubt."],
  ],
  "schwerter-1": [
    ["Ein klares, respektvolles Gespräch kann ein Missverständnis auflösen.", "Ein präzise formulierter Gedanke hilft, ein komplexes Problem zu strukturieren.", "Prüfe eine neue Erkenntnis und nutze sie, um bewusster zu entscheiden."],
    ["Scharfe oder ungenaue Worte können verletzen; formuliere deine Frage noch einmal behutsam.", "Fehlende Informationen erschweren ein Urteil; kläre Begriffe und Fakten vor der Entscheidung.", "Wenn Gedanken kreisen, kann es helfen, Beobachtungen von Interpretationen zu trennen."],
  ],
  "schwerter-2": [
    ["Bei einem ungelösten Thema könnt ihr euch Zeit nehmen und dennoch einen Termin zum Weiterreden vereinbaren.", "Eine schwierige Wahl braucht vielleicht noch Informationen über beide Alternativen.", "Erkenne an, dass Unentschiedenheit schützen kann, und frage dich, was dir Klarheit geben würde."],
    ["Aufgeschobene Spannungen können belasten; sprich zuerst einen überschaubaren Teil des Themas an.", "Zu viele widersprüchliche Daten lassen sich durch klare Entscheidungskriterien ordnen.", "Nimm deine Augenbinde sinnbildlich ab und prüfe, welche Tatsache du bisher vermeidest."],
  ],
  "schwerter-3": [
    ["Eine verletzende Erfahrung verdient Anerkennung und gegebenenfalls Unterstützung durch vertraute Menschen.", "Enttäuschendes Feedback kann schmerzen; trenne konkrete Hinweise von pauschalen Urteilen.", "Gib Traurigkeit Raum, ohne daraus eine Aussage über deinen Wert abzuleiten."],
    ["Eine alte Verletzung kann noch nachwirken; Heilung und erneutes Vertrauen dürfen langsam entstehen.", "Nach einem Rückschlag kannst du in deinem Tempo prüfen, was du daraus mitnehmen möchtest.", "Freundlichkeit mit dir selbst kann helfen, Schmerz zu verarbeiten, ohne ihn kleinzureden."],
  ],
  "schwerter-4": [
    ["Eine vereinbarte Gesprächspause kann beiden Raum geben, sich zu sammeln.", "Erholung und Abstand können die Konzentration vor einer anspruchsvollen Aufgabe stärken.", "Plane bewusst Ruhe ein, statt sie erst nach vollständiger Erschöpfung zu erlauben."],
    ["Wenn Schweigen ein Problem dauerhaft verdeckt, vereinbart einen behutsamen Wiedereinstieg ins Gespräch.", "Innere Unruhe oder fehlende Pausen können die Arbeit erschweren; prüfe deine Belastung.", "Finde einen kleinen Ruhepunkt, auch wenn es dir schwerfällt, wirklich abzuschalten."],
  ],
  "schwerter-5": [
    ["Frage dich bei einem Streit, ob der Wunsch zu gewinnen die Verbindung mehr kostet als er nützt.", "Ein Wettbewerb im Team braucht faire Regeln, damit Erfolge nicht auf Kosten anderer gehen.", "Erkenne deinen Anteil an einer Auseinandersetzung, ohne Verantwortung anderer zu übernehmen."],
    ["Ein erschöpfender Streit darf beendet werden; Versöhnung braucht jedoch Freiwilligkeit und sichere Grenzen.", "Ein klärendes Gespräch nach einem Konflikt kann die Zusammenarbeit neu ordnen.", "Du kannst eine harte Haltung überdenken, ohne dich zu einer Entschuldigung unter Druck zu setzen."],
  ],
  "schwerter-6": [
    ["Ein Übergang zu ruhigeren Gesprächen kann Zeit brauchen; Unterstützung darf dabei willkommen sein.", "Ein Wechsel von Vorgehen oder Umfeld gelingt leichter mit einem realistischen Übergangsplan.", "Nimm hilfreiche Erfahrungen mit und erwarte nicht, dass alle Sorgen sofort verschwinden."],
    ["Ungeklärte Gefühle können einen Abschied begleiten; gib ihnen Raum, bevor du schnelle Antworten verlangst.", "Wenn eine Umstellung stockt, prüfe, welche praktischen Hindernisse noch bestehen.", "Ein Ortswechsel allein löst nicht jedes innere Thema; du darfst dir dabei Hilfe holen."],
  ],
  "schwerter-7": [
    ["Vertrauen profitiert von Ehrlichkeit; überlege, ob ein Ausweichen ein notwendiges Gespräch ersetzt.", "Ein kluger Plan ist hilfreich, solange Absprachen transparent und fair bleiben.", "Prüfe, ob eine Strategie dich schützt oder dich von deinen eigenen Werten entfernt."],
    ["Ein bisher verschwiegenes Thema kann behutsam angesprochen werden, wenn der Rahmen sicher ist.", "Ein Umweg oder Fehler lässt sich möglicherweise korrigieren, indem du ihn offen benennst.", "Du darfst eine unpassende Strategie ändern, ohne dich für immer auf sie festzulegen."],
  ],
  "schwerter-8": [
    ["Befürchtungen können Gespräche einengen; eine vertraute Person kann beim Sortieren der Möglichkeiten helfen.", "Wenn eine Aufgabe ausweglos wirkt, zerlege sie in beeinflussbare und äußere Bedingungen.", "Gedanken sind nicht immer Tatsachen; erkunde behutsam einen kleinen verfügbaren Handlungsspielraum."],
    ["Du darfst eine einengende Rolle hinterfragen und Unterstützung beim Setzen von Grenzen suchen.", "Eine neue Perspektive kann Optionen sichtbar machen, die unter Druck übersehen wurden.", "Jede kleine selbstbestimmte Entscheidung kann Vertrauen in die eigene Handlungsfähigkeit stärken."],
  ],
  "schwerter-9": [
    ["Belastende Sorgen musst du nicht allein tragen; ein Gespräch mit einer vertrauten Person kann entlasten.", "Nächtliches Grübeln über Arbeit verdient Aufmerksamkeit; notiere offene Punkte und plane eine Pause.", "Unterscheide sorgende Gedanken von überprüfbaren Fakten und hole bei Bedarf Unterstützung."],
    ["Ausgesprochene Sorgen können an Gewicht verlieren; wähle dafür jemanden, bei dem du dich sicher fühlst.", "Nach anhaltendem Stress kann es helfen, Belastung und erreichbare Unterstützung konkret zu benennen.", "Auch wenn Anspannung langsam nachlässt, darfst du weiter freundlich für dich sorgen."],
  ],
  "schwerter-10": [
    ["Ein schmerzhafter Abschluss braucht Mitgefühl und klare Grenzen; suche Halt bei verlässlichen Menschen.", "Wenn ein Vorhaben nicht weiterträgt, darf zunächst Erholung vor der Auswertung stehen.", "Ein Ende beschreibt eine Erfahrung, nicht deinen Wert oder deine gesamte Zukunft."],
    ["Nach einer schweren Phase können kleine Zeichen von Erholung auftauchen, ohne dass Vertrauen sofort zurückkehren muss.", "Ein gescheitertes Projekt kann behutsam abgeschlossen werden, bevor neue Aufgaben hinzukommen.", "Erlaube dir langsame Regeneration und Unterstützung, statt eine schnelle Wende zu erwarten."],
  ],
  "schwerter-11": [
    ["Neugierige Fragen können Verständnis schaffen, wenn du nicht jedes Detail kontrollieren willst.", "Prüfe neue Informationen sorgfältig und teile Erkenntnisse mit nachvollziehbaren Quellen.", "Ein offener, wacher Geist darf lernen, ohne schon alle Antworten zu kennen."],
    ["Gerüchte oder vorschnelle Nachrichten können Vertrauen belasten; frage direkt und respektvoll nach.", "Überanalyse kann eine Aufgabe verzögern; lege fest, welche Information für den nächsten Schritt genügt.", "Beobachte, ob deine Wachsamkeit dir Erkenntnis bringt oder dich dauerhaft anspannt."],
  ],
  "schwerter-12": [
    ["Direktheit kann klären, wenn du auch auf den Ton und die Reaktion des Gegenübers achtest.", "Entschlossenes Handeln hilft bei einer dringenden Aufgabe, sofern Fakten und Folgen geprüft sind.", "Nutze geistigen Schwung, ohne deine eigenen Grenzen zu überrennen."],
    ["Übereilte Worte können verletzen; eine kurze Pause vor der Antwort schafft Wahlmöglichkeiten.", "Wenn Tempo wichtiger wird als Sorgfalt, überprüfe Prioritäten und Risiken erneut.", "Frage dich, ob du gerade für ein Ziel kämpfst oder lediglich auf Druck reagierst."],
  ],
  "schwerter-13": [
    ["Klare und freundliche Grenzen können Nähe ermöglichen, ohne deine Unabhängigkeit aufzugeben.", "Deine Erfahrung kann ein sachliches Urteil unterstützen; beziehe menschliche Folgen mit ein.", "Wertschätze deine Fähigkeit zur Unterscheidung und lass gleichzeitig Raum für Mitgefühl."],
    ["Distanz oder scharfe Kritik können Selbstschutz sein; prüfe, wo ein sicherer Austausch möglich ist.", "Eine strenge Bewertung gewinnt durch konkrete Beispiele und einen respektvollen Ton.", "Du darfst dich schützen, ohne jedes Gefühl mit einem harten Urteil abzuwehren."],
  ],
  "schwerter-14": [
    ["Klare Absprachen und faires Zuhören helfen, unterschiedliche Ansichten respektvoll zu behandeln.", "Treffe Entscheidungen anhand überprüfter Fakten und erkläre die verwendeten Kriterien.", "Verbinde analytische Stärke mit dem Bewusstsein, dass nicht alles messbar ist."],
    ["Ein starres Urteil kann andere Stimmen ausschließen; frage ausdrücklich nach Gegenargumenten.", "Macht durch Fachwissen verlangt Verantwortung; prüfe, ob deine Entscheidung fair begründet ist.", "Wenn du Gefühle nur wegargumentierst, könnten sie dennoch wichtige Bedürfnisse anzeigen."],
  ],
  "muenzen-1": [
    ["Eine praktische Geste oder verlässliche Zusage kann Vertrauen im Alltag stärken.", "Eine greifbare Chance verdient einen konkreten Plan für Zeit, Geld und Fähigkeiten.", "Pflege einen neuen Anfang durch kleine Schritte, die zu deinen Ressourcen passen."],
    ["Unklare Erwartungen an materielle Unterstützung sollten offen und ohne Druck besprochen werden.", "Prüfe bei einem Angebot die Bedingungen und Kosten, bevor du dich bindest.", "Ein guter Anfang braucht eine tragfähige Grundlage; du darfst erst Ressourcen sammeln."],
  ],
  "muenzen-2": [
    ["Wenn Alltagspflichten Nähe verdrängen, plant bewusst Zeit füreinander ein.", "Balanciere Aufgaben und verfügbare Mittel mit einem flexiblen Zeitplan.", "Prioritäten dürfen sich ändern; suche einen Rhythmus, der auch Erholung zulässt."],
    ["Zu viele Verpflichtungen können Absprachen belasten; klärt gemeinsam, was warten kann.", "Ein überfüllter Kalender braucht Puffer und eine realistische Reihenfolge statt noch mehr Multitasking.", "Vereinfache einen Bereich deines Alltags, bevor du weitere Verantwortung übernimmst."],
  ],
  "muenzen-3": [
    ["Eine gemeinsame Aufgabe kann Nähe stärken, wenn unterschiedliche Fähigkeiten geschätzt werden.", "Klare Rollen und fachlicher Austausch helfen, zusammen ein gutes Ergebnis zu schaffen.", "Betrachte Rückmeldungen als Lernangebot und erkenne zugleich deinen eigenen Beitrag an."],
    ["Wenn Beiträge ungleich gewürdigt werden, sprecht über Erwartungen und faire Anerkennung.", "Unklare Zuständigkeiten oder fehlende Abstimmung können die Qualität der Zusammenarbeit mindern.", "Du musst nicht alles allein können; suche Unterstützung, die deine Entwicklung fördert."],
  ],
  "muenzen-4": [
    ["Der Wunsch nach Sicherheit ist verständlich; sprecht darüber, wann Festhalten die Nähe einschränkt.", "Ein sorgfältiger Umgang mit Ressourcen kann stabilisieren, solange notwendige Investitionen möglich bleiben.", "Prüfe, was dir Sicherheit gibt und wo Kontrolle dich unnötig einengt."],
    ["Materielle oder emotionale Kontrolle kann Vertrauen belasten; Grenzen und Freiwilligkeit sind wichtig.", "Ein zu enges Budget oder unbedachtes Festhalten an Mitteln verdient eine erneute Prüfung.", "Übe in einem sicheren Rahmen, etwas Kontrolle abzugeben, ohne deine Bedürfnisse zu übergehen."],
  ],
  "muenzen-5": [
    ["In einer belastenden Zeit kann es guttun, Unterstützung anzusprechen statt sich zurückzuziehen.", "Finanzielle oder berufliche Unsicherheit verdient praktische Planung und gegebenenfalls Beratung.", "Schwierigkeiten sind kein Maß für deinen Wert; Hilfe anzunehmen ist ein möglicher Schritt."],
    ["Ein vorsichtiger Austausch kann Isolation lockern, auch wenn Vertrauen und Entlastung Zeit brauchen.", "Prüfe verfügbare Hilfsangebote und kleine Schritte, um eine angespannte Lage zu stabilisieren.", "Erlaube dir, Fortschritte wahrzunehmen, ohne bestehende Sorgen zu verleugnen."],
  ],
  "muenzen-6": [
    ["Achte beim Unterstützen darauf, dass Hilfe freiwillig bleibt und niemand beschämt wird.", "Ein fairer Austausch von Zeit, Wissen oder Geld braucht transparente Erwartungen.", "Geben und Empfangen dürfen sich abwechseln; beide können Ausdruck von Vertrauen sein."],
    ["Wenn Hilfe an Kontrolle oder unausgesprochene Bedingungen geknüpft ist, prüfe deine Grenzen.", "Ungleiche Anerkennung oder Bezahlung verdient ein sachliches Gespräch über Kriterien.", "Du darfst Unterstützung ablehnen, die dich verpflichtet oder deine Selbstachtung beeinträchtigt."],
  ],
  "muenzen-7": [
    ["Eine gewachsene Verbindung darf in Ruhe betrachtet werden: Was nährt sie, was braucht Veränderung?", "Überprüfe den Fortschritt eines langfristigen Projekts, bevor du weitere Ressourcen einsetzt.", "Geduld bedeutet nicht Stillstand; würdige deine Entwicklung und justiere dein Vorgehen."],
    ["Wenn sich Mühe einseitig anfühlt, sprecht über eure Erwartungen und Beiträge.", "Bleib nicht allein wegen früherer Investitionen bei einem Plan; prüfe seinen heutigen Nutzen.", "Ungeduld kann ein Zeichen unrealistischer Zeitpläne sein, nicht fehlender Fähigkeit."],
  ],
  "muenzen-8": [
    ["Verlässliche kleine Gesten können eine Beziehung im Alltag stärken.", "Regelmäßiges Üben und sorgfältiges Feedback helfen dir, eine Fähigkeit zu vertiefen.", "Fortschritt entsteht oft durch Wiederholung; lass dir Zeit für die einzelnen Lernschritte."],
    ["Wenn Pflichten jede gemeinsame Zeit ersetzen, überprüft euren Rhythmus und eure Prioritäten.", "Perfektionismus oder monotone Arbeit können ermüden; setze erreichbare Qualitätsziele.", "Dein Wert hängt nicht davon ab, jeden Tag produktiv zu sein."],
  ],
  "muenzen-9": [
    ["Eigenständigkeit und Nähe können sich ergänzen, wenn Freiräume gegenseitig respektiert werden.", "Ein selbstständig erreichtes Ergebnis darf gewürdigt und bewusst genossen werden.", "Erkenne an, welche Sicherheit du aufgebaut hast, ohne alles allein bewältigen zu müssen."],
    ["Äußerer Erfolg kann Einsamkeit verdecken; frage dich, welche Unterstützung du dir wünschst.", "Wenn Selbstständigkeit zur Überlastung wird, prüfe Möglichkeiten zur Zusammenarbeit.", "Materielle Maßstäbe allein müssen nicht bestimmen, wann du dich ausreichend fühlst."],
  ],
  "muenzen-10": [
    ["Gemeinsame Werte und verlässliche Absprachen können über Generationen hinweg Halt geben.", "Langfristige Planung berücksichtigt Ressourcen, Wissenstransfer und die Menschen hinter einem Vorhaben.", "Prüfe, welche Form von Beständigkeit du gestalten möchtest und was du weitergeben willst."],
    ["Familiäre Erwartungen oder Geldfragen können Druck erzeugen; eigene Grenzen bleiben wichtig.", "Eine etablierte Struktur verdient Prüfung, wenn sie unfaire Abhängigkeiten oder Risiken verdeckt.", "Du darfst übernommene Vorstellungen von Erfolg und Sicherheit nach deinen Werten neu definieren."],
  ],
  "muenzen-11": [
    ["Eine zuverlässige kleine Geste kann mehr Vertrauen schaffen als ein großes Versprechen.", "Eine Lernchance wird greifbar, wenn du Zeit für einen ersten praktischen Schritt einplanst.", "Neugier und Geduld helfen dir, eine neue Fähigkeit in deinem Tempo aufzubauen."],
    ["Unverbindliche Zusagen können verunsichern; besprecht, was tatsächlich möglich ist.", "Wenn ein Lernvorhaben liegen bleibt, prüfe Zeit, Unterstützung und einen kleineren Einstieg.", "Ein Fehler beim Üben ist eine Information, kein Beweis mangelnder Begabung."],
  ],
  "muenzen-12": [
    ["Beständigkeit und eingehaltene Absprachen können Sicherheit in einer Verbindung fördern.", "Ein sorgfältiger Arbeitsrhythmus bringt ein langfristiges Vorhaben Schritt für Schritt voran.", "Verlässliche Gewohnheiten können dich tragen, wenn sie flexibel genug bleiben."],
    ["Routine kann Nähe einschlafen lassen; sucht eine kleine gemeinsame Abwechslung.", "Wenn ein festes Vorgehen nicht mehr funktioniert, prüfe eine praktische Anpassung.", "Beharrlichkeit muss nicht bedeuten, an einer erschöpfenden Gewohnheit festzuhalten."],
  ],
  "muenzen-13": [
    ["Praktische Fürsorge kann Nähe zeigen, solange deine eigenen Bedürfnisse nicht zu kurz kommen.", "Ein gut organisierter Alltag und ein realistischer Umgang mit Ressourcen unterstützen dein Vorhaben.", "Sorge für körperliches und emotionales Wohlbefinden auf eine Weise, die zu deinem Leben passt."],
    ["Wenn du alle versorgst und selbst leer ausgehst, sprich über Entlastung und Grenzen.", "Zu viele praktische Aufgaben können deine Kraft binden; verteile Verantwortung nach Möglichkeit neu.", "Selbstfürsorge ist kein Luxus, den du dir erst durch Leistung verdienen musst."],
  ],
  "muenzen-14": [
    ["Verlässlichkeit und ein verantwortlicher Umgang mit gemeinsamen Mitteln können Vertrauen stärken.", "Eine langfristige Entscheidung profitiert von Erfahrung, realistischen Zahlen und fairen Bedingungen.", "Erkunde, wie materielle Stabilität deine Werte unterstützen kann, ohne sie zu ersetzen."],
    ["Wenn Geld oder Sicherheit als Druckmittel eingesetzt werden, sind klare Grenzen und Unterstützung wichtig.", "Kurzfristiger Gewinn sollte nicht auf Kosten fairer Zusammenarbeit oder tragfähiger Planung gehen.", "Prüfe, ob dein Sicherheitsstreben dir dient oder deinen Selbstwert zu stark an Besitz bindet."],
  ],
};

export function getDetailedMeaning(
  card: TarotCard,
  reversed: boolean,
): DetailedMeaning {
  if (!Object.prototype.hasOwnProperty.call(meanings, card.id)) {
    throw new Error(`Unbekannte Tarotkarte: ${card.id}`);
  }

  const [relationships, work, growth] = meanings[card.id][reversed ? 1 : 0];
  return { relationships, work, growth };
}

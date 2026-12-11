export type TarotCard = {
  id: string;
  name: string;
  family: string;
  number: string;
  symbol: string;
  upright: string;
  reversed: string;
};

type Meaning = [string, string, string];

const major: Meaning[] = [
  ["Der Narr", "Ein Aufbruch beginnt mit Neugier und dem Mut, noch nicht alles zu wissen. Vertraue deiner Offenheit, ohne den Boden unter den Füßen zu vergessen.", "Vielleicht drängt dich Ungeduld zu einem Sprung, für den noch etwas Vorbereitung fehlt. Prüfe, ob Vorsicht dich schützt oder bloß festhält."],
  ["Der Magier", "Idee und Handlung finden zusammen: Deine Fähigkeiten und verfügbaren Mittel können jetzt eine Richtung bekommen. Entscheide bewusst, was du gestalten willst.", "Zerstreute Energie oder Zweifel erschweren die Umsetzung. Richte deinen Blick auf das, was tatsächlich in deiner Hand liegt, statt nur Möglichkeiten zu sammeln."],
  ["Die Hohepriesterin", "Stille und Intuition schenken Einsichten, die sich nicht erzwingen lassen. Höre auf Zwischentöne und gib einer noch offenen Frage Raum.", "Eine leise innere Stimme könnte im Lärm des Alltags untergehen. Nimm dir Abstand und frage dich, welche Wahrnehmung du bisher übergehst."],
  ["Die Herrscherin", "Wachstum entsteht durch Zuwendung, Kreativität und Geduld. Pflege, was dir wichtig ist, und erlaube einer Idee, in ihrem eigenen Tempo zu reifen.", "Fürsorge kann erschöpfend werden, wenn deine eigenen Bedürfnisse keinen Platz haben. Erneuere die Bedingungen, unter denen du geben und wachsen kannst."],
  ["Der Herrscher", "Struktur, Verantwortung und klare Grenzen können Sicherheit geben. Schaffe einen verlässlichen Rahmen, ohne dabei Menschlichkeit aus dem Blick zu verlieren.", "Zu viel Kontrolle kann Beweglichkeit kosten; fehlende Ordnung kann ebenso belasten. Überprüfe, welche Regel wirklich dient und welche nur Gewohnheit ist."],
  ["Der Hierophant", "Erfahrung, Tradition und gemeinsames Lernen bieten Orientierung. Prüfe, welche Werte oder Rituale dich tragen und wo ein Gespräch mit einer erfahrenen Person hilft.", "Eine übernommene Regel fühlt sich vielleicht nicht mehr stimmig an. Erlaube dir, Traditionen zu hinterfragen und deinen eigenen Zugang zu finden."],
  ["Die Liebenden", "Verbindung entsteht durch Aufrichtigkeit und eine bewusste Entscheidung. Die Karte fragt auch, ob dein Handeln mit deinen Werten übereinstimmt.", "Unklarheit oder unterschiedliche Bedürfnisse können Nähe erschweren. Sprich aus, was dir wichtig ist, statt eine Entscheidung aus Angst vor Spannung aufzuschieben."],
  ["Der Wagen", "Entschlossenheit hilft, unterschiedliche Kräfte auf ein gemeinsames Ziel auszurichten. Wähle eine Richtung und lenke deine Energie mit Aufmerksamkeit.", "Wenn Druck oder widersprüchliche Ziele die Fahrt bestimmen, lohnt sich eine Pause. Nicht jede Verzögerung ist ein Rückschritt; überprüfe zuerst deinen Kurs."],
  ["Die Kraft", "Sanfter Mut, Geduld und Selbstmitgefühl können stärker sein als Zwang. Begegne einer Herausforderung mit innerer Ruhe statt mit Härte.", "Selbstzweifel oder Erschöpfung verlangen nach freundlicher Aufmerksamkeit. Du musst nicht jede Schwierigkeit allein oder mit aller Kraft bewältigen."],
  ["Der Eremit", "Rückzug schafft Raum für eine eigene Antwort. Ein stiller Moment oder eine bewusste Suche nach Wissen kann deinen nächsten Schritt erhellen.", "Alleinsein kann klären, aber auch isolieren. Frage dich, ob du hilfreiche Begegnungen meidest oder ob du noch etwas ungestörte Zeit brauchst."],
  ["Das Rad des Schicksals", "Veränderung und wiederkehrende Zyklen erinnern daran, dass nicht alles planbar ist. Erkenne den Wandel und entscheide, wie du ihm begegnen möchtest.", "Ein vertrautes Muster könnte sich wiederholen oder eine Wende auf sich warten lassen. Konzentriere dich auf deinen Handlungsspielraum statt auf vollständige Kontrolle."],
  ["Die Gerechtigkeit", "Ausgewogenheit, Wahrheit und Verantwortung stehen im Mittelpunkt. Betrachte Folgen und Fakten sorgfältig und sei dabei auch dir selbst gegenüber fair.", "Ein Urteil könnte einseitig ausfallen oder Verantwortung wird vermieden. Prüfe deine Annahmen und gib unterschiedlichen Perspektiven angemessenes Gewicht."],
  ["Der Gehängte", "Ein Innehalten eröffnet einen ungewohnten Blickwinkel. Manchmal entsteht Bewegung gerade dann, wenn du den gewohnten Widerstand vorübergehend loslässt.", "Warten kann zur Gewohnheit werden, oder du hältst an einem Opfer fest, das nichts mehr verändert. Was würde ein kleiner Perspektivwechsel ermöglichen?"],
  ["Der Tod", "Diese Karte steht sinnbildlich für Abschied und Wandlung, nicht für eine wörtliche Vorhersage. Ein Kapitel darf enden, damit etwas Neues Platz erhält.", "Der Abschied von Vertrautem kann schwerfallen. Erkunde behutsam, woran du festhältst und was du nicht länger mittragen möchtest."],
  ["Die Mäßigkeit", "Geduld und das Verbinden verschiedener Bedürfnisse führen zu einem tragfähigen Maß. Kleine, bewusste Anpassungen können mehr bewirken als ein radikaler Wechsel.", "Das Gleichgewicht fühlt sich vielleicht verschoben an. Achte auf Extreme und finde heraus, welche kleine Veränderung wieder Ruhe hineinbringen könnte."],
  ["Der Teufel", "Die Karte beleuchtet Bindungen, Versuchungen und Muster, die Handlungsspielraum einengen können. Ehrliches Hinschauen macht eine bewusste Wahl möglich.", "Einengende Gewohnheiten können sichtbar werden und sich allmählich lockern. Würdige kleine Schritte, statt sofortige Freiheit von jedem Muster zu erwarten."],
  ["Der Turm", "Ein unerwarteter Umbruch kann starre Vorstellungen erschüttern und sichtbar machen, was nicht mehr trägt. Suche nach Halt im Gegenwärtigen, während du neu ordnest.", "Eine Veränderung wird vielleicht innerlich verarbeitet oder lange hinausgezögert. Gehe achtsam vor und prüfe, welche Struktur du freiwillig erneuern kannst."],
  ["Der Stern", "Hoffnung, Erholung und Vertrauen dürfen nach einer anstrengenden Zeit wieder wachsen. Richte dich an dem aus, was dir Sinn und Zuversicht gibt.", "Zuversicht kann leise sein, wenn Enttäuschung noch nachwirkt. Suche nach einem kleinen Zeichen von Unterstützung, ohne dich zu Optimismus zu zwingen."],
  ["Der Mond", "Nicht alles ist schon klar: Gefühle, Träume und Unsicherheit können die Wahrnehmung färben. Gehe langsam vor und unterscheide Vermutung von Beobachtung.", "Ein Nebel kann sich lichten, doch alte Befürchtungen wirken womöglich nach. Prüfe behutsam, was du tatsächlich weißt und was du nur befürchtest."],
  ["Die Sonne", "Klarheit, Lebendigkeit und geteilte Freude stehen im Vordergrund. Erlaube dir, Erfolge wahrzunehmen und einen einfachen guten Moment auszukosten.", "Freude ist vielleicht vorhanden, wird aber von Erwartungen oder Müdigkeit überdeckt. Suche nach dem, was dich wirklich belebt, statt eine Stimmung erzwingen zu wollen."],
  ["Das Gericht", "Ein Rückblick lädt dazu ein, Erfahrungen anzunehmen und einem inneren Ruf zu folgen. Vergebung und eine bewusste Neubewertung können einen Aufbruch ermöglichen.", "Selbstkritik oder Angst vor einem Urteil könnten einen Neubeginn bremsen. Betrachte deinen Weg mit Nachsicht und frage, was du daraus mitnehmen möchtest."],
  ["Die Welt", "Ein Zyklus findet seinen Abschluss; Erfahrungen fügen sich zu einem größeren Ganzen. Würdige den zurückgelegten Weg, bevor du dich neu ausrichtest.", "Etwas fühlt sich noch nicht ganz abgeschlossen an. Vielleicht braucht es ein letztes Gespräch, einen bewussten Abschied oder die Erlaubnis, Unvollkommenes stehen zu lassen."],
];

const wands: Meaning[] = [
  ["Ass", "Ein kreativer Funke oder ein neuer Antrieb möchte ausprobiert werden. Gib einer Idee einen ersten, konkreten Schritt.", "Die Begeisterung ist vielleicht gedämpft oder hat noch keine Richtung. Gib ihr Zeit und prüfe, was dich wirklich entzündet."],
  ["Zwei", "Ein Vorhaben steht an der Schwelle zur Planung. Vergleiche Möglichkeiten und entscheide, welchen Horizont du erkunden willst.", "Zweifel oder Angst vor dem Unbekannten können den nächsten Schritt verzögern. Ein überschaubarer Plan schafft Orientierung."],
  ["Drei", "Dein Einsatz kann nun über den ersten Anfang hinausreichen. Schau voraus und bleibe offen für Zusammenarbeit und neue Möglichkeiten.", "Ergebnisse lassen auf sich warten oder Erwartungen waren zu eng. Überprüfe den Plan, ohne den bisherigen Fortschritt kleinzureden."],
  ["Vier", "Ein erreichter Meilenstein lädt zu Freude, Gemeinschaft und einem Moment des Ankommens ein. Würdige, was gemeinsam gelungen ist.", "Ein Anlass zur Freude wird vielleicht durch Unruhe oder Unstimmigkeiten überschattet. Was würde dir ein Gefühl von Zugehörigkeit geben?"],
  ["Fünf", "Unterschiedliche Vorstellungen und Energien treffen aufeinander. Reibung kann neue Ideen hervorbringen, wenn alle einander zuhören.", "Ein Streit schwelt unter der Oberfläche oder darf sich langsam lösen. Kläre, welche Auseinandersetzung nötig ist und welche Kraft nur verbraucht."],
  ["Sechs", "Anerkennung für einen sichtbaren Fortschritt darf angenommen werden. Teile den Erfolg mit den Menschen, die dich unterstützt haben.", "Die Sehnsucht nach Bestätigung oder ein übersehener Beitrag kann verunsichern. Definiere Erfolg auch nach deinen eigenen Maßstäben."],
  ["Sieben", "Du darfst deinen Standpunkt verteidigen und Grenzen setzen. Wähle bewusst, wofür sich dein Einsatz lohnt.", "Ständiges Verteidigen kann erschöpfen. Prüfe, wo Unterstützung möglich ist und welche Herausforderung du nicht annehmen musst."],
  ["Acht", "Ereignisse oder Nachrichten kommen in Bewegung. Klare Kommunikation und ein fokussierter nächster Schritt helfen, das Tempo zu nutzen.", "Verzögerungen oder zu viele gleichzeitige Impulse erschweren die Richtung. Sortiere Nachrichten und gib Entscheidungen den nötigen Raum."],
  ["Neun", "Nach bisherigen Anstrengungen zeigen sich Ausdauer und Erfahrung. Achte auf deine Grenzen und nutze, was du bereits gelernt hast.", "Wachsamkeit kann in Erschöpfung oder Misstrauen umschlagen. Eine Pause und verlässliche Hilfe sind kein Zeichen von Schwäche."],
  ["Zehn", "Viele Aufgaben lasten auf deinen Schultern. Verantwortung wird leichter, wenn du Wichtiges priorisierst und Lasten teilst.", "Du erkennst vielleicht, was du abgeben kannst, oder trägst zu viel allein. Entscheide, welche Verpflichtungen wirklich deine sind."],
  ["Bube", "Neugier und Entdeckungslust bringen frischen Schwung. Experimentiere mit einer Idee, ohne sofort ein fertiges Ergebnis zu verlangen.", "Eine Idee bleibt möglicherweise beim Enthusiasmus stehen. Ein kleiner machbarer Schritt hilft, Energie in Erfahrung zu verwandeln."],
  ["Ritter", "Tatendrang und Mut treiben ein Vorhaben voran. Begeisterung wirkt am besten, wenn sie auch Richtung und Rücksicht kennt.", "Impulsivität oder sprunghafte Motivation können Energie zerstreuen. Halte kurz inne, bevor du das Tempo erhöhst."],
  ["Königin", "Selbstvertrauen und Wärme ermutigen dich, deine Kreativität sichtbar zu machen. Stärke auch andere, ohne dich selbst zurückzustellen.", "Unsicherheit oder der Vergleich mit anderen kann deine Ausstrahlung dämpfen. Erinnere dich an die eigene Freude am Gestalten."],
  ["König", "Eine klare Vision und verantwortungsvolle Führung können andere inspirieren. Verbinde Weitblick mit der Bereitschaft, zuzuhören.", "Eine starke Vorstellung darf nicht zur Starrheit werden. Prüfe, ob dein Vorgehen Raum für andere Perspektiven lässt."],
];

const cups: Meaning[] = [
  ["Ass", "Ein neuer emotionaler Impuls eröffnet Raum für Mitgefühl und Verbundenheit. Nimm wahr, was dein Herz bewegt.", "Gefühle brauchen vielleicht Schutz oder finden noch keinen Ausdruck. Begegne ihnen geduldig, statt sie zu bewerten."],
  ["Zwei", "Gegenseitigkeit und ehrliche Begegnung können eine Verbindung vertiefen. Achte darauf, dass Geben und Nehmen für beide stimmen.", "Ein Missverständnis oder Ungleichgewicht verlangt nach einem offenen Gespräch. Höre zu, ohne deine eigenen Bedürfnisse zu verlieren."],
  ["Drei", "Freundschaft, Unterstützung und gemeinsames Feiern nähren das Gefühl von Verbundenheit. Teile Freude und erkenne dein Netzwerk an.", "Du fühlst dich vielleicht ausgeschlossen oder soziale Verpflichtungen werden zu viel. Suche Gemeinschaft, die sich wirklich unterstützend anfühlt."],
  ["Vier", "Eine Phase der Nachdenklichkeit kann zeigen, was dir emotional fehlt. Schau in Ruhe hin, ohne vorhandene Möglichkeiten vorschnell abzuwerten.", "Aus einer inneren Pause kann neue Offenheit entstehen. Nimm kleine Einladungen wahr und entscheide selbst, was du annehmen möchtest."],
  ["Fünf", "Enttäuschung oder Trauer verdienen Raum und Anerkennung. Auch wenn ein Verlust schmerzt, bleiben Verbindungen und Möglichkeiten bestehen.", "Langsam kann sich der Blick wieder weiten. Erlaube dir, Unterstützung anzunehmen, ohne den eigenen Prozess zu beschleunigen."],
  ["Sechs", "Erinnerungen, Vertrautheit und freundliche Gesten können Geborgenheit schenken. Frage dich, was aus der Vergangenheit heute noch nährt.", "Vergangenes kann idealisiert werden oder zu viel Einfluss auf die Gegenwart haben. Würdige Erinnerungen und wähle bewusst, was du mitnimmst."],
  ["Sieben", "Viele Wünsche und Möglichkeiten stehen im Raum. Unterscheide reizvolle Vorstellungen von dem, was deinen Werten tatsächlich entspricht.", "Ein klarerer Blick kann Fantasie und Realität trennen. Wähle eine Möglichkeit, die du mit einem konkreten Schritt erkunden kannst."],
  ["Acht", "Der Wunsch nach mehr Sinn kann dazu einladen, Vertrautes hinter sich zu lassen. Ein Abschied darf bewusst und in deinem Tempo erfolgen.", "Du schwankst vielleicht zwischen Bleiben und Gehen. Höre auf deine Gründe und prüfe, ob etwas noch geklärt werden möchte."],
  ["Neun", "Zufriedenheit und Genuss dürfen ihren Platz haben. Erkenne an, was bereits erfüllt ist, und teile Freude, wenn es sich richtig anfühlt.", "Ein erfüllter Wunsch kann sich anders anfühlen als erwartet. Frage dich, was hinter dem Wunsch steht und was dich nachhaltig nährt."],
  ["Zehn", "Verbundenheit, emotionale Sicherheit und gemeinsame Werte stehen im Mittelpunkt. Nähe entsteht durch gelebte Fürsorge, nicht durch Perfektion.", "Ein Ideal von Harmonie kann echte Bedürfnisse verdecken. Sprich Unterschiede an und lass Platz für eine unvollkommene, ehrliche Verbindung."],
  ["Bube", "Eine zarte Botschaft, Fantasie oder ein überraschendes Gefühl weckt Neugier. Begegne dem Neuen mit Offenheit.", "Verletzlichkeit oder Unsicherheit erschweren vielleicht den Ausdruck. Gib Gefühlen eine Form, die sich für dich sicher anfühlt."],
  ["Ritter", "Eine herzliche Einladung oder eine kreative Vision möchte ernst genommen werden. Verbinde Gefühl mit aufmerksamer Handlung.", "Idealisierung oder wechselnde Stimmungen können Erwartungen verzerren. Achte darauf, ob Worte und Handlungen zusammenpassen."],
  ["Königin", "Einfühlung und innere Ruhe helfen, Gefühle wahrzunehmen, ohne von ihnen überwältigt zu werden. Mitgefühl schließt dich selbst ein.", "Die Gefühle anderer könnten deine eigenen überlagern. Freundliche Grenzen schaffen Raum für Fürsorge und Selbstachtung."],
  ["König", "Emotionale Reife zeigt sich darin, Gefühle anzuerkennen und dennoch besonnen zu handeln. Zuhören und Stabilität können Vertrauen stärken.", "Zurückgehaltene Gefühle oder eine unruhige Stimmung brauchen Aufmerksamkeit. Suche einen sicheren Weg, dich aufrichtig auszudrücken."],
];

const swords: Meaning[] = [
  ["Ass", "Ein klarer Gedanke oder ein ehrliches Gespräch kann Nebel lichten. Nutze Erkenntnis, um eine faire Entscheidung zu treffen.", "Unklare Worte oder ein vorschnelles Urteil erschweren das Verstehen. Sammle Informationen und formuliere deine Frage neu."],
  ["Zwei", "Eine Entscheidung scheint zwischen zwei Möglichkeiten festzustecken. Gib dir Zeit und prüfe, welche Information noch fehlt.", "Der innere Stillstand kann sich lösen, oder zu viele Gedanken überfordern. Nimm die Augenbinde sinnbildlich ab und betrachte die Fakten."],
  ["Drei", "Schmerzliche Erkenntnis oder Enttäuschung möchten anerkannt werden. Ehrlichkeit und Unterstützung können helfen, einen Verlust zu verarbeiten.", "Heilung kann in kleinen Schritten beginnen; vielleicht wirkt eine alte Verletzung noch nach. Gehe freundlich mit dir um und hole dir bei Bedarf Unterstützung."],
  ["Vier", "Ruhe und Abstand sind eine bewusste Vorbereitung auf das, was folgt. Erlaube dir Erholung, bevor du erneut handelst.", "Innere Unruhe oder zu lange aufgeschobene Erholung machen sich bemerkbar. Finde einen realistischen Moment zum Durchatmen."],
  ["Fünf", "Ein Konflikt wirft die Frage auf, welchen Preis ein Sieg hat. Prüfe, ob dein Vorgehen deinen Beziehungen und Werten gerecht wird.", "Versöhnung oder das Beenden eines erschöpfenden Streits wird möglich. Ein ehrlicher Blick auf den eigenen Anteil kann dabei helfen."],
  ["Sechs", "Ein Übergang führt aus einer angespannten Lage in ruhigere Gewässer. Unterstützung und Geduld erleichtern den Weg, auch wenn nicht alles sofort gelöst ist.", "Ein Abschied fällt schwer oder ein Thema reist innerlich mit. Nimm dir Zeit, offene Fragen zu würdigen, statt Veränderung zu erzwingen."],
  ["Sieben", "Strategie und kluges Vorgehen können hilfreich sein; zugleich lohnt ein Blick auf Ehrlichkeit und Vertrauen. Wähle einen Weg, den du vertreten kannst.", "Etwas Verborgenes könnte zur Sprache kommen, oder du möchtest einen Umweg korrigieren. Aufrichtigkeit kann neue Beweglichkeit schaffen."],
  ["Acht", "Gedanken und Befürchtungen können eine Situation enger erscheinen lassen, als sie ist. Erkunde vorsichtig, welche Unterstützung und Optionen verfügbar sind.", "Ein neuer Blick auf scheinbare Grenzen kann Handlungsspielraum eröffnen. Kleine Entscheidungen helfen, Vertrauen in die eigene Wirksamkeit zurückzugewinnen."],
  ["Neun", "Sorgen können nachts besonders laut werden. Nimm deine Belastung ernst, sprich mit einer vertrauten Person und unterscheide Gedanken von Tatsachen.", "Ein Teil der Anspannung kann sich lösen, oder Sorgen bleiben unausgesprochen. Du musst belastende Gedanken nicht allein tragen."],
  ["Zehn", "Ein schmerzhaftes Ende oder die Erschöpfung eines Musters wird deutlich. Zuwendung und Ruhe helfen, den nächsten Abschnitt behutsam zu beginnen.", "Nach einer schwierigen Phase kann Erholung einsetzen. Erwarte keine sofortige Wende; kleine Schritte und Unterstützung zählen."],
  ["Bube", "Neugier und wache Fragen fördern das Lernen. Prüfe Informationen sorgfältig und teile neue Gedanken respektvoll.", "Gerüchte, Überanalyse oder unbedachte Worte können Klarheit erschweren. Frage nach, bevor du Schlüsse ziehst."],
  ["Ritter", "Entschlossenes Denken und direkte Worte können eine Sache voranbringen. Achte darauf, dass Tempo nicht das Zuhören verdrängt.", "Übereilung oder scharfe Worte können unnötige Reibung erzeugen. Verlangsame und überprüfe Richtung und Ton."],
  ["Königin", "Klarheit und Unabhängigkeit helfen, Grenzen freundlich und bestimmt zu formulieren. Erfahrung darf mit Mitgefühl verbunden sein.", "Kritik oder Distanz können zum Schutzschild werden. Frage dich, wo Offenheit möglich ist, ohne klare Grenzen aufzugeben."],
  ["König", "Sachlichkeit und verantwortungsvolle Urteilsfähigkeit bringen Ordnung in eine komplexe Frage. Beziehe Fakten und menschliche Folgen ein.", "Strenge oder starres Denken können andere Perspektiven ausschließen. Überprüfe, ob dein Urteil auf ausreichenden Informationen beruht."],
];

const pentacles: Meaning[] = [
  ["Ass", "Eine greifbare Möglichkeit für Arbeit, Lernen oder materielle Stabilität zeigt sich. Pflege den Anfang mit Geduld und praktischen Schritten.", "Ein Vorhaben braucht möglicherweise eine solidere Grundlage. Prüfe Ressourcen und Erwartungen, bevor du dich bindest."],
  ["Zwei", "Verschiedene Aufgaben oder Mittel wollen in ein bewegliches Gleichgewicht gebracht werden. Prioritäten dürfen sich verändern.", "Zu vieles gleichzeitig kann aus dem Takt bringen. Vereinfache, plane Puffer ein und bitte um Unterstützung, wo sie möglich ist."],
  ["Drei", "Handwerk, Lernen und Zusammenarbeit bringen Qualität hervor. Unterschiedliche Fähigkeiten ergänzen sich, wenn Erwartungen klar sind.", "Abstimmung oder Anerkennung im Team fehlen vielleicht. Klare Rollen und konstruktives Feedback können die Zusammenarbeit verbessern."],
  ["Vier", "Sicherheit und sorgfältiger Umgang mit Ressourcen sind wichtig. Prüfe zugleich, ob Festhalten dich schützt oder unnötig einengt.", "Ein fester Griff darf sich lockern, oder Unsicherheit führt zu Sorge um Kontrolle. Finde ein Maß zwischen Vorsorge und Offenheit."],
  ["Fünf", "Ein Gefühl von Mangel oder Ausgeschlossenheit kann schwer wiegen. Unterstützung zu suchen ist ein praktischer und mutiger Schritt.", "Hilfe oder eine langsame Verbesserung können sichtbar werden. Nimm vorhandene Angebote wahr und erwarte keine sofortige Lösung."],
  ["Sechs", "Geben und Empfangen wollen in einem fairen Verhältnis stehen. Achte auf Würde, Freiwilligkeit und klare Erwartungen.", "Unterstützung kann an Bedingungen geknüpft oder ungleich verteilt sein. Prüfe, was du geben kannst und welche Hilfe du annehmen möchtest."],
  ["Sieben", "Geduldiger Einsatz darf überprüft werden. Betrachte, was wächst, und entscheide, wo weitere Pflege sinnvoll ist.", "Ungeduld oder ausbleibende Ergebnisse können frustrieren. Eine nüchterne Bestandsaufnahme hilft zu entscheiden, ob du anpasst oder weitermachst."],
  ["Acht", "Übung und sorgfältige Arbeit verfeinern eine Fähigkeit. Konzentriere dich auf den nächsten Lernschritt statt auf sofortige Meisterschaft.", "Routine oder Perfektionismus können die Freude am Lernen dämpfen. Überprüfe, ob deine Anstrengung noch einem sinnvollen Ziel dient."],
  ["Neun", "Selbstständigkeit und das Genießen erarbeiteter Stabilität stehen im Vordergrund. Würdige, was du aufgebaut hast, ohne Hilfe geringzuschätzen.", "Äußerer Erfolg und innere Zufriedenheit müssen nicht übereinstimmen. Frage dich, welche Form von Sicherheit für dich persönlich wichtig ist."],
  ["Zehn", "Langfristige Stabilität, Familie oder ein unterstützendes Umfeld rücken in den Blick. Überlege, welche Werte und Ressourcen du weitergeben möchtest.", "Erwartungen an Familie, Besitz oder Sicherheit können belasten. Ein offenes Gespräch über unterschiedliche Vorstellungen schafft Klarheit."],
  ["Bube", "Ein praktisches Lernziel oder eine neue Gelegenheit verdient neugierige Aufmerksamkeit. Ein einfacher Plan hilft, Ideen wachsen zu lassen.", "Ablenkung oder unrealistische Erwartungen behindern vielleicht den Anfang. Wähle einen kleinen Schritt, den du regelmäßig gehen kannst."],
  ["Ritter", "Zuverlässigkeit und Ausdauer bringen ein Vorhaben stetig voran. Kleine, konsequente Schritte können ein solides Fundament bilden.", "Routine kann in Stillstand oder Überarbeitung umschlagen. Prüfe, ob dein Tempo und deine Gewohnheiten noch zum Ziel passen."],
  ["Königin", "Praktische Fürsorge verbindet Wärme mit einem Blick für Ressourcen. Schaffe ein Umfeld, in dem auch deine eigenen Bedürfnisse Platz haben.", "Andere zu versorgen kann die eigene Erholung verdrängen. Setze realistische Grenzen und behandle deine Zeit als wertvolle Ressource."],
  ["König", "Erfahrung und verantwortungsvoller Umgang mit Ressourcen unterstützen langfristige Stabilität. Erfolg darf großzügig und umsichtig gestaltet werden.", "Kontrolle oder die Fixierung auf materiellen Erfolg können den Blick verengen. Richte deine Entscheidungen auch an deinen Werten aus."],
];

const roman = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const ranks = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "B", "R", "Q", "K"];
const suits = [
  { id: "staebe", name: "Stäbe", symbol: "✦", meanings: wands },
  { id: "kelche", name: "Kelche", symbol: "☽", meanings: cups },
  { id: "schwerter", name: "Schwerter", symbol: "✧", meanings: swords },
  { id: "muenzen", name: "Münzen", symbol: "◇", meanings: pentacles },
];

export const TAROT_CARDS: TarotCard[] = [
  ...major.map(([name, upright, reversed], index) => ({
    id: `major-${index}`, name, upright, reversed,
    family: "Große Arkana", number: roman[index], symbol: "☉",
  })),
  ...suits.flatMap(({ id, name, symbol, meanings }) => meanings.map(([rank, upright, reversed], index) => ({
    id: `${id}-${index + 1}`, name: `${rank} der ${name}`, upright, reversed,
    family: `${name} · Kleine Arkana`, number: ranks[index], symbol,
  }))),
];

export type DrawnCard = { card: TarotCard; reversed: boolean };

function randomBelow(limit: number): number {
  const maximum = 0x100000000;
  const ceiling = maximum - (maximum % limit);
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= ceiling);
  return value[0] % limit;
}

export function shuffleDeck(cards: TarotCard[] = TAROT_CARDS): DrawnCard[] {
  const deck = cards.map((card) => ({ card, reversed: randomBelow(2) === 1 }));
  for (let index = deck.length - 1; index > 0; index--) {
    const target = randomBelow(index + 1);
    [deck[index], deck[target]] = [deck[target], deck[index]];
  }
  return deck;
}

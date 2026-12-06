/* KI-Dorf: Zusätzliche Inhalte der Bibliothek. Anleitungen, Set-up-Vorlage, Set-up der Trainerin, Skill-Liste, Links.
   Menüpfade geprüft am 6.12.2026 an den Hilfeseiten von Anthropic (support.claude.com, privacy.claude.com).
   Claude ändert seine Oberfläche oft. Wenn ein Menüpunkt anders heißt, gilt die verlinkte Hilfeseite. */
KD.BIB_STAND = '6.12.2026';

/* Anleitungen: t = Titel, tarif = wer es nutzen kann, steps = Schritte, tipp = Hinweis, link = Hilfeseite, haus = passendes Haus */
KD.ANLEITUNGEN = [
  {t: 'Training mit deinen Chats ausschalten', haus: 'tresorhaus', tarif: 'Free, Pro und Max. Bei Team und Enterprise regelt das die Organisation.',
    steps: ['Unten links auf deinen Namen klicken und „Settings“ (Einstellungen) öffnen.', 'Den Bereich „Privacy“ wählen. Direkt geht es über claude.ai/settings/data-privacy-controls.', 'Den Schalter bei „Help Improve our AI models“ ausschalten.'],
    tipp: 'Das gilt nur für neue Chats. Was schon zum Training verwendet wurde, bleibt drin.', link: 'https://privacy.claude.com/en/articles/12109829'},
  {t: 'Grundregeln für alle Chats eintragen', haus: 'fundamenthaus', tarif: 'Alle Tarife.',
    steps: ['Unten links auf deine Initialen klicken und „Settings“ öffnen.', '„Your Claude“ wählen (ältere Ansicht: „Account“).', 'Unter „Instructions“ deine Grundregeln einfügen. Die Vorlage steht unter „Set-up-Vorlage“.', 'Mit einer echten Frage testen, ob Claude sich daran hält.'],
    tipp: 'Diese Regeln gelten in jedem Chat. Was nur für ein Vorhaben gilt, gehört in die Anweisung eines Projekts.', link: 'https://support.claude.com/en/articles/10185728'},
  {t: 'Ein Projekt anlegen', haus: 'projekthaus', tarif: 'Alle Tarife. Im kostenlosen Tarif sind es höchstens fünf Projekte.',
    steps: ['Vorher Aufgabe und Ziel des Projekts in zwei Sätzen aufschreiben.', 'In der Seitenleiste „Projects“ öffnen und „New project“ wählen. Dem Projekt einen klaren Namen geben.', 'Die Projektanweisung eintragen (Vorlage im Projekthaus). Rein gehören Rolle, Zielgruppe, Stil, Format und Grenzen.', 'Wenige aktuelle Dateien hochladen. Nichts, was laut Datenschutz-Ampel rot ist.', 'Einen Testchat mit einer echten Aufgabe führen.', 'Die Anweisung danach nachschärfen.'],
    tipp: 'Veraltete oder widersprüchliche Dateien machen die Antworten schlechter. Lieber wenige, aktuelle.', link: 'https://support.claude.com/en/articles/9517075'},
  {t: 'Memory ansehen und aufräumen', haus: 'gedaechtnisturm', tarif: 'Alle Tarife. Bei Team und Enterprise entscheidet die Organisation, ob Memory an ist.',
    steps: ['„Settings“ öffnen und „Your Claude“ wählen (ältere Ansicht: „Memory“).', 'Neben „Your memory“ auf „Manage“ klicken.', 'Unter „Topics“ jedes Thema öffnen und lesen.', 'Falsches mit dem Stift-Symbol ändern, Unpassendes mit „Delete“ löschen.', 'Im Chat testen: Claude bitten, sich etwas zu merken. Danach nachsehen, ob der Eintrag stimmt.'],
    tipp: 'Für einen einzelnen Chat schaltest du Memory vor der ersten Nachricht über „+“ und dann „Memory“ ab. „Pause memory“ hält alles an, „Reset memory“ löscht alles endgültig.', link: 'https://support.claude.com/en/articles/11817273'},
  {t: 'Skills einschalten', haus: 'remise', tarif: 'Alle Tarife. Bei Team und Enterprise muss die Organisation Skills freigeben.',
    steps: ['„Settings“ öffnen und „Capabilities“ wählen.', 'Prüfen, ob „Code execution and file creation“ eingeschaltet ist (manchmal heißt es „Create and edit files“). Ohne das laufen keine Skills.', '„Customize“ und dann „Skills“ öffnen.', 'Die Skills, die du nutzen willst, mit dem Schalter einschalten. Die Dokument-Skills für Word, Excel, PowerPoint und PDF sind schon da.'],
    tipp: 'Claude setzt eingeschaltete Skills von selbst ein, wenn sie zur Aufgabe passen.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen Skill hochladen (zum Beispiel den Humanizer)', haus: 'remise', tarif: 'Alle Tarife, Code-Ausführung muss an sein.',
    steps: ['Den Skill als ZIP-Datei herunterladen. Im Ordner muss eine Datei SKILL.md liegen.', '„Customize“ und dann „Skills“ öffnen.', 'Auf „+“ klicken, dann „+ Create skill“ und „Upload a skill“.', 'Die ZIP-Datei auswählen.', 'Den neuen Skill in der Liste suchen und einschalten.', 'Testen: einen Text einfügen und Claude bitten, ihn mit dem Skill zu überarbeiten.'],
    tipp: 'Eigene Skills bleiben privat, bis du sie teilst. Fremde Skills nur aus Quellen installieren, denen du vertraust, und vorher lesen, was drinsteht.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen eigenen Skill bauen lassen', haus: 'remise', tarif: 'Alle Tarife, Code-Ausführung muss an sein.',
    steps: ['Eine Aufgabe wählen, die du jede Woche gleich erledigst.', 'Weg A: Claude im Chat beschreiben, was der Skill können soll, und ihn bauen lassen.', 'Weg B: Die Aufgabe einmal mit Claude im Chat durchspielen und danach sagen „Mach daraus einen Skill“.', 'Die Beschreibung prüfen. Wann soll der Skill dran sein und was darf er nicht?', 'An einer zweiten, echten Aufgabe testen und nachschärfen.'],
    tipp: 'Weg A passt, wenn du den Ablauf schon genau kennst. Weg B passt, wenn er sich erst beim Tun zeigt.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen Konnektor verbinden', haus: 'remise', tarif: 'Konnektoren aus dem Verzeichnis gibt es in allen Tarifen. Bei Team und Enterprise gibt die Organisation sie zuerst frei.',
    steps: ['„Customize“ und dann „Connectors“ öffnen. Im Chat geht es auch über „+“, dann „Connectors“ und „Manage connectors“.', 'Auf „+“ neben „Connectors“ klicken und den gewünschten Dienst wählen, etwa Kalender oder Ablage.', 'Beschreibung und Rechte lesen, dann „Connect“ wählen.', 'Beim Dienst anmelden und nur die Rechte geben, die du wirklich brauchst.', 'Im Chat über „+“ und „Connectors“ einschalten, welche Verbindungen dieser Chat nutzen darf.'],
    tipp: 'So wenige Verbindungen wie nötig. Senden und Löschen soll das Tool nur nach deiner Bestätigung dürfen.', link: 'https://support.claude.com/en/articles/11176164'},
  {t: 'Claude in Chrome installieren', haus: 'leuchtturm', tarif: 'Bezahlte Tarife (Pro, Max, Ultra, Team, Enterprise). Nur Google Chrome am Computer.',
    steps: ['Vorher klären, ob deine IT die Erweiterung erlaubt.', 'In Google Chrome die Hilfeseite unten öffnen und von dort den Eintrag im Chrome Web Store aufrufen.', 'Auf „Add to Chrome“ klicken und mit dem Claude-Konto anmelden.', 'Die Erweiterung anheften. Dafür auf das Puzzle-Symbol und dann auf die Stecknadel neben „Claude“ klicken.', 'Die Rechte bestätigen. Danach öffnet das Claude-Symbol in der Leiste die Seitenleiste.'],
    tipp: 'Nicht in Bank-, Zahlungs- oder Gesundheitsportalen angemeldet arbeiten lassen. Senden, Kaufen und Löschen bestätigst du selbst.', link: 'https://support.claude.com/en/articles/12012173'},
  {t: 'Mit Dateien auf dem Computer arbeiten (Cowork)', haus: 'lagerhaus', tarif: 'Bezahlte Tarife. Claude Desktop für Windows und macOS.',
    steps: ['Claude Desktop von claude.com/download installieren und anmelden.', 'Von dem Ordner, den Claude bearbeiten soll, eine Kopie anlegen. Das Original bleibt unberührt.', 'Im Eingabefeld „Cowork“ wählen und die Aufgabe beschreiben. Wenn Claude fragt, nur den Kopie-Ordner verbinden.', 'Im Eingabefeld den Modus „Manually approve“ wählen. Dann fragt Claude vor jeder Aktion.', 'Erst eine Liste der geplanten Änderungen verlangen, dann freigeben.', 'Ergebnis mit dem Original vergleichen.'],
    tipp: 'Vor dem endgültigen Löschen fragt Claude nach. Wähle „Allow“ nur, wenn du sicher bist.', link: 'https://support.claude.com/en/articles/13345190'},
  {t: 'Eine geplante Aufgabe anlegen', haus: 'bahnhof', tarif: 'Bezahlte Tarife.',
    steps: ['In der Seitenleiste „Scheduled“ öffnen. Fehlt der Eintrag, geht es über claude.ai/scheduled-task.', 'Auf „New task“ klicken und „Set up manually“ wählen.', 'Name, Auftrag (Prompt) und Häufigkeit eintragen. Die Vorlage im Bahnhof hilft dabei.', 'Beim Genehmigungsmodus so wenig erlauben wie möglich. Entwürfe statt Senden.', 'Speichern und einen Testlauf ansehen.', 'Nach einer Woche prüfen, ob die Aufgabe wirklich hilft.'],
    tipp: 'Geplante Aufgaben laufen auf den Servern von Anthropic weiter, auch wenn dein Computer aus ist. Mit lokalem Ordner laufen sie nur, solange der Computer an ist.', link: 'https://support.claude.com/en/articles/13854387'},
  {t: 'Etwas von GitHub prüfen, bevor du es installierst', haus: 'hafen', tarif: 'Für alle, ohne Konto.',
    steps: ['Das Repository öffnen und die Datei README lesen. Was tut es?', 'Die Datei LICENSE ansehen. Was darfst du damit?', 'Prüfen, wann die letzte Änderung war und wer dahintersteht.', 'Den Inhalt von Claude erklären lassen, vor allem nachgeladene Skripte.', 'Auf Dienstgeräten vorher die IT fragen.'],
    tipp: 'Für Skills reicht oft „Code“ und dann „Download ZIP“ auf der Seite des Repositorys. Die ZIP-Datei lädst du dann wie oben beschrieben hoch.', link: 'https://docs.github.com/de/repositories/working-with-files/using-files/downloading-source-code-archives'}
];

/* Set-up-Vorlage für Teilnehmende (Grundlage: ki-setup-vorlage.md vom 26.10.2026) */
KD.SETUP = {
  intro: 'Damit richtest du im Seminar dein eigenes Set-up ein. Es besteht aus festen Grundregeln, einem Skill für Recherche mit Quellen und einer Prüfliste. Das senkt das Risiko für Fehler und erfundene Quellen. Ganz ausschließen kann es sie nicht, die Prüfung bleibt bei dir.',
  bausteine: [
    ['Grundregeln', 'Dauerhafte Anweisungen, die in jedem Chat gelten', '„Nenne immer die Quelle. Sag, wenn du etwas nicht weißt.“'],
    ['Skill', 'Wiederverwendbare Arbeitsanweisung für eine bestimmte Aufgabe', 'Skill „Recherche mit Quellen“'],
    ['Konnektor', 'Verbindung zwischen dem KI-Tool und einer App', 'Zugriff auf Kalender oder einen Dokumentenordner'],
    ['Plug-in', 'Paket, das mehrere Skills und Verbindungen bündelt', 'Paket für einen Arbeitsbereich, etwa Kommunikation']
  ],
  regelnHinweis: 'Eckige Klammern anpassen und den Text in die dauerhaften Anweisungen deines Tools kopieren. In Claude öffnest du dafür „Settings“, dann „Your Claude“, und trägst den Text unter „Instructions“ ein. Er gilt dann für alle Chats. Für ein einzelnes Vorhaben passt er auch in die Anweisung eines Projekts.',
  regeln: 'Ich arbeite als [Funktion] in [Organisation oder Bereich]. Antworte auf Deutsch, sachlich und kurz.\n\nQuellen\n- Nenne zu jeder fachlichen Aussage eine Quelle mit Titel, Herausgeber, Datum und Link.\n- Nutze bevorzugt Primärquellen, offizielle Stellen, Leitlinien und Studien.\n- Gib keine Quelle an, die du nicht tatsächlich geöffnet und gelesen hast.\n\nEhrlichkeit\n- Erfinde nichts. Wenn du etwas nicht weißt oder keine Quelle findest, sag das ausdrücklich.\n- Kennzeichne Annahmen, Schätzungen und strittige Punkte als solche.\n- Zahlen immer mit Quelle und Stand.\n\nArbeitsweise\n- Frag nach, wenn die Aufgabe unklar ist, statt zu raten.\n- Sende oder veröffentliche nie etwas selbst. Leg Entwürfe an, ich gebe frei.\n- Verwende keine personenbezogenen oder vertraulichen Daten, außer ich gebe sie ausdrücklich frei.',
  skill: 'Name: Recherche mit Quellen\nWann: Wenn ich eine fachliche Frage recherchiert haben will.\n\nSchritte\n1. Kläre die Frage. Was genau, für wen, bis wann? Frag nach, wenn etwas fehlt.\n2. Such Quellen in dieser Reihenfolge: Gesetze und offizielle Stellen, Leitlinien, Studien und Reviews, seriöse Fachmedien.\n3. Öffne jede Quelle, bevor du daraus zitierst. Nenne Titel, Herausgeber, Datum und Link.\n4. Antworte in diesem Aufbau: Kurzantwort, Belege je Aussage, Unsicheres und Widersprüchliches, offene Fragen.\n5. Markiere am Ende jede Aussage ohne Beleg mit „[unbelegt]“.\n\nRegeln\n- Keine erfundenen Quellen, Zitate oder Zahlen.\n- Stand der Quellen angeben, bei Aktuellem das Datum der Abfrage.\n- Fehlt eine Quelle, sag, welche Art Quelle nötig wäre.',
  konnektoren: [
    ['Kalender', 'Terminvorschläge, Planung', 'Lesen, Vorschläge als Entwurf', 'Vertrauliche Termine'],
    ['Postfach', 'Entwürfe schreiben, Mails sortieren', 'Lesen und Entwürfe anlegen, kein Senden', 'Postfächer mit sensiblen Inhalten'],
    ['Dokumentenablage', 'Quellen und Vorlagen einlesen', 'Nur ein ausgewählter Ordner', 'Ordner mit Personal- oder Gesundheitsdaten'],
    ['Notizen oder Aufgaben', 'Status und To-dos führen', 'Lesen und Schreiben in einem Bereich', '']
  ],
  pruefliste: ['Sind alle Quellen geöffnet und echt, und nicht bloß im Text genannt?', 'Stimmen Zahlen, Namen und Daten mit der Quelle überein?', 'Ist der Stand der Quelle aktuell genug?', 'Sind Annahmen und Unsicheres gekennzeichnet?', 'Habe ich für wichtige Aussagen eine zweite Quelle?', 'Stehen im Text oder in der Eingabe keine vertraulichen oder personenbezogenen Daten?', 'Habe ich den Text selbst gelesen und angepasst?', 'Gibt jemand fachlich Verantwortliches den Text frei?'],
  grenzen: 'Das Set-up verringert Fehler. Es garantiert aber nicht, dass die KI nichts erfindet, und ersetzt keine fachliche oder rechtliche Prüfung. Namen und Funktionen ändern sich je nach Tool und Tarif. Klär vor dem Seminar mit deiner IT, was bei dir freigegeben ist.'
};

/* So arbeitet die Trainerin. Stand Dezember 2026. Keine Empfehlung für jeden Arbeitsplatz. */
KD.TRAINERIN = {
  intro: 'So ist mein eigenes Claude eingerichtet. Ich nutze einen bezahlten Tarif und arbeite selbstständig. In einer Organisation entscheidet oft die IT, was davon geht.',
  gruppen: [
    ['Grundregeln', ['Zu jeder fachlichen Aussage eine Quelle, am liebsten Studien, Leitlinien oder offizielle Stellen.', 'Nichts erfinden. Unsicheres und reine Einschätzungen kennzeichnen.', 'Kein Schönreden. Fehler und Grenzen direkt nennen.', 'Kurz antworten. Ausführlich nur, wenn das Thema es braucht.', 'Texte zum Weiterverwenden in meinem Ton, mit „deutschen“ Anführungszeichen und Gendern mit Doppelpunkt.']],
    ['Skills, die ich oft nutze', ['humanizer-de: entfernt KI-Muster aus deutschen Texten (meine Übersetzung des Humanizer).', 'Die Dokument-Skills von Anthropic für Word, Excel, PowerPoint und PDF.', 'Eigene Skills für wiederkehrende Aufgaben, etwa Trainingskonzepte aufbauen und LinkedIn-Beiträge in meinem Stil.', 'Skills für Faktenprüfung und Recherche mit Quellen.']],
    ['Konnektoren', ['Notion als zentrale Ablage für Ziele, Notizen und Rechnungen.', 'Outlook, aber nur zum Lesen und für Entwürfe. Gesendet wird nichts ohne mich.', 'Google Drive für Dokumente und Canva für Grafiken.', 'Todoist für Aufgaben.']],
    ['Arbeitsweise', ['Für jedes größere Vorhaben ein eigenes Projekt mit Anweisung.', 'Mails und Beiträge lässt Claude nur als Entwurf anlegen. Ich lese und gebe frei.', 'Ein täglicher Bericht um 8 Uhr als geplante Aufgabe, der nur liest und zusammenfasst.', 'Vor jeder größeren Aufgabe prüfe ich, ob es dafür schon einen Skill gibt.']]
  ]
};

/* Skill-Liste: Empfehlungen für Teilnehmende. q = Quelle/Herkunft */
KD.SKILLS = [
  {n: 'Word, Excel, PowerPoint, PDF', q: 'Anthropic, schon in Claude eingebaut', w: 'Dateien erstellen und bearbeiten. Unter „Customize“ und „Skills“ einschalten.', link: 'https://github.com/anthropics/skills', start: true},
  {n: 'humanizer-de', q: 'Aisha Gstöttner, deutsche Übersetzung des Humanizer (MIT-Lizenz)', w: 'Entfernt typische KI-Muster aus deutschen Texten, ohne Fakten zu erfinden. Wird im Seminar verteilt und ist die erste Übung zum Installieren.', link: 'downloads/humanizer-de.zip', dl: true, start: true},
  {n: 'Humanizer (Englisch)', q: 'blader/humanizer auf GitHub, MIT-Lizenz', w: 'Das englische Original. Prüft Texte auf Muster aus der Wikipedia-Liste „Signs of AI writing“.', link: 'https://github.com/blader/humanizer'},
  {n: 'Recherche mit Quellen', q: 'Eigener Skill aus der Set-up-Vorlage', w: 'Legt fest, wie Claude recherchiert und Quellen angibt. Den Text findest du unter „Set-up-Vorlage“.', start: true},
  {n: 'Mein Stilprofil', q: 'Eigener Skill aus der Schreibstube', w: 'Beschreibt deinen Schreibstil, damit Texte nach dir klingen.', haus: 'schreibstube'},
  {n: 'Beispiel-Skills von Anthropic', q: 'anthropics/skills auf GitHub', w: 'Viele Beispiele zum Anschauen und Nachbauen, auch eine Vorlage für eigene Skills. Vor der Installation lesen, was drinsteht.', link: 'https://github.com/anthropics/skills'}
];

/* Links. g = Gruppe */
KD.LINKS = [
  {g: 'KI-Dorf', t: 'KI-Dorf online', u: 'https://agstnr.github.io/ki-dorf/'},
  {g: 'KI-Dorf', t: 'Quellcode des KI-Dorfs auf GitHub', u: 'https://github.com/agstnr/ki-dorf'},
  {g: 'Claude', t: 'Claude im Browser', u: 'https://claude.ai'},
  {g: 'Claude', t: 'Claude Desktop herunterladen', u: 'https://claude.com/download'},
  {g: 'Claude', t: 'Datenschutz-Einstellungen in Claude', u: 'https://claude.ai/settings/data-privacy-controls'},
  {g: 'Claude', t: 'Hilfe-Center von Anthropic', u: 'https://support.claude.com'},
  {g: 'Skills und GitHub', t: 'Beispiel-Skills von Anthropic', u: 'https://github.com/anthropics/skills'},
  {g: 'Skills und GitHub', t: 'Plug-ins von Anthropic für Büroarbeit', u: 'https://github.com/anthropics/knowledge-work-plugins'},
  {g: 'Skills und GitHub', t: 'Humanizer (englisches Original)', u: 'https://github.com/blader/humanizer'},
  {g: 'Skills und GitHub', t: 'humanizer-de zum Herunterladen (ZIP)', u: 'downloads/humanizer-de.zip'},
  {g: 'Skills und GitHub', t: 'GitHub-Hilfe zum Herunterladen als ZIP', u: 'https://docs.github.com/de/repositories/working-with-files/using-files/downloading-source-code-archives'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Grundregeln für alle Chats', u: 'https://support.claude.com/en/articles/10185728'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Skills nutzen und hochladen', u: 'https://support.claude.com/en/articles/12512180'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Memory', u: 'https://support.claude.com/en/articles/11817273'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Konnektoren', u: 'https://support.claude.com/en/articles/11176164'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Claude in Chrome', u: 'https://support.claude.com/en/articles/12012173'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Lokale Dateien und Cowork', u: 'https://support.claude.com/en/articles/13345190'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Geplante Aufgaben', u: 'https://support.claude.com/en/articles/13854387'},
  {g: 'Hilfeseiten zu den Anleitungen', t: 'Training mit deinen Chats', u: 'https://privacy.claude.com/en/articles/12109829'},
  {g: 'Recht', t: 'DSGVO (EUR-Lex)', u: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'},
  {g: 'Recht', t: 'KI-Verordnung (EUR-Lex)', u: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'}
];

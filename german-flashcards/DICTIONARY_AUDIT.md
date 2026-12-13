# December 2026 dictionary fixes

The article IDs and the scheduling IDs of existing Fälle and Regeln examples
remain unchanged. Confirmed article-sensitive senses are independently
scheduled in Artikel. For example, Viertel has a map card for the existing
quarter/neighborhood sense and a musical-note card for the musical sense. Review status, translation, and source sentence for the two
revised, previously approved examples remain available in their revision
records; the new wording is not presented as previously approved. The 19
rejections remain inactive; separate replacements restore two live examples
per practiced case.

## How cues are selected

The 1,500 rows (1,499 distinct spellings) were screened against Artikel Finder's
public index and the English and German Wiktionary dictionary data. The German
noun extract matched 1,468 distinct spellings and flagged 57 with more than one
gender. The signals were checked against the actual deck meaning and
dictionary entries; grammatical gender alone does not prove a change in
meaning. Regional alternatives for the same sense (for example, *der/das
Laptop*) and productive nominalizations (for example, *das Husten*) are not
separate sense cues. Unconfirmed, purely historical, or highly marginal
dictionary matches are not promoted as new senses.

An inline pictogram supplies context on the **Artikel** prompt when the
spelling has a confirmed, distinct alternate meaning. The picture does not
contain an answer label; the article, English gloss and alternate meaning
show only after reveal. The accessible image description describes the image
in German. **Fälle** and **Regeln** use their sentences for context.
For person senses, ♂ or ♀ is independent of the sense illustration. It is
based on the deck's explicitly gendered person gloss, not on *der*, *die*,
or *das*. Forms clearly marked by *-in* or *Schwester* do not need the badge.
Generic person words such as *Mensch*, and neuter nouns such as *Kind*, are
not treated as naturally gendered.

Examples of independent lexicon checks: Duden's entries for
[Steuer (tax)](https://www.duden.de/rechtschreibung/Steuer_Abgabe) and
[Steuer (steering wheel)](https://www.duden.de/rechtschreibung/Steuer_Lenkung),
[Leiter (leader)](https://www.duden.de/rechtschreibung/Leiter_Anfuehrer) and
[Leiter (ladder)](https://www.duden.de/rechtschreibung/Leiter_Geraet),
[Gehalt (salary)](https://www.duden.de/rechtschreibung/Gehalt_Lohn) and
[Gehalt (content)](https://www.duden.de/rechtschreibung/Gehalt_Substanz),
[Viertel (district)](https://www.duden.de/rechtschreibung/Viertel_Stadtteil) and
[Viertel (music)](https://www.duden.de/rechtschreibung/Viertel_Note),
and IDS's [grammar of nominalized adjectives](https://grammis.ids-mannheim.de/kontrastive-grammatik/3604).

This patch fixes the targeted audit findings, not the separate one-release
rewrite of every remaining shared frame.

## Deck-wide article-contrast pass

Before merging the Viertel change, all 1,500 original rows (1,499 distinct
spellings) were screened again. The German Wiktionary noun extraction gave a
gender signal for 1,467 spellings. Its 57 multi-article signals, 65 English
Wiktionary signals, and five Artikel Finder index signals gave 85 distinct
candidates in union. The public German homonym index was also checked, and
the 32 spellings lacking an exact German gender signal were checked as
compounds, spelling variants, or lookup gaps. Multiple senses with one
article (for example *die Bank*, *das Gericht*, *der Ton*) do not require an
article contrast.

The reviewed contrast catalogue is in `src/lib/multiArticleSenses.js`, with
a dictionary or usage reference for each added sense. The app adds 45 new
Artikel cards to the original 1,500. It keeps the earlier card IDs and both
review tracks. Newly added readings do not generate automatic Fälle or
Regeln examples. If a documented sense has two valid articles (for example
*das/der Bauer* for a birdcage), either is accepted for that sense. That
does not change the farmer card's article.

Adjudication examples:
- **Separate readings:** *das Foto* the photograph versus *der Foto* the
  camera (colloquial); *der Post* an online post versus *die Post* the mail;
  *das Müsli* the food versus masculine and feminine jocular person readings;
  *der/die Freiwillige* male and female volunteer. Existing masculine and
  feminine nominalized pairs retain both cards and their distinct gender cues.
- **Same meaning, no added card:** gender variants of *Butter*, *Laptop*,
  *Keks*, *Link*, *Pfand*, and *Radio*; Swiss *die Foto* for the photograph;
  and Swiss *der Viertel* for the neighborhood. The last two do not mean
  camera or quarter note, respectively.
- **Number, case or productive form, no split:** *der Nadel*, *das Reifen*,
  *das Tropfen*, *das Husten*, and *das Schnupfen*. Alternate readings of
  *Zeuge* and *Spaghetti* in the extract involve number or inflection.
- **Not promoted to an additional card:** weak or conflicting article
  evidence for the color shorthand *Aubergine/Lachs*, marketing *Brand*,
  and the regional drink name *Diesel*; dialect-only *der Luft*;
  obsolete forms such as *die Neffe*, *die Eimer*, and café spelling
  *das Kaffee*; and uncorroborated specialist or proper-name entries such as
  the ethnonym *Kiste*. Rare lexical readings listed as distinct in a current
  source, such as *der Zelt*, are explicitly marked historical on the answer.

Supporting references: the [German homonym index](https://de.wiktionary.org/wiki/Verzeichnis:Deutsch/Homonyme),
[Duden on the camera sense of Foto](https://www.duden.de/rechtschreibung/Foto_Fotoapparat),
[University of Bremen on das Dame](https://lehreipg-swns.vm.uni-bremen.de/w/deu/dame),
and [Deutsche Welle on the masculine social-media sense of Post](https://static.dw.com/downloads/66119517/deine-band-song-06-ich-poste-also-bin-ich-songtext-und-wortschatz-englisch.pdf#page=6).

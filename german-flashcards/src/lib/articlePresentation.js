import { ARTIKEL_SENSE_KEY, MULTI_ARTICLE_GROUPS, SENSE_CUES } from "./multiArticleSenses.js";
import { loadSeed, seedCardId } from "./deck.js";

// Attach presentation to a specific deck entry, not its spelling: two
// homographs can use different cues without affecting either study history.
const CUES = {
  "Dame::lady": ["female", "Symbol für eine weibliche Person"],
  "Klima::climate": ["weather", "Sonne und Wolke"],
  "Foto::photo": ["picture", "Ein gerahmtes Bild mit Bergen"],
  "Freiwillige::volunteer (f)": ["female", "Symbol für eine weibliche Person"],
  "Steuer::tax": ["receipt", "Beleg mit Prozentzeichen", "das Steuer (steering wheel / helm)"],
  "Leiter::ladder / leader": ["leader", "Eine Person vor einer Gruppe", "die Leiter (ladder)"],
  "Gehalt::salary": ["pay", "Monatskalender mit Eurozeichen", "der Gehalt (content / substance)"],
  "Viertel::music": ["quarter-note", "Eine Note mit ausgefülltem Kopf und Notenhals", "das Viertel (quarter / neighborhood)"],
  "Viertel::quarter / neighborhood": ["district", "Mehrere Häuser auf einem Stadtplan", "die Viertel (quarter note, music)"],
  "Teil::part": ["part", "Ein Abschnitt eines Kreises", "das Teil (item / separate component; meanings can overlap)"],
  "Junge::boy": ["child", "Ein Kind neben einer größeren Person", "das Junge (young animal)"],
  "Weizen::wheat": ["wheat", "Getreidehalme", "das Weizen (wheat beer)"],
  "Flur::hallway": ["hallway", "Ein Gang mit Türen", "die Flur (open countryside)"],
  "Tor::gate / goal": ["gate", "Ein Eingang mit zwei Flügeln", "der Tor (fool, literary)"],
  "BH::bra": ["bra", "Ein Kleidungsstück mit zwei Trägern", "die BH (district authority) or das BH (armed forces), both Austrian abbreviations"],
  "Bauer::farmer (m)": ["farm", "Eine Scheune auf einem Feld", "das Bauer (birdcage; also der Bauer)"],
  "Boot::boat": ["boat", "Ein kleines Wasserfahrzeug", "der Boot (boot, usually plural)"],
  "Bruch::fracture / break": ["broken", "Ein Gegenstand mit einem Riss", "das Bruch (wooded marsh, also der Bruch)"],
  "Erkenntnis::insight / finding": ["bulb", "Eine leuchtende Glühbirne", "das Erkenntnis (judicial ruling, Austrian legal usage)"],
  "Gang::corridor": ["hallway", "Ein Gang mit Türen", "die Gang (gang of people)"],
  "Hut::hat": ["hat", "Eine Kopfbedeckung mit Rand", "die Hut (watch / guard, now chiefly in auf der Hut)"],
  "Jeans::jeans": ["pants", "Eine Hose mit zwei Beinen", "das Jeans (washed denim blue)"],
  "Kredit::loan / credit": ["pay", "Kalender mit Eurozeichen", "das Kredit (credit side of an account, older bookkeeping usage)"],
  "Mangel::shortage / defect": ["broken", "Ein Gegenstand mit einem Riss", "die Mangel (laundry mangle)"],
  "Messer::knife": ["knife", "Ein Griff mit einer scharfen Klinge", "der Messer (person who measures)"],
  "Morgen::morning": ["sunrise", "Eine aufgehende Sonne", "das Morgen (the future)"],
  "Orange::orange": ["citrus", "Eine runde Frucht mit einem Blatt", "das Orange (the color orange)"],
  "Ort::place / location": ["pin", "Ein markierter Punkt auf einer Karte", "das Ort (working face in a mine)"],
  "Post::mail / post": ["mail", "Ein geschlossener Briefumschlag", "der Post (social-media post)"],
  "Quark::quark / curd cheese": ["bowl", "Eine Schale mit einem Löffel", "das Quark (subatomic particle)"],
  "Reis::rice": ["rice", "Eine Schale mit kleinen Körnern", "das Reis (twig or young shoot, literary)"],
  "Stift::pen": ["pen", "Ein Schreibgerät mit Spitze", "das Stift (religious foundation or institution)"],
  "Tag::day": ["sunrise", "Eine Sonne über dem Horizont", "das Tag (markup tag or electronic label)"],
  "Tee::tea": ["cup", "Eine dampfende Tasse", "das Tee (golf tee)"],
  "Wetter::weather": ["weather", "Eine Wolke mit Sonne", "der Wetter (bettor, uncommon)"],
  "Wurm::worm": ["worm", "Ein langes, gebogenes Tier", "das Wurm (little child, colloquial)"],
  "Koch::cook (m)": ["chef", "Eine Person mit Kochmütze", "das Koch (mash or porridge, regional)"],
  "Mensch::person / human being": ["people", "Zwei Personen nebeneinander", "das Mensch (regional derogatory term for a woman; avoid)"],
  "Mode::fashion": ["shirt", "Ein Kleidungsstück auf einem Bügel", "der or die Mode (wave mode, technical)"],
  "Müsli::cereal / muesli": ["bowl", "Eine Schale mit einem Löffel", "der or die Müsli (health-food enthusiast, joking)"],
  "Salat::salad": ["salad", "Eine Schale mit Blättern", "die Salat (Islamic ritual prayer; a different word from the food)"],
  "Zelt::tent": ["tent", "Ein Stoffdach auf Stangen", "der Zelt (ambling gait, historical)"],
  "Kunde::customer (m)": ["shop", "Eine Person an einer Kasse", "die Kunde (tidings, literary)"],
};

const NOTES = {
  "Feuer::fire": "Plural: Feuer (individual fires).",
  "Hoffnung::hope": "Plural: Hoffnungen (individual hopes).",
  "Fremde::stranger (f)": "Compare der Fremde (male stranger). Die Fremde can also mean a foreign place.",
  "Hilfe::help": "Plural: Hilfen (aids or forms of assistance).",
};

const deck = loadSeed();
const wordsById = new Map(deck.map((word) => [seedCardId(word), word]));
const wordsBySense = new Map(deck.map((word) => [ARTIKEL_SENSE_KEY(word), word]));
const groupBySense = new Map(MULTI_ARTICLE_GROUPS.flatMap(
  (keys) => keys.map((key) => [key, keys])
));

export function matchesArticle(card, article) {
  return article === card.gender || Boolean(wordsById.get(card.id)?.articleVariants?.includes(article));
}

export function articlePresentation(card) {
  const word = wordsById.get(card.id);
  const key = word && ARTIKEL_SENSE_KEY(word);
  const cue = key && (SENSE_CUES.get(key) || CUES[key]);
  const others = groupBySense.get(key)?.filter((other) => other !== key)
    .map((other) => wordsBySense.get(other)).filter(Boolean);
  const note = others?.length
    ? `Other ${others.length === 1 ? "meaning" : "cards"}: ${others.map((other) =>
        `${other.nominative || `${other.gender} ${other.noun}`} (${other.en})`
      ).join("; ")}`
    : (NOTES[key] || (cue?.[2] ? `Other meaning: ${cue[2]}` : null));
  // Grammatical gender is not necessarily natural gender (e.g. die Person,
  // das Kind). Use the authored person-sense labels, never the article alone.
  const person = /\(([mf])\)$/.exec(word?.en || "")?.[1];
  const genderHint = person === "m" || key === "Leiter::ladder / leader" ? "male"
    : person === "f" && !/(?:in|schwester)$/i.test(word.noun) ? "female" : null;
  const definiteNoun = word?.nominative?.startsWith(`${card.gender} `)
    ? word.nominative.slice(card.gender.length + 1)
    : card.noun;
  return {
    definiteNoun,
    genderHint: cue?.[0] === genderHint || cue?.[0]?.startsWith("greens-") ? null : genderHint,
    visual: cue ? { icon: cue[0], description: cue[1] } : null,
    articleVariants: word?.articleVariants || [],
    note,
  };
}

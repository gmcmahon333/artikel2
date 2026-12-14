import { applyDictionaryAudit } from "./dictionaryAuditExamples.js";
import { loadSeed, seedCardId } from "./deck.js";

export const CASE_EXAMPLE_VERSION = 1;
export const PRACTICED_CASES = ["nominative", "dative", "accusative"];

// Candidate content stays compact for authoring, then expands into the public
// schema below. Candidates may be published to the learner queue; a fluent
// German reviewer can later promote them to `verified` without changing IDs.
const PILOT = [
  ["Zeit", "time", "abstract", {
    nominative: [
      {
        key: "passes-quickly-today",
        before: "Heute vergeht ",
        after: " schnell.",
        translation: "Time passes quickly today.",
        trigger: "subject",
        status: "candidate",
      },
      {
        key: "passes-quickly-on-holiday",
        before: "Im Urlaub vergeht ",
        after: " schnell.",
        translation: "Time passes quickly on holiday.",
        trigger: "subject",
        status: "candidate",
      },
    ],
    dative: ["Mit ", " wird vieles leichter.", "Many things become easier with time.", "mit + dative"],
    accusative: ["Ich nutze ", " zum Nachdenken.", "I use the time to think.", "direct object"],
  }],
  ["Jahr", "year", "time", {
    nominative: ["Bald beginnt ", ".", "The year begins soon.", "subject"],
    dative: ["Nach ", " im Ausland kehrt sie nach Berlin zurück.", "After the year abroad, she returns to Berlin.", "nach + dative"],
    accusative: ["Wir planen ", " im Voraus.", "We plan the year in advance.", "direct object"],
  }],
  ["Mann", "man", "person", {
    nominative: ["Dort wartet ", ".", "The man is waiting there.", "subject"],
    dative: ["Ich helfe ", ".", "I help the man.", "helfen + dative"],
    accusative: ["Ich sehe ", ".", "I see the man.", "direct object"],
  }],
  ["Bitte", "request / please", "abstract", {
    nominative: ["Nun folgt ", " um Ruhe.", "Now comes the request for quiet.", "subject"],
    dative: ["Mit ", " um Hilfe beginnt der Brief.", "The letter begins with the request for help.", "mit + dative"],
    accusative: ["Sie äußert ", " sehr höflich.", "She expresses the request very politely.", "direct object"],
  }],
  ["Tag", "day", "time", {
    nominative: ["Morgen beginnt ", " früh.", "The day begins early tomorrow.", "subject"],
    dative: ["Nach ", " am Meer sind alle müde.", "Everyone is tired after the day by the sea.", "nach + dative"],
    accusative: ["Wir genießen ", ".", "We enjoy the day.", "direct object"],
  }],
  ["Uhr", "watch / clock", "object", {
    nominative: ["An der Wand hängt ", ".", "The clock hangs on the wall.", "subject"],
    dative: ["Von ", " lese ich die Zeit ab.", "I read the time from the clock.", "von + dative"],
    accusative: ["Ich repariere ", ".", "I repair the clock.", "direct object"],
  }],
  ["Weg", "way / path", "place", {
    nominative: ["Hinter dem Haus beginnt ", ".", "The path begins behind the house.", "subject"],
    dative: ["Wir folgen ", ".", "We follow the path.", "folgen + dative"],
    accusative: ["Ich kenne ", ".", "I know the way.", "direct object"],
  }],
  ["Ende", "end", "abstract", {
    nominative: ["Bald kommt ", ".", "The end is coming soon.", "subject"],
    dative: ["Nach ", " des Films gehen wir nach Hause.", "We go home after the end of the film.", "nach + dative"],
    accusative: ["Wir erwarten ", ".", "We expect the end.", "direct object"],
  }],
  ["Frau", "woman", "person", {
    nominative: ["Dort arbeitet ", ".", "The woman works there.", "subject"],
    dative: ["Ich danke ", ".", "I thank the woman.", "danken + dative"],
    accusative: ["Ich begrüße ", ".", "I greet the woman.", "direct object"],
  }],
  ["Welt", "world", "place", {
    nominative: ["Für Kinder wirkt ", " riesig.", "The world seems huge to children.", "subject"],
    dative: ["Wir begegnen ", " mit Neugier.", "We encounter the world with curiosity.", "begegnen + dative"],
    accusative: ["Die Reise verändert ", ".", "The journey changes the world.", "direct object"],
  }],
  ["Stadt", "city", "place", {
    nominative: ["Am Fluss liegt ", ".", "The city lies by the river.", "subject"],
    dative: ["Wir nähern uns ", ".", "We approach the city.", "sich nähern + dative"],
    accusative: ["Wir besuchen ", ".", "We visit the city.", "direct object"],
  }],
  ["Recht", "right / law", "abstract", {
    nominative: ["Für alle gilt ", ".", "The law applies to everyone.", "subject"],
    dative: ["Nach ", " des Landes ist das erlaubt.", "That is permitted under the law of the country.", "nach + dative"],
    accusative: ["Das Gericht schützt ", " auf freie Rede.", "The court protects the right to free speech.", "direct object"],
  }],
  ["Geld", "money", "substance", {
    nominative: ["Auf dem Tisch liegt ", ".", "The money lies on the table.", "subject"],
    dative: ["Mit ", " kaufe ich ein Buch.", "I buy a book with the money.", "mit + dative"],
    accusative: ["Ich spare ", ".", "I save the money.", "direct object"],
  }],
  ["Teil", "part", "object", {
    nominative: ["Hier fehlt ", ".", "The part is missing here.", "subject"],
    dative: ["Mit ", " funktioniert die Maschine.", "The machine works with the part.", "mit + dative"],
    accusative: ["Ich brauche ", ".", "I need the part.", "direct object"],
  }],
  ["Frage", "question", "abstract", {
    nominative: ["Am Ende bleibt ", " offen.", "The question remains open at the end.", "subject"],
    dative: ["Nach ", " wartet die Lehrerin auf eine Antwort.", "After the question, the teacher waits for an answer.", "nach + dative"],
    accusative: ["Ich beantworte ", ".", "I answer the question.", "direct object"],
  }],
  ["Arbeit", "work", "activity", {
    nominative: ["Heute beginnt ", " früh.", "Work begins early today.", "subject"],
    dative: ["Nach ", " gehe ich nach Hause.", "I go home after work.", "nach + dative"],
    accusative: ["Ich erledige ", ".", "I complete the work.", "direct object"],
  }],
  ["Paar", "couple / pair", "person", {
    nominative: ["Vor der Tür wartet ", ".", "The couple is waiting outside the door.", "subject"],
    dative: ["Ich gratuliere ", ".", "I congratulate the couple.", "gratulieren + dative"],
    accusative: ["Wir fotografieren ", ".", "We photograph the couple.", "direct object"],
  }],
  ["Seite", "side / page", "object", {
    nominative: ["Im Buch fehlt ", ".", "The page is missing from the book.", "subject"],
    dative: ["Wir entnehmen ", " wichtige Informationen.", "We take important information from the page.", "entnehmen + dative"],
    accusative: ["Ich lese ", ".", "I read the page.", "direct object"],
  }],
  ["Liebe", "love", "abstract", {
    nominative: ["Manchmal wächst ", " langsam.", "Love sometimes grows slowly.", "subject"],
    dative: ["Aus ", " entsteht Vertrauen.", "Trust grows out of love.", "aus + dative"],
    accusative: ["Das Gedicht beschreibt ", ".", "The poem describes love.", "direct object"],
  }],
  ["Land", "country", "place", {
    nominative: ["Im Norden liegt ", ".", "The country lies in the north.", "subject"],
    dative: ["Wir helfen ", ".", "We help the country.", "helfen + dative"],
    accusative: ["Sie bereisen ", ".", "They travel through the country.", "direct object"],
  }],
];

const seedByKey = new Map(loadSeed().map((word) => [word.idKey || `${word.noun}::${word.en}`, word]));

function authoringRecords(raw) {
  // Version-one pilot shorthand: one positional candidate tuple. New content
  // uses arrays of named records, allowing any number of examples per case.
  if (Array.isArray(raw) && typeof raw[0] === "string") {
    const [before, after, translation, trigger] = raw;
    return [{ key: "01", before, after, translation, trigger, status: "candidate" }];
  }
  return raw;
}

const CORE_CASE_EXAMPLES = PILOT.flatMap(([noun, en, semanticType, cases]) => {
  const word = seedByKey.get(`${noun}::${en}`);
  if (!word) throw new Error(`Case example references unknown noun: ${noun}::${en}`);

  return PRACTICED_CASES.flatMap((grammaticalCase) => {
    const target = word[grammaticalCase];
    const shortCase = { nominative: "nom", dative: "dat", accusative: "acc" }[grammaticalCase];
    return authoringRecords(cases[grammaticalCase]).map((record) => ({
      id: `${seedCardId(word)}-${shortCase}-${record.key}`,
      version: CASE_EXAMPLE_VERSION,
      nounId: seedCardId(word),
      noun,
      grammaticalCase,
      forms: Object.fromEntries(
        PRACTICED_CASES.map((caseName) => [caseName, word[caseName]])
      ),
      number: word.number || "singular",
      determiner: "definite",
      semanticType,
      before: record.before,
      target,
      after: record.after,
      sentence: `${record.before}${target}${record.after}`,
      translation: record.translation,
      trigger: record.trigger,
      cefr: word.cefr,
      frequencyRank: word.frequencyRank,
      status: record.status || "candidate",
      reviewer: record.reviewer || null,
      reviewedAt: record.reviewedAt || null,
      reviewNotes: record.reviewNotes || null,
    }));
  });
});

const SUPPLEMENTAL_FRAMES = {
  nominative: {
    before: "Heute steht ", after: " im Mittelpunkt.",
    translation: (gloss) => `Today, the ${gloss} is the focus.`, trigger: "subject",
  },
  dative: {
    before: "Wir beschäftigen uns mit ", after: ".",
    translation: (gloss) => `We are dealing with the ${gloss}.`, trigger: "mit + dative",
  },
  accusative: {
    before: "Wir sprechen über ", after: ".",
    translation: (gloss) => `We are talking about the ${gloss}.`, trigger: "über + accusative",
  },
};

const SUPPLEMENTAL_EXAMPLE_OVERRIDES = {
  "Zeit::nominative": {
    before: "Beim Warten vergeht ", after: " nur langsam.",
    translation: "Time passes slowly while waiting.", trigger: "subject",
  },
  "Zeit::dative": {
    before: "Mit ", after: " wird vieles leichter.",
    translation: "Many things become easier with time.", trigger: "mit + dative",
  },
  "Zeit::accusative": {
    before: "Beim Lesen vergesse ich oft ", after: ".",
    translation: "I often lose track of time while reading.", trigger: "direct object",
  },
  "Jahr::nominative": {
    before: "Für unsere Familie war ", after: " voller Veränderungen.",
    translation: "The year was full of changes for our family.", trigger: "subject",
  },
  "Jahr::dative": {
    before: "Seit ", after: " 2020 arbeitet er von zu Hause.",
    translation: "He has worked from home since 2020.", trigger: "seit + dative",
  },
  "Jahr::accusative": {
    before: "Niemand wird ", after: " 2020 vergessen.",
    translation: "No one will forget the year 2020.", trigger: "direct object",
  },
  "Mann::nominative": {
    before: "Vor dem Bahnhof wartet ", after: " mit einem roten Koffer.",
    translation: "The man is waiting in front of the train station with a red suitcase.", trigger: "subject",
  },
  "Mann::dative": {
    before: "Die Ärztin erklärt ", after: " die Behandlung.",
    translation: "The doctor explains the treatment to the man.", trigger: "indirect object",
  },
  "Mann::accusative": {
    before: "Die Polizei befragt ", after: ".",
    translation: "The police question the man.", trigger: "direct object",
  },
  "Bitte::nominative": {
    before: "Am Ende des Briefes steht ", after: " um eine schnelle Antwort.",
    translation: "The letter ends with a request for a quick reply.", trigger: "subject",
  },
  "Uhr::nominative": {
    before: "An der Wand hängt ", after: ".",
    translation: "The clock hangs on the wall.", trigger: "subject",
  },
  "Recht::nominative": {
    before: "Vor Gericht gilt ", after: " für alle.",
    translation: "In court, the law applies to everyone.", trigger: "subject",
  },
  "Frage::nominative": {
    before: "Im Gespräch taucht ", after: " erneut auf.",
    translation: "The question comes up again in the conversation.", trigger: "subject",
  },
  "Seite::nominative": {
    before: "Im Buch fehlt ", after: ".",
    translation: "The page is missing from the book.", trigger: "subject",
  },
  "Recht::dative": {
    before: "Nach ", after: " des Landes ist die Kündigung unwirksam.",
    translation: "Under the law of the country, the termination is invalid.", trigger: "nach + dative",
  },
  "Seite::dative": {
    before: "Auf ", after: " steht eine wichtige Notiz.",
    translation: "There is an important note on the page.", trigger: "auf + dative (location)",
  },
  "Seite::accusative": {
    before: "Bitte öffnen Sie ", after: " mit den Kontaktdaten.",
    translation: "Please open the page with the contact details.", trigger: "direct object",
  },
  "Liebe::dative": {
    before: "Aus ", after: " zur Musik entstand dieses Lied.",
    translation: "This song grew out of a love of music.", trigger: "aus + dative",
  },
  "Liebe::accusative": {
    before: "Das Gedicht beschreibt ", after: " zwischen zwei Menschen.",
    translation: "The poem describes the love between two people.", trigger: "direct object",
  },
  "Ende::accusative": {
    before: "Niemand erwartet ", after: ".",
    translation: "No one expects the end.", trigger: "direct object",
  },
};

const PACKAGE_2_APPROVED_IDS = new Set([
  "seed-v3-Bitte%3A%3Arequest%20%2F%20please-acc-supplement-01",
  "seed-v2-Tag%3A%3Aday-acc-supplement-01",
  "seed-v3-Uhr%3A%3Awatch%20%2F%20clock-dat-supplement-01",
  "seed-v3-Uhr%3A%3Awatch%20%2F%20clock-acc-supplement-01",
  "seed-v2-Weg%3A%3Away%20%2F%20path-acc-supplement-01",
  "seed-v2-Frau%3A%3Awoman-dat-supplement-01",
  "seed-v2-Frau%3A%3Awoman-acc-supplement-01",
]);

const PACKAGE_3_APPROVED_IDS = new Set([
  "seed-v2-Stadt%3A%3Acity-acc-supplement-01",
  "seed-v3-Recht%3A%3Aright%20%2F%20law-acc-supplement-01",
  "seed-v2-Geld%3A%3Amoney-dat-supplement-01",
  "seed-v2-Geld%3A%3Amoney-acc-supplement-01",
  "seed-v2-Teil%3A%3Apart-dat-supplement-01",
  "seed-v2-Teil%3A%3Apart-acc-supplement-01",
  "seed-v2-Frage%3A%3Aquestion-dat-supplement-01",
  "seed-v2-Frage%3A%3Aquestion-acc-supplement-01",
  "seed-v2-Arbeit%3A%3Awork-dat-supplement-01",
  "seed-v2-Arbeit%3A%3Awork-acc-supplement-01",
  "seed-v3-Paar%3A%3Acouple%20%2F%20pair-dat-supplement-01",
  "seed-v3-Paar%3A%3Acouple%20%2F%20pair-acc-supplement-01",
  "seed-v2-Land%3A%3Acountry-dat-supplement-01",
  "seed-v2-Land%3A%3Acountry-acc-supplement-01",
  "seed-v2-Geschichte%3A%3Astory%20%2F%20history-nom-generated-01",
]);

const PACKAGE_4_APPROVED_IDS = new Set([
  "seed-v3-Recht%3A%3Aright%20%2F%20law-dat-supplement-01",
  "seed-v2-Seite%3A%3Aside%20%2F%20page-dat-supplement-01",
  "seed-v2-Seite%3A%3Aside%20%2F%20page-acc-supplement-01",
  "seed-v2-Liebe%3A%3Alove-dat-supplement-01",
  "seed-v2-Liebe%3A%3Alove-acc-supplement-01",
  "seed-v2-Geschichte%3A%3Astory%20%2F%20history-dat-generated-01",
  "seed-v2-Geschichte%3A%3Astory%20%2F%20history-dat-generated-02",
  "seed-v2-Morgen%3A%3Amorning-nom-generated-01",
  "seed-v2-Morgen%3A%3Amorning-dat-generated-01",
  "seed-v2-Haus%3A%3Ahouse-nom-generated-01",
  "seed-v2-Haus%3A%3Ahouse-dat-generated-01",
  "seed-v2-Haus%3A%3Ahouse-dat-generated-02",
  "seed-v2-Haus%3A%3Ahouse-acc-generated-02",
  "seed-v2-Familie%3A%3Afamily-nom-generated-01",
  "seed-v2-Familie%3A%3Afamily-dat-generated-01",
  "seed-v2-Familie%3A%3Afamily-dat-generated-02",
  "seed-v3-Bild%3A%3Apicture-nom-generated-01",
  "seed-v3-Bild%3A%3Apicture-dat-generated-01",
  "seed-v3-Bild%3A%3Apicture-dat-generated-02",
  "seed-v3-Bild%3A%3Apicture-acc-generated-02",
  "seed-v2-Woche%3A%3Aweek-nom-generated-01",
  "seed-v2-Woche%3A%3Aweek-dat-generated-01",
  "seed-v2-Woche%3A%3Aweek-dat-generated-02",
  "seed-v3-Unternehmen%3A%3Acompany%20%2F%20enterprise-nom-generated-01",
  "seed-v3-Unternehmen%3A%3Acompany%20%2F%20enterprise-dat-generated-01",
  "seed-v3-Unternehmen%3A%3Acompany%20%2F%20enterprise-dat-generated-02",
  "seed-v2-Grund%3A%3Areason%20%2F%20ground-nom-generated-01",
  "seed-v2-Grund%3A%3Areason%20%2F%20ground-dat-generated-01",
  "seed-v2-Grund%3A%3Areason%20%2F%20ground-dat-generated-02",
  "seed-v2-Problem%3A%3Aproblem-nom-generated-01",
  "seed-v2-Problem%3A%3Aproblem-dat-generated-01",
  "seed-v2-Problem%3A%3Aproblem-dat-generated-02",
  "seed-v2-Nacht%3A%3Anight-dat-generated-01",
  "seed-v2-Nacht%3A%3Anight-dat-generated-02",
]);

const PACKAGE_2_REMOVED_IDS = new Set([
  "seed-v3-Bitte%3A%3Arequest%20%2F%20please-dat-supplement-01",
  "seed-v2-Tag%3A%3Aday-dat-supplement-01",
  "seed-v2-Weg%3A%3Away%20%2F%20path-dat-supplement-01",
  "seed-v2-Ende%3A%3Aend-dat-supplement-01",
  "seed-v2-Welt%3A%3Aworld-dat-supplement-01",
  "seed-v2-Welt%3A%3Aworld-acc-supplement-01",
  "seed-v2-Stadt%3A%3Acity-dat-supplement-01",
]);

const PACKAGE_2_REVIEWER = "geoffrey-email-package-2";
const PACKAGE_2_REVIEWED_AT = "2026-08-17T14:57:05.000Z";
const PACKAGE_3_REVIEWER = "geoffrey-email-package-3";
const PACKAGE_3_REVIEWED_AT = "2026-08-19T08:33:02.000Z";
const PACKAGE_4_REVIEWER = "geoffrey-email-package-4";
const PACKAGE_4_REVIEWED_AT = "2026-08-23T14:04:17.000Z";
const PACKAGE_5_REVIEWER = "geoffrey-email-package-5";
const PACKAGE_5_REVIEWED_AT = "2026-08-26T00:00:00.000Z";
const PACKAGE_6_REVIEWER = "geoffrey-email-package-6";
const PACKAGE_6_REVIEWED_AT = "2026-08-31T21:11:07.000Z";

const SUPPLEMENTAL_CASE_EXAMPLES = PILOT.flatMap(([noun, en, semanticType]) => {
  const word = seedByKey.get(`${noun}::${en}`);
  const gloss = en.split(" / ")[0];
  return PRACTICED_CASES.map((grammaticalCase) => {
    const overrideKey = `${noun}::${grammaticalCase}`;
    const isNounSpecific = Object.hasOwn(SUPPLEMENTAL_EXAMPLE_OVERRIDES, overrideKey);
    const frame = SUPPLEMENTAL_EXAMPLE_OVERRIDES[overrideKey]
      || SUPPLEMENTAL_FRAMES[grammaticalCase];
    const target = word[grammaticalCase];
    const id = `${seedCardId(word)}-${{ nominative: "nom", dative: "dat", accusative: "acc" }[grammaticalCase]}-supplement-01`;
    const removedByTemplateRule = frame.before === "Heute steht " && frame.after === " im Mittelpunkt.";
    const isApproved = PACKAGE_2_APPROVED_IDS.has(id) || PACKAGE_3_APPROVED_IDS.has(id) || PACKAGE_4_APPROVED_IDS.has(id);
    const isRemoved = removedByTemplateRule || PACKAGE_2_REMOVED_IDS.has(id);
    const reviewer = PACKAGE_4_APPROVED_IDS.has(id)
      ? PACKAGE_4_REVIEWER
      : PACKAGE_3_APPROVED_IDS.has(id) ? PACKAGE_3_REVIEWER : PACKAGE_2_REVIEWER;
    const reviewedAt = PACKAGE_4_APPROVED_IDS.has(id)
      ? PACKAGE_4_REVIEWED_AT
      : PACKAGE_3_APPROVED_IDS.has(id) ? PACKAGE_3_REVIEWED_AT : PACKAGE_2_REVIEWED_AT;
    return {
      id,
      version: CASE_EXAMPLE_VERSION,
      nounId: seedCardId(word), noun, grammaticalCase,
      forms: Object.fromEntries(PRACTICED_CASES.map((caseName) => [caseName, word[caseName]])),
      number: word.number || "singular", determiner: "definite", semanticType,
      before: frame.before, target, after: frame.after,
      sentence: `${frame.before}${target}${frame.after}`,
      translation: typeof frame.translation === "function" ? frame.translation(gloss) : frame.translation,
      trigger: frame.trigger,
      cefr: word.cefr, frequencyRank: word.frequencyRank,
      status: isRemoved ? "rejected" : isApproved ? "verified" : "candidate",
      reviewer: isRemoved || isApproved ? reviewer : null,
      reviewedAt: isRemoved || isApproved ? reviewedAt : null,
      reviewNotes: isRemoved
        ? "Removed by editorial review; do not publish or resend."
        : isApproved
          ? `Approved by editorial review in Fälle-Prüfung package ${PACKAGE_4_APPROVED_IDS.has(id) ? "4" : PACKAGE_3_APPROVED_IDS.has(id) ? "3" : "2"}.`
          : isNounSpecific
            ? "Noun-specific candidate; editorial review pending."
            : "Shared boilerplate frame; noun-specific rewrite required before editorial review.",
    };
  });
});

// Two deliberately neutral candidate frames per case make every noun in the
// article deck immediately available for case practice.  The hand-authored
// pilot remains intact, including its stable IDs; generated records are only
// used for nouns outside that pilot.
const GENERATED_FRAMES = {
  nominative: [
    { key: "generated-01", before: "Hier ist ", after: ".", translation: (gloss) => `Here is the ${gloss}.`, trigger: "subject" },
    { key: "generated-02", before: "Dort steht ", after: " im Mittelpunkt.", translation: (gloss) => `There, the ${gloss} is the focus.`, trigger: "subject" },
  ],
  dative: [
    { key: "generated-01", before: "Mit ", after: " gibt es ein Problem.", translation: (gloss) => `There is a problem with the ${gloss}.`, trigger: "mit + dative" },
    { key: "generated-02", before: "Wir beschäftigen uns mit ", after: ".", translation: (gloss) => `We are dealing with the ${gloss}.`, trigger: "mit + dative" },
  ],
  accusative: [
    { key: "generated-01", before: "Wir betrachten ", after: ".", translation: (gloss) => `We are looking at the ${gloss}.`, trigger: "direct object" },
    { key: "generated-02", before: "Wir untersuchen ", after: ".", translation: (gloss) => `We are examining the ${gloss}.`, trigger: "direct object" },
  ],
};

// Final editorial approvals from Fälle-Prüfung package 5. Keeping the full
// sentence here makes the email review artifact easy to audit; the stable
// generated card key is preserved when the sentence is split around its form.
const PACKAGE_5_SENTENCES = new Map([
  ["Geschichte::nominative::generated-02", ["Die Geschichte spielt im Berlin der 1920er Jahre.", "The story is set in 1920s Berlin."]],
  ["Geschichte::accusative::generated-01", ["Die Großmutter erzählt die Geschichte.", "The grandmother tells the story."]],
  ["Geschichte::accusative::generated-02", ["Die Kinder hören die Geschichte gespannt.", "The children listen to the story attentively."]],
  ["Morgen::nominative::generated-02", ["Der Morgen beginnt mit Sonnenschein.", "The morning begins with sunshine."]],
  ["Morgen::accusative::generated-01", ["Wir genießen den Morgen im Garten.", "We enjoy the morning in the garden."]],
  ["Morgen::accusative::generated-02", ["Sie verschläft den Morgen.", "She sleeps through the morning."]],
  ["Haus::nominative::generated-02", ["Das Haus steht am Ende der Straße.", "The house stands at the end of the street."]],
  ["Haus::accusative::generated-01", ["Die Familie kauft das Haus.", "The family buys the house."]],
  ["Familie::nominative::generated-02", ["Die Familie wohnt in Köln.", "The family lives in Cologne."]],
  ["Familie::accusative::generated-01", ["Wir besuchen die Familie am Wochenende.", "We visit the family on the weekend."]],
  ["Familie::accusative::generated-02", ["Der Fotograf porträtiert die Familie.", "The photographer portrays the family."]],
  ["Bild::nominative::generated-02", ["Das Bild hängt über dem Sofa.", "The picture hangs above the sofa."]],
  ["Bild::accusative::generated-01", ["Sie malt das Bild für ihre Mutter.", "She paints the picture for her mother."]],
  ["Woche::nominative::generated-02", ["Die Woche beginnt mit einer Besprechung.", "The week begins with a meeting."]],
  ["Woche::accusative::generated-01", ["Wir planen die Woche gemeinsam.", "We plan the week together."]],
  ["Woche::accusative::generated-02", ["Wir verbringen die Woche an der Küste.", "We spend the week on the coast."]],
  ["Unternehmen::nominative::generated-02", ["Das Unternehmen entwickelt neue Software.", "The company develops new software."]],
  ["Unternehmen::accusative::generated-01", ["Die Bank finanziert das Unternehmen.", "The bank finances the company."]],
  ["Unternehmen::accusative::generated-02", ["Der Konzern übernimmt das Unternehmen.", "The corporation takes over the company."]],
  ["Grund::nominative::generated-02", ["Der Grund bleibt unklar.", "The reason remains unclear."]],
  ["Grund::accusative::generated-01", ["Bitte nennen Sie den Grund für die Verspätung.", "Please state the reason for the delay."]],
  ["Grund::accusative::generated-02", ["Niemand kennt den Grund für seine Entscheidung.", "No one knows the reason for his decision."]],
  ["Problem::nominative::generated-02", ["Das Problem betrifft viele Familien.", "The problem affects many families."]],
  ["Problem::accusative::generated-01", ["Wir lösen das Problem gemeinsam.", "We solve the problem together."]],
  ["Problem::accusative::generated-02", ["Die Techniker prüfen das Problem.", "The technicians examine the problem."]],
  ["Nacht::nominative::generated-02", ["Die Nacht war ungewöhnlich kalt.", "The night was unusually cold."]],
  ["Nacht::accusative::generated-01", ["Wir verbringen die Nacht im Hotel.", "We spend the night in the hotel."]],
  ["Nacht::accusative::generated-02", ["Sie arbeitet die Nacht durch.", "She works through the night."]],
  ["Thema::nominative::generated-01", ["Das Thema interessiert viele Schüler.", "The topic interests many students."]],
  ["Thema::nominative::generated-02", ["Das Thema kommt später zur Sprache.", "The topic comes up later."]],
  ["Thema::dative::generated-01", ["Bei dem Thema gehen die Meinungen auseinander.", "Opinions differ on the topic."]],
  ["Thema::dative::generated-02", ["Wir widmen uns dem Thema im nächsten Kapitel.", "We devote ourselves to the topic in the next chapter."]],
  ["Thema::accusative::generated-01", ["Die Lehrerin erklärt das Thema.", "The teacher explains the topic."]],
  ["Thema::accusative::generated-02", ["Wir diskutieren das Thema ausführlich.", "We discuss the topic in detail."]],
  ["Beispiel::nominative::generated-01", ["Das Beispiel zeigt den Unterschied deutlich.", "The example clearly shows the difference."]],
  ["Beispiel::nominative::generated-02", ["Das Beispiel stammt aus dem Alltag.", "The example comes from everyday life."]],
  ["Beispiel::dative::generated-01", ["An dem Beispiel erkennt man die Regel.", "The rule can be seen in the example."]],
  ["Beispiel::dative::generated-02", ["Die Lehrerin erklärt die Regel mit dem Beispiel.", "The teacher explains the rule using the example."]],
  ["Beispiel::accusative::generated-01", ["Bitte lesen Sie das Beispiel laut vor.", "Please read the example aloud."]],
  ["Schule::nominative::generated-01", ["Die Schule liegt neben dem Park.", "The school is located next to the park."]],
  ["Schule::nominative::generated-02", ["Die Schule öffnet um acht Uhr.", "The school opens at eight o'clock."]],
  ["Schule::dative::generated-01", ["Vor der Schule wartet der Bus.", "The bus waits in front of the school."]],
  ["Schule::dative::generated-02", ["Die Stadt hilft der Schule bei der Renovierung.", "The city helps the school with the renovation."]],
  ["Schule::accusative::generated-01", ["Die Kinder verlassen die Schule um drei Uhr.", "The children leave the school at three o'clock."]],
  ["Schule::accusative::generated-02", ["Die Gemeinde renoviert die Schule.", "The municipality renovates the school."]],
  ["Dank::nominative::generated-01", ["Der Dank gilt allen Helfern.", "The thanks go to all the helpers."]],
  ["Dank::nominative::generated-02", ["Der Dank kam von Herzen.", "The thanks were heartfelt."]],
  ["Dank::accusative::generated-01", ["Die Helfer verdienen den Dank der ganzen Stadt.", "The helpers deserve the thanks of the entire city."]],
  ["Dank::accusative::generated-02", ["Die Vorsitzende spricht den Dank der Gruppe aus.", "The chairwoman expresses the group's thanks."]],
  ["Abend::nominative::generated-01", ["Der Abend endet mit einem Konzert.", "The evening ends with a concert."]],
  ["Abend::nominative::generated-02", ["Der Abend war ruhig und warm.", "The evening was quiet and warm."]],
  ["Abend::dative::generated-01", ["An dem Abend fiel der erste Schnee.", "The first snow fell that evening."]],
  ["Abend::dative::generated-02", ["Seit dem Abend fehlt jede Spur von ihm.", "There has been no trace of him since that evening."]],
  ["Abend::accusative::generated-01", ["Wir verbringen den Abend am See.", "We spend the evening by the lake."]],
  ["Musik::nominative::generated-01", ["Die Musik klingt sehr leise.", "The music sounds very quiet."]],
  ["Musik::nominative::generated-02", ["Die Musik begleitet die Szene.", "The music accompanies the scene."]],
  ["Musik::dative::generated-01", ["Bei der Musik kann ich gut arbeiten.", "I can work well with this music playing."]],
  ["Musik::dative::generated-02", ["Wir tanzen zu der Musik.", "We dance to the music."]],
  ["Musik::accusative::generated-01", ["Sie hört die Musik aus dem Nachbarzimmer.", "She hears the music from the next room."]],
  ["Musik::accusative::generated-02", ["Der Film verwendet die Musik sehr sparsam.", "The film uses the music very sparingly."]],
]);

const PACKAGE_6_SENTENCES = new Map([
  ["Wasser::nominative::generated-01", ["Das Wasser kocht bereits.", "The water is already boiling."]],
  ["Wasser::nominative::generated-02", ["Das Wasser im See ist sehr klar.", "The water in the lake is very clear."]],
  ["Wasser::dative::generated-01", ["Mit dem Wasser gießt sie die Blumen.", "She waters the flowers with the water."]],
  ["Wasser::dative::generated-02", ["In dem Wasser schwimmen kleine Fische.", "Small fish are swimming in the water."]],
  ["Wasser::accusative::generated-01", ["Bitte trink das Wasser langsam.", "Please drink the water slowly."]],
  ["Wasser::accusative::generated-02", ["Der Hund verschüttet das Wasser.", "The dog spills the water."]],
  ["Ort::nominative::generated-01", ["Der Ort liegt direkt am Meer.", "The place is located right by the sea."]],
  ["Ort::nominative::generated-02", ["Der Ort ist für seine Altstadt bekannt.", "The town is known for its old town."]],
  ["Ort::dative::generated-01", ["An dem Ort treffen wir uns morgen.", "We will meet at that place tomorrow."]],
  ["Ort::dative::generated-02", ["Von dem Ort aus sieht man die Berge.", "From that place, you can see the mountains."]],
  ["Ort::accusative::generated-01", ["Wir besuchen den Ort jedes Jahr.", "We visit the place every year."]],
  ["Ort::accusative::generated-02", ["Die Polizei durchsucht den Ort sorgfältig.", "The police search the location carefully."]],
  ["Junge::nominative::generated-01", ["Der Junge wartet vor der Schule.", "The boy is waiting in front of the school."]],
  ["Junge::nominative::generated-02", ["Der Junge trägt eine rote Jacke.", "The boy is wearing a red jacket."]],
  ["Junge::dative::generated-01", ["Die Lehrerin hilft dem Jungen bei der Aufgabe.", "The teacher helps the boy with the task."]],
  ["Junge::dative::generated-02", ["Sie gibt dem Jungen einen Apfel.", "She gives the boy an apple."]],
  ["Junge::accusative::generated-01", ["Wir sehen den Jungen jeden Morgen.", "We see the boy every morning."]],
  ["Junge::accusative::generated-02", ["Seine Mutter ruft den Jungen zum Essen.", "His mother calls the boy to dinner."]],
  ["Auto::nominative::generated-01", ["Das Auto steht vor dem Haus.", "The car is parked in front of the house."]],
  ["Auto::nominative::generated-02", ["Das Auto braucht eine Reparatur.", "The car needs a repair."]],
  ["Auto::dative::generated-01", ["Neben dem Auto wartet ein Mann.", "A man is waiting next to the car."]],
  ["Auto::dative::generated-02", ["Mit dem Auto fahren wir nach Berlin.", "We are driving to Berlin by car."]],
  ["Auto::accusative::generated-01", ["Er wäscht das Auto am Samstag.", "He washes the car on Saturday."]],
  ["Auto::accusative::generated-02", ["Sie verkauft das Auto an ihre Nachbarin.", "She sells the car to her neighbor."]],
  ["Hand::nominative::generated-01", ["Die Hand tut nach dem Sturz weh.", "The hand hurts after the fall."]],
  ["Hand::nominative::generated-02", ["Die Hand zittert leicht.", "The hand is trembling slightly."]],
  ["Hand::dative::generated-01", ["In der Hand hält sie einen Schlüssel.", "She is holding a key in her hand."]],
  ["Hand::dative::generated-02", ["Er schreibt mit der Hand.", "He writes by hand."]],
  ["Hand::accusative::generated-01", ["Das Kind hebt die Hand.", "The child raises its hand."]],
  ["Hand::accusative::generated-02", ["Die Ärztin untersucht die Hand.", "The doctor examines the hand."]],
  ["Kopf::nominative::generated-01", ["Der Kopf schmerzt seit dem Morgen.", "The head has been aching since morning."]],
  ["Kopf::dative::generated-01", ["Auf dem Kopf trägt er einen Hut.", "He is wearing a hat on his head."]],
  ["Kopf::dative::generated-02", ["Die Sonne brennt ihm auf dem Kopf.", "The sun is beating down on his head."]],
  ["Kopf::accusative::generated-01", ["Sie dreht den Kopf zur Tür.", "She turns her head toward the door."]],
  ["Kopf::accusative::generated-02", ["Er stößt den Kopf an die Lampe.", "He bumps his head on the lamp."]],
  ["Person::nominative::generated-01", ["Die Person am Fenster wartet auf uns.", "The person by the window is waiting for us."]],
  ["Person::nominative::generated-02", ["Die Person trägt einen blauen Mantel.", "The person is wearing a blue coat."]],
  ["Person::dative::generated-01", ["Bitte geben Sie der Person Ihren Ausweis.", "Please give the person your identification."]],
  ["Person::dative::generated-02", ["Wir sprechen mit der Person an der Rezeption.", "We are speaking with the person at reception."]],
  ["Person::accusative::generated-01", ["Ich kenne die Person nicht.", "I do not know the person."]],
  ["Person::accusative::generated-02", ["Die Kamera erkennt die Person sofort.", "The camera recognizes the person immediately."]],
  ["Kind::nominative::generated-01", ["Das Kind spielt im Garten.", "The child is playing in the garden."]],
  ["Kind::nominative::generated-02", ["Das Kind schläft schon.", "The child is already asleep."]],
  ["Kind::dative::generated-01", ["Der Vater liest dem Kind eine Geschichte vor.", "The father reads the child a story."]],
  ["Kind::dative::generated-02", ["Sie hilft dem Kind beim Anziehen.", "She helps the child get dressed."]],
  ["Kind::accusative::generated-01", ["Die Mutter holt das Kind von der Schule ab.", "The mother picks the child up from school."]],
  ["Kind::accusative::generated-02", ["Wir hören das Kind im Nebenzimmer lachen.", "We hear the child laughing in the next room."]],
  ["Anfang::nominative::generated-01", ["Der Anfang des Films ist sehr ruhig.", "The beginning of the film is very quiet."]],
  ["Anfang::nominative::generated-02", ["Der Anfang fällt vielen Lernenden schwer.", "The beginning is difficult for many learners."]],
  ["Anfang::dative::generated-01", ["Am Anfang war ich noch nervös.", "At the beginning, I was still nervous."]],
  ["Anfang::dative::generated-02", ["Nach dem Anfang wird die Geschichte spannender.", "After the beginning, the story becomes more exciting."]],
  ["Anfang::accusative::generated-01", ["Ich habe den Anfang des Gesprächs verpasst.", "I missed the beginning of the conversation."]],
  ["Anfang::accusative::generated-02", ["Sie erklärt den Anfang der Geschichte noch einmal.", "She explains the beginning of the story again."]],
  ["Straße::nominative::generated-01", ["Die Straße führt zum Bahnhof.", "The street leads to the train station."]],
  ["Straße::nominative::generated-02", ["Die Straße ist wegen Bauarbeiten gesperrt.", "The street is closed because of construction work."]],
  ["Straße::dative::generated-01", ["Auf der Straße spielen keine Kinder.", "No children are playing in the street."]],
  ["Straße::accusative::generated-01", ["Wir überqueren die Straße an der Ampel.", "We cross the street at the traffic light."]],
  ["Straße::accusative::generated-02", ["Der Bus fährt die Straße entlang.", "The bus travels along the street."]],
  ["Mutter::nominative::generated-01", ["Die Mutter bereitet das Abendessen vor.", "The mother prepares dinner."]],
  ["Mutter::nominative::generated-02", ["Die Mutter wartet vor dem Kindergarten.", "The mother is waiting in front of the kindergarten."]],
  ["Mutter::dative::generated-01", ["Das Kind zeigt der Mutter sein Bild.", "The child shows its mother the picture."]],
  ["Mutter::dative::generated-02", ["Sie telefoniert jeden Sonntag mit der Mutter.", "She speaks with her mother on the phone every Sunday."]],
  ["Mutter::accusative::generated-01", ["Er besucht die Mutter im Krankenhaus.", "He visits his mother in the hospital."]],
  ["Mutter::accusative::generated-02", ["Das Mädchen umarmt die Mutter.", "The girl hugs her mother."]],
  ["Gruppe::nominative::generated-01", ["Die Gruppe trifft sich vor dem Museum.", "The group meets in front of the museum."]],
  ["Gruppe::nominative::generated-02", ["Die Gruppe besteht aus zwölf Personen.", "The group consists of twelve people."]],
  ["Gruppe::dative::generated-01", ["Der Reiseleiter erklärt der Gruppe den Weg.", "The tour guide explains the route to the group."]],
  ["Gruppe::dative::generated-02", ["Sie schließt sich der Gruppe an.", "She joins the group."]],
  ["Gruppe::accusative::generated-01", ["Der Lehrer teilt die Gruppe in zwei Teams.", "The teacher divides the group into two teams."]],
  ["Gruppe::accusative::generated-02", ["Wir treffen die Gruppe am Eingang.", "We meet the group at the entrance."]],
  ["Herr::nominative::generated-01", ["Der Herr an der Kasse ist sehr freundlich.", "The gentleman at the checkout is very friendly."]],
  ["Herr::nominative::generated-02", ["Der Herr bestellt einen Kaffee.", "The gentleman orders a coffee."]],
  ["Herr::dative::generated-01", ["Ich öffne dem Herrn die Tür.", "I open the door for the gentleman."]],
  ["Herr::dative::generated-02", ["Die Verkäuferin zeigt dem Herrn einen Mantel.", "The saleswoman shows the gentleman a coat."]],
  ["Herr::accusative::generated-01", ["Kennen Sie den Herrn dort?", "Do you know the gentleman over there?"]],
  ["Herr::accusative::generated-02", ["Der Arzt ruft den Herrn ins Behandlungszimmer.", "The doctor calls the gentleman into the examination room."]],
  ["Glück::nominative::generated-01", ["Das Glück war heute auf unserer Seite.", "Luck was on our side today."]],
  ["Glück::nominative::generated-02", ["Das Glück der Familie ist ihr wichtiger als Geld.", "The family's happiness is more important to her than money."]],
  ["Glück::dative::generated-01", ["Mit dem Glück kam auch neue Verantwortung.", "With the good fortune came new responsibility."]],
  ["Glück::dative::generated-02", ["Sie konnte ihrem Glück kaum glauben.", "She could hardly believe her good fortune."]],
  ["Glück::accusative::generated-02", ["Er sucht das Glück in der Ferne.", "He seeks happiness far from home."]],
  ["Hilfe::dative::generated-01", ["Mit der Hilfe seiner Freunde schafft er den Umzug.", "With his friends' help, he manages the move."]],
  ["Hilfe::dative::generated-02", ["Dank der Hilfe ist das Problem gelöst.", "Thanks to the help, the problem is solved."]],
  ["Hilfe::accusative::generated-01", ["Sie braucht die Hilfe ihrer Nachbarn.", "She needs the help of her neighbors."]],
  ["Hilfe::accusative::generated-02", ["Wir bieten der Familie die Hilfe sofort an.", "We offer the family help immediately."]],
  ["Sache::nominative::generated-01", ["Die Sache ist komplizierter als gedacht.", "The matter is more complicated than expected."]],
  ["Sache::nominative::generated-02", ["Die Sache hat sich inzwischen erledigt.", "The matter has been resolved in the meantime."]],
  ["Sache::dative::generated-01", ["Bei der Sache geht es um viel Geld.", "The matter involves a lot of money."]],
  ["Sache::dative::generated-02", ["Ich bin mir bei der Sache nicht sicher.", "I am not sure about the matter."]],
  ["Sache::accusative::generated-01", ["Wir klären die Sache morgen.", "We will settle the matter tomorrow."]],
  ["Sache::accusative::generated-02", ["Bitte lassen Sie die Sache auf sich beruhen.", "Please let the matter rest."]],
  ["Artikel::nominative::generated-01", ["Der Artikel erschien gestern in der Zeitung.", "The article appeared in the newspaper yesterday."]],
  ["Artikel::nominative::generated-02", ["Der Artikel erklärt das Thema verständlich.", "The article explains the topic clearly."]],
  ["Artikel::dative::generated-01", ["In dem Artikel stehen neue Zahlen.", "The article contains new figures."]],
  ["Artikel::dative::generated-02", ["Unter dem Artikel stehen viele Kommentare.", "There are many comments below the article."]],
  ["Artikel::accusative::generated-01", ["Ich lese den Artikel heute Abend.", "I will read the article this evening."]],
  ["Artikel::accusative::generated-02", ["Die Redaktion kürzt den Artikel.", "The editorial team shortens the article."]],
  ["Politik::nominative::generated-01", ["Die Politik bestimmt viele Bereiche des Alltags.", "Politics shapes many areas of everyday life."]],
  ["Politik::nominative::generated-02", ["Die Politik reagiert auf die neuen Zahlen.", "The political establishment responds to the new figures."]],
  ["Politik::dative::generated-01", ["In der Politik braucht man Geduld.", "In politics, you need patience."]],
  ["Politik::dative::generated-02", ["Sie arbeitet seit zehn Jahren in der Politik.", "She has worked in politics for ten years."]],
  ["Politik::accusative::generated-01", ["Viele Jugendliche interessieren sich für die Politik.", "Many young people are interested in politics."]],
  ["Politik::accusative::generated-02", ["Die Zeitung kritisiert die Politik der Regierung.", "The newspaper criticizes the government's policies."]],
  ["Film::nominative::generated-01", ["Der Film beginnt um acht Uhr.", "The film begins at eight o'clock."]],
  ["Film::nominative::generated-02", ["Der Film basiert auf einer wahren Geschichte.", "The film is based on a true story."]],
  ["Film::dative::generated-01", ["In dem Film spielt sie eine Ärztin.", "She plays a doctor in the film."]],
  ["Film::dative::generated-02", ["Nach dem Film gehen wir noch etwas trinken.", "After the film, we are going out for a drink."]],
  ["Film::accusative::generated-01", ["Wir sehen den Film heute Abend.", "We are watching the film this evening."]],
  ["Film::accusative::generated-02", ["Die Kritiker empfehlen den Film.", "The critics recommend the film."]],
  ["Laut::nominative::generated-01", ["Der Laut kommt aus dem Keller.", "The sound is coming from the basement."]],
  ["Laut::nominative::generated-02", ["Der Laut wiederholt sich jede Nacht.", "The sound repeats every night."]],
  ["Laut::dative::generated-01", ["An dem Laut erkennt sie den Vogel.", "She recognizes the bird by the sound."]],
  ["Laut::dative::generated-02", ["Nach dem Laut wird es plötzlich still.", "After the sound, it suddenly becomes quiet."]],
  ["Arbeitsgruppe::nominative::generated-01", ["Die Arbeitsgruppe trifft sich jeden Dienstag.", "The working group meets every Tuesday."]],
  ["Arbeitsgruppe::nominative::generated-02", ["Die Arbeitsgruppe entwickelt einen neuen Plan.", "The working group develops a new plan."]],
  ["Arbeitsgruppe::dative::generated-01", ["Der Chef gibt der Arbeitsgruppe mehr Zeit.", "The manager gives the working group more time."]],
  ["Arbeitsgruppe::dative::generated-02", ["Sie arbeitet seit Januar mit der Arbeitsgruppe.", "She has worked with the working group since January."]],
  ["Arbeitsgruppe::accusative::generated-01", ["Die Universität gründet die Arbeitsgruppe im Herbst.", "The university establishes the working group in the fall."]],
  ["Arbeitsgruppe::accusative::generated-02", ["Der Bericht erwähnt die Arbeitsgruppe mehrfach.", "The report mentions the working group several times."]],
  ["Internet::nominative::generated-01", ["Das Internet funktioniert heute wieder.", "The internet is working again today."]],
]);

function package5Record(key, target) {
  const packageNumber = PACKAGE_6_SENTENCES.has(key) ? 6 : PACKAGE_5_SENTENCES.has(key) ? 5 : null;
  const approved = PACKAGE_6_SENTENCES.get(key) || PACKAGE_5_SENTENCES.get(key);
  if (!approved) return null;
  const [sentence, translation] = approved;
  let displayTarget = target;
  let targetIndex = sentence.toLocaleLowerCase("de").indexOf(target.toLocaleLowerCase("de"));
  if (targetIndex < 0 && target.startsWith("dem ")) {
    const noun = target.slice(4);
    const contraction = ["am", "im", "vom", "zum"]
      .map((article) => `${article} ${noun}`)
      .find((phrase) => sentence.toLocaleLowerCase("de").includes(phrase.toLocaleLowerCase("de")));
    if (contraction) {
      targetIndex = sentence.toLocaleLowerCase("de").indexOf(contraction.toLocaleLowerCase("de"));
      displayTarget = sentence.slice(targetIndex, targetIndex + contraction.length);
    }
  }
  if (targetIndex < 0) {
    const noun = target.split(" ").at(-1);
    const phraseMatch = sentence.match(new RegExp(`[\\p{L}]+\\s+${noun}`, "iu"));
    if (phraseMatch) {
      targetIndex = phraseMatch.index;
      displayTarget = phraseMatch[0];
    }
  }
  if (targetIndex < 0) throw new Error(`Package 5 sentence does not contain target: ${key}`);
  return {
    before: sentence.slice(0, targetIndex),
    after: sentence.slice(targetIndex + displayTarget.length),
    displayTarget: sentence.slice(targetIndex, targetIndex + displayTarget.length),
    translation,
    packageNumber,
    trigger: key.includes("::dative::") ? "dative usage" : key.includes("::accusative::") ? "direct object" : "subject",
  };
}

// Hand-authored replacements for generated frames that are grammatically
// valid but semantically unnatural with a particular noun. Keys include the
// generated frame ID so learner scheduling remains unchanged.
const GENERATED_EXAMPLE_OVERRIDES = {
  // The food sense normally uses the German plural, even though English
  // treats spaghetti as a mass noun. Keep the six existing review IDs.
  "Spaghetti::nominative::generated-01": {
    before: "Zum Mittagessen stehen ", after: " schon auf dem Tisch.",
    translation: "The spaghetti is already on the table for lunch.", trigger: "subject",
  },
  "Spaghetti::nominative::generated-02": {
    before: "Nach zehn Minuten sind ", after: " gar.",
    translation: "After ten minutes, the spaghetti is cooked.", trigger: "subject",
  },
  "Spaghetti::dative::generated-01": {
    before: "Zu ", after: " serviere ich einen grünen Salat.",
    translation: "I serve a green salad with the spaghetti.", trigger: "zu + dative",
  },
  "Spaghetti::dative::generated-02": {
    before: "Mit ", after: " schmeckt die Tomatensoße besonders gut.",
    translation: "The tomato sauce tastes especially good with the spaghetti.", trigger: "mit + dative",
  },
  "Spaghetti::accusative::generated-01": {
    before: "Ich gieße ", after: " ab, sobald sie gar sind.",
    translation: "I drain the spaghetti as soon as it’s cooked.", trigger: "direct object",
  },
  "Spaghetti::accusative::generated-02": {
    before: "Wir mischen ", after: " mit etwas Olivenöl.",
    translation: "We mix the spaghetti with a little olive oil.", trigger: "direct object",
  },
  // Noun-specific A1 rewrites, ordered by corpus rank; editorial review pending.
  "Internet::nominative::generated-02": {
    before: "Ohne Strom funktioniert ", after: " bei uns nicht.",
    translation: "Our internet doesn’t work without power.", trigger: "subject",
  },
  "Internet::dative::generated-01": {
    before: "Viele Kinder wachsen heute mit ", after: " auf.",
    translation: "Many children today grow up with the internet.", trigger: "mit + dative",
  },
  "Internet::dative::generated-02": {
    before: "Ich kenne die Adresse aus ", after: ".",
    translation: "I know the address from the internet.", trigger: "aus + dative",
  },
  "Internet::accusative::generated-01": {
    before: "Ohne ", after: " finde ich den Fahrplan nicht.",
    translation: "Without the internet, I can’t find the timetable.", trigger: "ohne + accusative",
  },
  "Internet::accusative::generated-02": {
    before: "Wir nutzen ", after: " auch zum Lernen.",
    translation: "We also use the internet to study.", trigger: "direct object",
  },
  "Richtung::nominative::generated-01": {
    before: "Jetzt stimmt ", after: ".",
    translation: "Now we’re going in the right direction.", trigger: "subject",
  },
  "Richtung::nominative::generated-02": {
    before: "Auf der Karte ist ", after: " mit einem Pfeil markiert.",
    translation: "The direction is marked with an arrow on the map.", trigger: "subject",
  },
  "Richtung::dative::generated-01": {
    before: "Aus ", after: " kommt der Wind.",
    translation: "The wind is coming from that direction.", trigger: "aus + dative",
  },
  "Richtung::dative::generated-02": {
    before: "In ", after: " sehe ich ein Licht.",
    translation: "I can see a light in that direction.", trigger: "in + dative (location)",
  },
  "Buch::nominative::generated-01": {
    before: "Neben dem Bett liegt ", after: ".",
    translation: "The book is next to the bed.", trigger: "subject",
  },
  "Buch::nominative::generated-02": {
    before: "Heute erscheint ", after: " auch auf Deutsch.",
    translation: "The book also comes out in German today.", trigger: "subject",
  },
  "Buch::dative::generated-01": {
    before: "Auf ", after: " liegt ein Stift.",
    translation: "There’s a pen on the book.", trigger: "auf + dative (location)",
  },
  "Buch::dative::generated-02": {
    before: "Aus ", after: " lese ich dir heute vor.",
    translation: "I’ll read to you from the book today.", trigger: "aus + dative",
  },
  "Buch::accusative::generated-01": {
    before: "Ich bringe ", after: " morgen zurück.",
    translation: "I’ll return the book tomorrow.", trigger: "direct object",
  },
  "Buch::accusative::generated-02": {
    before: "Kannst du ", after: " bitte ins Regal stellen?",
    translation: "Could you put the book on the shelf, please?", trigger: "direct object",
  },
  "Mitte::nominative::generated-01": {
    before: "Auf dem Plan ist ", after: " des Tisches markiert.",
    translation: "The center of the table is marked on the plan.", trigger: "subject",
  },
  "Mitte::nominative::generated-02": {
    before: "Genau zwischen den beiden Punkten liegt ", after: ".",
    translation: "The center lies exactly between the two points.", trigger: "subject",
  },
  "Mitte::dative::generated-01": {
    before: "In ", after: " des Raumes steht ein Tisch.",
    translation: "A table stands in the middle of the room.", trigger: "in + dative (location)",
  },
  "Mitte::dative::generated-02": {
    before: "Von ", after: " aus sieht man beide Eingänge.",
    translation: "From the middle, you can see both entrances.", trigger: "von + dative",
  },
  "Mitte::accusative::generated-01": {
    before: "Der Pfeil trifft ", after: " der Zielscheibe.",
    translation: "The arrow hits the center of the target.", trigger: "direct object",
  },
  "Mitte::accusative::generated-02": {
    before: "Bitte markieren Sie ", after: " des Kreises.",
    translation: "Please mark the center of the circle.", trigger: "direct object",
  },
  "Titel::nominative::generated-01": {
    before: "Oben auf der ersten Seite steht ", after: ".",
    translation: "The title appears at the top of the first page.", trigger: "subject",
  },
  "Titel::nominative::generated-02": {
    before: "Schon vor dem Lesen verrät ", after: " viel über den Inhalt.",
    translation: "The title already reveals a lot about the content.", trigger: "subject",
  },
  "Titel::dative::generated-01": {
    before: "Unter ", after: " steht der Name der Autorin.",
    translation: "The author's name appears beneath the title.", trigger: "unter + dative (location)",
  },
  "Titel::dative::generated-02": {
    before: "Nach ", after: " beginnt das erste Kapitel.",
    translation: "The first chapter begins after the title.", trigger: "nach + dative",
  },
  "Titel::accusative::generated-01": {
    before: "Die Autorin ändert ", after: " ihres Romans.",
    translation: "The author changes the title of her novel.", trigger: "direct object",
  },
  "Titel::accusative::generated-02": {
    before: "Bitte schreiben Sie ", after: " auf das Formular.",
    translation: "Please write the title on the form.", trigger: "direct object",
  },
  "Dank::dative::generated-01": {
    before: "Mit ", after: " endet ihre Rede.",
    translation: "Her speech ends with an expression of gratitude.", trigger: "mit + dative",
  },
  "Abend::accusative::generated-02": {
    before: "Wir genießen ", after: ".",
    translation: "We enjoy the evening.", trigger: "direct object",
  },
  "Straße::dative::generated-02": {
    before: "Wir folgen ", after: " bis zum Bahnhof.",
    translation: "We follow the street to the train station.", trigger: "folgen + dative",
  },
  "Glück::accusative::generated-01": {
    before: "Das Gedicht beschreibt ", after: ".",
    translation: "The poem describes happiness.", trigger: "direct object",
  },
  "Kopf::nominative::generated-02": {
    before: "Seit gestern tut ihm ", after: " weh.",
    translation: "His head has hurt since yesterday.", trigger: "subject",
  },
  "Morgen::dative::generated-02": {
    before: "Seit ", after: " regnet es.",
    translation: "It has been raining since the morning.", trigger: "seit + dative",
  },
  "Dank::dative::generated-02": {
    before: "Mit ", after: " beendet sie ihre Rede.",
    translation: "She ends her speech with an expression of gratitude.", trigger: "mit + dative",
  },
  "Beispiel::accusative::generated-02": {
    before: "Der Lehrer erklärt ", after: ".",
    translation: "The teacher explains the example.", trigger: "direct object",
  },
  "Nacht::nominative::generated-01": {
    before: "In wenigen Minuten beginnt ", after: ".",
    translation: "Night begins in a few minutes.", trigger: "subject",
  },
  "Hilfe::nominative::generated-01": {
    before: "Zum Glück kommt ", after: " rechtzeitig.",
    translation: "Fortunately, help arrives on time.", trigger: "subject",
  },
  "Hilfe::nominative::generated-02": {
    before: "Nach dem Unfall trifft ", after: " schnell ein.",
    translation: "Help arrives quickly after the accident.", trigger: "subject",
  },
  "Wort::nominative::generated-02": {
    before: "In diesem Satz fehlt ", after: ".",
    translation: "The word is missing from this sentence.", trigger: "subject",
  },
  "Laut::accusative::generated-01": {
    before: "Das Mikrofon verstärkt ", after: ".",
    translation: "The microphone amplifies the sound.", trigger: "direct object",
  },
  "Laut::accusative::generated-02": {
    before: "Das Kind wiederholt ", after: ".",
    translation: "The child repeats the sound.", trigger: "direct object",
  },
  "Richtung::accusative::generated-01": {
    before: "Der Kompass zeigt ", after: ".",
    translation: "The compass shows the direction.", trigger: "direct object",
  },
  "Richtung::accusative::generated-02": {
    before: "Wir ändern ", after: ".",
    translation: "We change direction.", trigger: "direct object",
  },
  "Spaß::accusative::generated-02": {
    before: "Niemand versteht ", after: ".",
    translation: "No one understands the joke.", trigger: "direct object",
  },
  "Stelle::dative::generated-02": {
    before: "An ", after: " beginnt der Weg.",
    translation: "The path begins at that spot.", trigger: "an + dative (location)",
  },
};

const pilotNounIds = new Set(PILOT.map(([noun, en]) => seedCardId(seedByKey.get(`${noun}::${en}`))));

const GENERATED_CASE_EXAMPLES = loadSeed()
  .filter((word) => word.casePracticeStatus !== "pending")
  .filter((word) => !pilotNounIds.has(seedCardId(word)))
  .flatMap((word) => PRACTICED_CASES.flatMap((grammaticalCase) => {
    const shortCase = { nominative: "nom", dative: "dat", accusative: "acc" }[grammaticalCase];
    const gloss = word.en.split(" / ")[0].replace(/ \([^)]*\)$/, "");
    return GENERATED_FRAMES[grammaticalCase].map((frame) => {
      const overrideKey = `${word.noun}::${grammaticalCase}::${frame.key}`;
      const target = word[grammaticalCase];
      const package5 = package5Record(overrideKey, target);
      const isPackage5Approved = Boolean(package5);
      const isNounSpecific = isPackage5Approved || Object.hasOwn(GENERATED_EXAMPLE_OVERRIDES, overrideKey);
      const authored = package5 || GENERATED_EXAMPLE_OVERRIDES[overrideKey] || frame;
      const id = `${seedCardId(word)}-${shortCase}-${frame.key}`;
      const isApproved = isPackage5Approved || PACKAGE_3_APPROVED_IDS.has(id) || PACKAGE_4_APPROVED_IDS.has(id);
      return {
        id,
        version: CASE_EXAMPLE_VERSION,
        nounId: seedCardId(word),
        noun: word.noun,
        grammaticalCase,
        forms: Object.fromEntries(PRACTICED_CASES.map((caseName) => [caseName, word[caseName]])),
        number: word.number || "singular",
        determiner: "definite",
        semanticType: "general",
        before: authored.before,
        target,
        after: authored.after,
        displayTarget: authored.displayTarget || target,
        sentence: `${authored.before}${authored.displayTarget || target}${authored.after}`,
        translation: typeof authored.translation === "function" ? authored.translation(gloss) : authored.translation,
        trigger: authored.trigger,
        cefr: word.cefr,
        frequencyRank: word.frequencyRank,
        status: isApproved ? "verified" : "candidate",
        reviewer: isApproved ? (package5?.packageNumber === 6 ? PACKAGE_6_REVIEWER : isPackage5Approved ? PACKAGE_5_REVIEWER : PACKAGE_4_APPROVED_IDS.has(id) ? PACKAGE_4_REVIEWER : PACKAGE_3_REVIEWER) : null,
        reviewedAt: isApproved ? (package5?.packageNumber === 6 ? PACKAGE_6_REVIEWED_AT : isPackage5Approved ? PACKAGE_5_REVIEWED_AT : PACKAGE_4_APPROVED_IDS.has(id) ? PACKAGE_4_REVIEWED_AT : PACKAGE_3_REVIEWED_AT) : null,
        reviewNotes: isApproved
          ? `Approved by editorial review in Fälle-Prüfung package ${package5?.packageNumber || (PACKAGE_4_APPROVED_IDS.has(id) ? "4" : "3")}.`
          : isNounSpecific
            ? "Noun-specific candidate; editorial review pending."
            : "Shared boilerplate frame; noun-specific rewrite required before editorial review.",
      };
    });
  }));

export const CASE_EXAMPLE_CANDIDATES = applyDictionaryAudit([
  ...CORE_CASE_EXAMPLES,
  ...SUPPLEMENTAL_CASE_EXAMPLES,
  ...GENERATED_CASE_EXAMPLES,
]);

export function boilerplateCaseExamples(examples = CASE_EXAMPLE_CANDIDATES) {
  return examples.filter((example) =>
    example.reviewNotes === "Shared boilerplate frame; noun-specific rewrite required before editorial review."
  );
}

// All authored candidates reach learners. Editorial status remains attached to
// every record for future improvements, while explicitly rejected examples stay
// withheld. Stable IDs preserve existing schedules as candidates are revised.
export const CASE_EXAMPLES = CASE_EXAMPLE_CANDIDATES.filter(
  (example) => example.status !== "rejected"
);

const CEFR_ORDER = new Map(["A1", "A2", "B1", "B2", "C1", "C2"].map((level, index) => [level, index]));

export function caseRewriteBacklog(examples = CASE_EXAMPLE_CANDIDATES) {
  const byNoun = new Map();
  for (const example of boilerplateCaseExamples(examples)) {
    if (!byNoun.has(example.nounId)) {
      byNoun.set(example.nounId, {
        nounId: example.nounId,
        noun: example.noun,
        cefr: example.cefr,
        frequencyRank: example.frequencyRank,
        remainingExampleIds: [],
      });
    }
    byNoun.get(example.nounId).remainingExampleIds.push(example.id);
  }

  return [...byNoun.values()].sort((left, right) =>
    (CEFR_ORDER.get(left.cefr) ?? Number.MAX_SAFE_INTEGER)
      - (CEFR_ORDER.get(right.cefr) ?? Number.MAX_SAFE_INTEGER)
    || (left.frequencyRank ?? Number.MAX_SAFE_INTEGER)
      - (right.frequencyRank ?? Number.MAX_SAFE_INTEGER)
    || left.noun.localeCompare(right.noun, "de")
  );
}

export function examplesForNoun(nounId, { status } = {}) {
  return CASE_EXAMPLES.filter(
    (example) => example.nounId === nounId && (!status || example.status === status)
  );
}

export function verifiedExamplesForNoun(nounId) {
  return examplesForNoun(nounId, { status: "verified" });
}

export function validateCaseExamples(
  examples = CASE_EXAMPLE_CANDIDATES,
  words = loadSeed(),
  { requiredCases = PRACTICED_CASES, minExamplesPerCase = 2, minVerifiedPerCase = 0 } = {}
) {
  const errors = [];
  const ids = new Set();
  const wordsById = new Map(words.map((word) => [seedCardId(word), word]));
  const coverage = new Map();

  for (const example of examples) {
    const label = example.id || "example without id";
    if (!example.id || ids.has(example.id)) errors.push(`${label}: duplicate or missing id`);
    ids.add(example.id);

    const word = wordsById.get(example.nounId);
    if (!word) {
      errors.push(`${label}: unknown nounId`);
      continue;
    }
    if (!PRACTICED_CASES.includes(example.grammaticalCase)) {
      errors.push(`${label}: unsupported case ${example.grammaticalCase}`);
      continue;
    }
    if (example.target !== word[example.grammaticalCase]) {
      errors.push(`${label}: target does not match deck morphology`);
    }
    if (PRACTICED_CASES.some((caseName) => example.forms?.[caseName] !== word[caseName])) {
      errors.push(`${label}: declension options do not match deck morphology`);
    }
    if (example.sentence !== `${example.before}${example.displayTarget || example.target}${example.after}`) {
      errors.push(`${label}: sentence does not match its segments`);
    }
    if (typeof example.before !== "string" || typeof example.after !== "string" || !example.translation || !example.trigger) {
      errors.push(`${label}: incomplete learning metadata`);
    }
    if (!/[.!?]$/.test(example.sentence) || !/[.!?]$/.test(example.translation)) {
      errors.push(`${label}: sentence and translation need terminal punctuation`);
    }
    if (!example.semanticType || !["candidate", "verified", "rejected"].includes(example.status)) {
      errors.push(`${label}: invalid review metadata`);
    }
    if (example.status === "verified" && (!example.reviewer || !example.reviewedAt)) {
      errors.push(`${label}: verified example needs reviewer and reviewedAt`);
    }
    if (example.noun !== word.noun || example.cefr !== word.cefr) {
      errors.push(`${label}: duplicated noun metadata does not match the deck`);
    }
    if (example.version !== CASE_EXAMPLE_VERSION || example.number !== (word.number || "singular") || example.determiner !== "definite") {
      errors.push(`${label}: unsupported schema version or morphology scope`);
    }

    if (!coverage.has(example.nounId)) coverage.set(example.nounId, new Map());
    const nounCoverage = coverage.get(example.nounId);
    if (!nounCoverage.has(example.grammaticalCase)) nounCoverage.set(example.grammaticalCase, []);
    nounCoverage.get(example.grammaticalCase).push(example);
  }

  for (const word of words.filter((item) => item.casePracticeStatus !== "pending")) {
    const nounId = seedCardId(word);
    const nounCoverage = coverage.get(nounId) || new Map();
    for (const grammaticalCase of requiredCases) {
      const caseExamples = nounCoverage.get(grammaticalCase) || [];
      if (caseExamples.length < minExamplesPerCase) {
        errors.push(`${nounId}: needs ${minExamplesPerCase} ${grammaticalCase} example(s)`);
      }
      const verified = caseExamples.filter((example) => example.status === "verified").length;
      if (verified < minVerifiedPerCase) {
        errors.push(`${nounId}: needs ${minVerifiedPerCase} verified ${grammaticalCase} example(s)`);
      }
    }
  }

  return errors;
}

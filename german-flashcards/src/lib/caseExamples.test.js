import test from "node:test";
import assert from "node:assert/strict";
import {
  CASE_EXAMPLES,
  CASE_EXAMPLE_CANDIDATES,
  CASE_EXAMPLE_VERSION,
  PRACTICED_CASES,
  boilerplateCaseExamples,
  caseRewriteBacklog,
  examplesForNoun,
  validateCaseExamples,
  verifiedExamplesForNoun,
} from "./caseExamples.js";

test("case example library covers every noun with two examples per practiced case", () => {
  const nounIds = new Set(CASE_EXAMPLE_CANDIDATES.map((example) => example.nounId));
  assert.equal(nounIds.size, 1168);
  assert.equal(CASE_EXAMPLE_CANDIDATES.length, 7028);
  assert.equal(CASE_EXAMPLES.length, 7009);
  assert.deepEqual(validateCaseExamples(CASE_EXAMPLES), []);

  for (const nounId of nounIds) {
    assert.deepEqual(
      [...new Set(CASE_EXAMPLE_CANDIDATES.filter((example) => example.nounId === nounId).map((example) => example.grammaticalCase))],
      PRACTICED_CASES
    );
  }

  const zeitId = CASE_EXAMPLE_CANDIDATES.find((example) => example.noun === "Zeit").nounId;
  assert.equal(
    CASE_EXAMPLE_CANDIDATES.filter((example) => example.nounId === zeitId && example.grammaticalCase === "nominative").length,
    3
  );
});

test("new Artikel nouns stay out of Fälle until content review", async () => {
  const { loadSeed, seedCardId } = await import("./deck.js");
  const { ADDITIONAL_SENSE_WORDS } = await import("./multiArticleSenses.js");
  const pending = loadSeed().filter((word) => word.casePracticeStatus === "pending");
  const caseIds = new Set(CASE_EXAMPLES.map((example) => example.nounId));
  assert.equal(pending.length, 333 + ADDITIONAL_SENSE_WORDS.length);
  assert.ok(pending.every((word) => !caseIds.has(seedCardId(word))));
});

test("case examples match deck morphology and the public content schema", () => {
  assert.deepEqual(validateCaseExamples(), []);
  assert.ok(CASE_EXAMPLE_CANDIDATES.every((example) => example.version === CASE_EXAMPLE_VERSION));
  assert.ok(CASE_EXAMPLE_CANDIDATES.every((example) => ["candidate", "verified", "rejected"].includes(example.status)));
  assert.ok(CASE_EXAMPLE_CANDIDATES.every((example) =>
    PRACTICED_CASES.every((caseName) => typeof example.forms[caseName] === "string")
  ));
  assert.ok(CASE_EXAMPLE_CANDIDATES.every((example) =>
    example.status === "candidate" ? example.reviewer === null : typeof example.reviewer === "string"
  ));
  assert.equal(new Set(CASE_EXAMPLE_CANDIDATES.map((example) => example.id)).size, CASE_EXAMPLE_CANDIDATES.length);
  assert.deepEqual(verifiedExamplesForNoun(CASE_EXAMPLES[0].nounId), []);
});

test("package 2 approvals and removals carry auditable editorial status", () => {
  const approvedSentences = new Set([
    "Wir sprechen über die Bitte.",
    "Wir sprechen über den Tag.",
    "Wir beschäftigen uns mit der Uhr.",
    "Wir sprechen über die Uhr.",
    "Wir sprechen über den Weg.",
    "Wir beschäftigen uns mit der Frau.",
    "Wir sprechen über die Frau.",
  ]);
  const approved = CASE_EXAMPLE_CANDIDATES.filter((example) => approvedSentences.has(example.sentence));
  assert.equal(approved.length, 7);
  assert.ok(approved.every((example) => example.status === "verified"));
  assert.ok(approved.every((example) => CASE_EXAMPLES.some((published) => published.id === example.id)));

  const removed = CASE_EXAMPLE_CANDIDATES.filter((example) =>
    example.sentence.startsWith("Heute steht ") && example.sentence.endsWith(" im Mittelpunkt.")
  );
  assert.ok(removed.length > 0);
  assert.ok(removed.every((example) => example.status === "rejected"));
  assert.ok(removed.every((example) => !CASE_EXAMPLES.some((published) => published.id === example.id)));
  assert.ok(removed.every((example) => !caseRewriteBacklog().some((noun) => noun.remainingExampleIds.includes(example.id))));
});

test("package 3 approvals are published", () => {
  const approvedSentences = new Set([
    "Wir sprechen über die Stadt.",
    "Wir sprechen über das Recht.",
    "Wir beschäftigen uns mit dem Geld.",
    "Wir sprechen über das Geld.",
    "Wir beschäftigen uns mit dem Teil.",
    "Wir sprechen über den Teil.",
    "Wir beschäftigen uns mit der Frage.",
    "Wir sprechen über die Frage.",
    "Wir beschäftigen uns mit der Arbeit.",
    "Wir sprechen über die Arbeit.",
    "Wir beschäftigen uns mit dem Paar.",
    "Wir sprechen über das Paar.",
    "Wir beschäftigen uns mit dem Land.",
    "Wir sprechen über das Land.",
    "Hier ist die Geschichte.",
  ]);
  const approved = CASE_EXAMPLE_CANDIDATES.filter((example) => approvedSentences.has(example.sentence));
  assert.equal(approved.length, 15);
  assert.ok(approved.every((example) => example.status === "verified"));
  assert.ok(approved.every((example) => CASE_EXAMPLES.some((published) => published.id === example.id)));

});

test("package 4 keeps rewrite metadata while the release-all policy publishes candidates", () => {
  const approvedIds = new Set([
    "seed-v3-Recht%3A%3Aright%20%2F%20law-dat-supplement-01",
    "seed-v2-Seite%3A%3Aside%20%2F%20page-dat-supplement-01",
    "seed-v2-Seite%3A%3Aside%20%2F%20page-acc-supplement-01",
    "seed-v2-Liebe%3A%3Alove-dat-supplement-01",
    "seed-v2-Liebe%3A%3Alove-acc-supplement-01",
  ]);
  const approved = CASE_EXAMPLE_CANDIDATES.filter((example) => approvedIds.has(example.id));
  assert.equal(approved.length, approvedIds.size);
  assert.ok(approved.every((example) => example.status === "verified"));
  assert.ok(approved.every((example) => example.reviewer === "geoffrey-email-package-4"));
  assert.ok(approved.every((example) => CASE_EXAMPLES.some((published) => published.id === example.id)));

  const requestedRewrites = CASE_EXAMPLE_CANDIDATES.filter((example) =>
    example.sentence.startsWith("Dort steht ")
    || example.sentence.startsWith("Wir betrachten ")
  );
  assert.ok(requestedRewrites.length > 0);
  assert.ok(requestedRewrites.every((example) => example.status === "candidate"));
  assert.ok(requestedRewrites.every((example) => CASE_EXAMPLES.some((published) => published.id === example.id)));
});

test("noun-specific candidates replace semantically invalid generated frames", () => {
  const expected = [
    ["Zeit", "nominative", "supplement-01", "Beim Warten vergeht die Zeit nur langsam.", "Time passes slowly while waiting."],
    ["Zeit", "dative", "supplement-01", "Mit der Zeit wird vieles leichter.", "Many things become easier with time."],
    ["Zeit", "accusative", "supplement-01", "Beim Lesen vergesse ich oft die Zeit.", "I often lose track of time while reading."],
    ["Jahr", "nominative", "supplement-01", "Für unsere Familie war das Jahr voller Veränderungen.", "The year was full of changes for our family."],
    ["Jahr", "dative", "supplement-01", "Seit dem Jahr 2020 arbeitet er von zu Hause.", "He has worked from home since 2020."],
    ["Jahr", "accusative", "supplement-01", "Niemand wird das Jahr 2020 vergessen.", "No one will forget the year 2020."],
    ["Mann", "nominative", "supplement-01", "Vor dem Bahnhof wartet der Mann mit einem roten Koffer.", "The man is waiting in front of the train station with a red suitcase."],
    ["Mann", "dative", "supplement-01", "Die Ärztin erklärt dem Mann die Behandlung.", "The doctor explains the treatment to the man."],
    ["Mann", "accusative", "supplement-01", "Die Polizei befragt den Mann.", "The police question the man."],
    ["Bitte", "nominative", "supplement-01", "Am Ende des Briefes steht die Bitte um eine schnelle Antwort.", "The letter ends with a request for a quick reply."],
    ["Dank", "dative", "generated-01", "Mit dem Dank endet ihre Rede.", "Her speech ends with an expression of gratitude."],
    ["Abend", "accusative", "generated-02", "Wir genießen den Abend.", "We enjoy the evening."],
    ["Straße", "dative", "generated-02", "Wir folgen der Straße bis zum Bahnhof.", "We follow the street to the train station."],
    ["Glück", "accusative", "generated-01", "Das Gedicht beschreibt das Glück.", "The poem describes happiness."],
    ["Uhr", "nominative", "supplement-01", "An der Wand hängt die Uhr.", "The clock hangs on the wall."],
    ["Recht", "nominative", "supplement-01", "Vor Gericht gilt das Recht für alle.", "In court, the law applies to everyone."],
    ["Kopf", "nominative", "generated-02", "Seit gestern tut ihm der Kopf weh.", "His head has hurt since yesterday."],
    ["Frage", "nominative", "supplement-01", "Im Gespräch taucht die Frage erneut auf.", "The question comes up again in the conversation."],
    ["Seite", "nominative", "supplement-01", "Im Buch fehlt die Seite.", "The page is missing from the book."],
    ["Morgen", "dative", "generated-02", "Seit dem Morgen regnet es.", "It has been raining since the morning."],
    ["Dank", "dative", "generated-02", "Mit dem Dank beendet sie ihre Rede.", "She ends her speech with an expression of gratitude."],
    ["Ende", "accusative", "supplement-01", "Niemand erwartet das Ende.", "No one expects the end."],
    ["Beispiel", "accusative", "generated-02", "Der Lehrer erklärt das Beispiel.", "The teacher explains the example."],
    ["Nacht", "nominative", "generated-01", "In wenigen Minuten beginnt die Nacht.", "Night begins in a few minutes."],
    ["Hilfe", "nominative", "generated-01", "Zum Glück kommt die Hilfe rechtzeitig.", "Fortunately, help arrives on time."],
    ["Hilfe", "nominative", "generated-02", "Nach dem Unfall trifft die Hilfe schnell ein.", "Help arrives quickly after the accident."],
    ["Wort", "nominative", "generated-02", "In diesem Satz fehlt das Wort.", "The word is missing from this sentence."],
    ["Laut", "accusative", "generated-01", "Das Mikrofon verstärkt den Laut.", "The microphone amplifies the sound."],
    ["Laut", "accusative", "generated-02", "Das Kind wiederholt den Laut.", "The child repeats the sound."],
    ["Richtung", "accusative", "generated-01", "Der Kompass zeigt die Richtung.", "The compass shows the direction."],
    ["Richtung", "accusative", "generated-02", "Wir ändern die Richtung.", "We change direction."],
    ["Spaß", "accusative", "generated-02", "Niemand versteht den Spaß.", "No one understands the joke."],
    ["Stelle", "dative", "generated-02", "An der Stelle beginnt der Weg.", "The path begins at that spot."],
    ["Mitte", "nominative", "generated-01", "Auf dem Plan ist die Mitte des Tisches markiert.", "The center of the table is marked on the plan."],
    ["Mitte", "nominative", "generated-02", "Genau zwischen den beiden Punkten liegt die Mitte.", "The center lies exactly between the two points."],
    ["Mitte", "dative", "generated-01", "In der Mitte des Raumes steht ein Tisch.", "A table stands in the middle of the room."],
    ["Mitte", "dative", "generated-02", "Von der Mitte aus sieht man beide Eingänge.", "From the middle, you can see both entrances."],
    ["Mitte", "accusative", "generated-01", "Der Pfeil trifft die Mitte der Zielscheibe.", "The arrow hits the center of the target."],
    ["Mitte", "accusative", "generated-02", "Bitte markieren Sie die Mitte des Kreises.", "Please mark the center of the circle."],
    ["Titel", "nominative", "generated-01", "Oben auf der ersten Seite steht der Titel.", "The title appears at the top of the first page."],
    ["Titel", "nominative", "generated-02", "Schon vor dem Lesen verrät der Titel viel über den Inhalt.", "The title already reveals a lot about the content."],
    ["Titel", "dative", "generated-01", "Unter dem Titel steht der Name der Autorin.", "The author's name appears beneath the title."],
    ["Titel", "dative", "generated-02", "Nach dem Titel beginnt das erste Kapitel.", "The first chapter begins after the title."],
    ["Titel", "accusative", "generated-01", "Die Autorin ändert den Titel ihres Romans.", "The author changes the title of her novel."],
    ["Titel", "accusative", "generated-02", "Bitte schreiben Sie den Titel auf das Formular.", "Please write the title on the form."],
  ];

  for (const [noun, grammaticalCase, idSuffix, sentence, translation] of expected) {
    const candidate = CASE_EXAMPLE_CANDIDATES.find((example) =>
      example.noun === noun && example.grammaticalCase === grammaticalCase && example.id.endsWith(idSuffix)
    );
    assert.deepEqual([candidate.sentence, candidate.translation], [sentence, translation]);
  }
});

test("semantic audit distinguishes shared boilerplate from noun-specific candidates", () => {
  const boilerplate = boilerplateCaseExamples();
  assert.ok(boilerplate.length > 0);
  assert.ok(boilerplate.every((example) => !["Mitte", "Titel"].includes(example.noun)));
  assert.ok(boilerplate.every((example) => example.reviewNotes.includes("noun-specific rewrite required")));
});

test("package 5 publishes all 60 email-approved examples with an audit trail", () => {
  const reviewed = CASE_EXAMPLE_CANDIDATES.filter(
    (example) => example.reviewer === "geoffrey-email-package-5"
  );
  assert.equal(reviewed.length, 60);
  assert.ok(reviewed.every((example) => example.status === "verified"));
  assert.ok(reviewed.every((example) => example.reviewedAt));
  const publishedIds = new Set(CASE_EXAMPLES.map((example) => example.id));
  assert.ok(reviewed.every((example) => publishedIds.has(example.id)));
});

test("package 6 publishes all 120 email-approved examples with an audit trail", () => {
  const reviewed = CASE_EXAMPLE_CANDIDATES.filter(
    (example) => example.reviewer === "geoffrey-email-package-6"
  );
  const revised = CASE_EXAMPLES.filter(
    (example) => example.previousReview?.reviewer === "geoffrey-email-package-6"
  );
  assert.equal(reviewed.length + revised.length, 120);
  assert.equal(revised.length, 1);
  assert.equal(revised[0].status, "candidate");
  assert.match(revised[0].previousReview.sentence, /glauben/);
  assert.match(revised[0].sentence, /trauen/);
  assert.ok(reviewed.every((example) => example.status === "verified"));
  assert.ok(reviewed.every((example) => example.reviewedAt));
  const publishedIds = new Set(CASE_EXAMPLES.map((example) => example.id));
  assert.ok(reviewed.every((example) => publishedIds.has(example.id)));
});

test("learner queue releases unreviewed shared frames and rewrite backlog follows CEFR then frequency", () => {
  const boilerplateIds = new Set(boilerplateCaseExamples().map((example) => example.id));
  assert.ok(CASE_EXAMPLES.length < CASE_EXAMPLE_CANDIDATES.length);
  assert.ok(boilerplateIds.size > 0);
  assert.ok([...boilerplateIds].every((id) => CASE_EXAMPLES.some((example) => example.id === id)));
  assert.ok(CASE_EXAMPLES.every((example) => example.status !== "rejected"));

  const backlog = caseRewriteBacklog();
  assert.ok(backlog.length > 0);
  for (let index = 1; index < backlog.length; index += 1) {
    const previous = backlog[index - 1];
    const current = backlog[index];
    const previousCefr = ["A1", "A2", "B1", "B2", "C1", "C2"].indexOf(previous.cefr);
    const currentCefr = ["A1", "A2", "B1", "B2", "C1", "C2"].indexOf(current.cefr);
    assert.ok(previousCefr < currentCefr || (previousCefr === currentCefr && previous.frequencyRank <= current.frequencyRank));
  }
});

test("validator rejects a target that disagrees with deck morphology", () => {
  const invalid = CASE_EXAMPLE_CANDIDATES.map((example, index) =>
    index === 0 ? { ...example, target: "dem falschen Wort" } : example
  );
  assert.match(validateCaseExamples(invalid)[0], /target does not match deck morphology/);
});

test("validator rejects declension choices that disagree with deck morphology", () => {
  const invalid = CASE_EXAMPLE_CANDIDATES.map((example, index) =>
    index === 0
      ? { ...example, forms: { ...example.forms, dative: "der falschen Form" } }
      : example
  );
  assert.ok(validateCaseExamples(invalid).some((error) => /declension options do not match deck morphology/.test(error)));
});

test("validator rejects missing case coverage without relying on pilot totals", () => {
  const nounId = CASE_EXAMPLE_CANDIDATES[0].nounId;
  const incomplete = CASE_EXAMPLE_CANDIDATES.filter(
    (example) => !(example.nounId === nounId && example.grammaticalCase === "dative")
  );
  assert.ok(validateCaseExamples(incomplete).some((error) => /needs 2 dative example/.test(error)));
});

test("optional editorial validation can require reviewed examples", () => {
  const errors = validateCaseExamples(CASE_EXAMPLE_CANDIDATES, undefined, { minVerifiedPerCase: 1 });
  assert.ok(errors.some((error) => /needs 1 verified nominative example/.test(error)));

  const reviewed = CASE_EXAMPLE_CANDIDATES.map((example) => ({
    ...example,
    status: "verified",
    reviewer: "reviewer-id",
    reviewedAt: "2026-07-15T00:00:00.000Z",
  }));
  assert.deepEqual(validateCaseExamples(reviewed, undefined, { minVerifiedPerCase: 1 }), []);
});

test("verified status requires an auditable reviewer and timestamp", () => {
  const invalid = CASE_EXAMPLE_CANDIDATES.map((example, index) =>
    index === 0 ? { ...example, status: "verified" } : example
  );
  assert.ok(validateCaseExamples(invalid).some((error) => /needs reviewer and reviewedAt/.test(error)));
});

test("high-frequency A1 rewrites keep existing card IDs and candidate review status", () => {
  const batches = [
    ["seed-v2-Internet%3A%3Ainternet", ["nom-02", "dat-01", "dat-02", "acc-01", "acc-02"]],
    ["seed-v3-Richtung%3A%3Adirection", ["nom-01", "nom-02", "dat-01", "dat-02"]],
    ["seed-v2-Buch%3A%3Abook", ["nom-01", "nom-02", "dat-01", "dat-02", "acc-01", "acc-02"]],
  ];
  const backlogIds = new Set(caseRewriteBacklog().flatMap((entry) => entry.remainingExampleIds));
  const patched = [];
  for (const [prefix, slots] of batches) {
    for (const slot of slots) {
      const [caseName, sequence] = slot.split("-");
      const id = `${prefix}-${caseName}-generated-${sequence}`;
      const example = CASE_EXAMPLES.find((record) => record.id === id);
      assert.ok(example, id);
      assert.equal(example.cefr, "A1");
      assert.equal(example.status, "candidate");
      assert.equal(example.reviewer, null);
      assert.equal(example.reviewedAt, null);
      assert.equal(example.reviewNotes, "Noun-specific candidate; editorial review pending.");
      assert.ok(!backlogIds.has(id), id);
      patched.push(example);
    }
  }
  assert.equal(new Set(patched.map((example) => example.sentence)).size, 15);
  assert.equal(new Set(patched.map((example) => example.translation)).size, 15);
});


test("the six Spaghetti examples use German plural morphology and keep their review IDs", () => {
  const items = CASE_EXAMPLES.filter((example) => example.noun === "Spaghetti");
  assert.equal(items.length, 6);
  for (const [grammaticalCase, code, target] of [
    ["nominative", "nom", "die Spaghetti"],
    ["dative", "dat", "den Spaghetti"],
    ["accusative", "acc", "die Spaghetti"],
  ]) {
    const matching = items.filter((item) => item.grammaticalCase === grammaticalCase);
    assert.deepEqual(matching.map(({ id }) => id), ["01", "02"].map((n) =>
      `seed-v3-Spaghetti%3A%3Aspaghetti-${code}-generated-${n}`));
    for (const item of matching) {
      assert.equal(item.number, "plural");
      assert.equal(item.target, target);
      assert.match(item.translation, /spaghetti/);
    }
  }
});

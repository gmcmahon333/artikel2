import test from "node:test";
import assert from "node:assert/strict";
import { articlePresentation } from "./articlePresentation.js";
import { loadSeed, seedAdditionsFor, seedCardId } from "./deck.js";
import { CASE_EXAMPLES, CASE_EXAMPLE_CANDIDATES } from "./caseExamples.js";
import { GOVERNED_EXAMPLES } from "./governedExamples.js";

const deck = loadSeed().map((word) => ({ ...word, id: seedCardId(word) }));
const words = new Map(deck.filter((word) => word.seedVersion <= 4).map((word) => [word.noun, word]));

test("audit corrects noun senses without replacing their existing IDs", () => {
  for (const [noun, gloss, gender, dat, plural, id] of [
    ["Steuer", "tax", "die", "der Steuer", "Steuern", "seed-v3-Steuer%3A%3Atax"],
    ["Leiter", "leader / person in charge", "der", "dem Leiter", "Leiter", "seed-v3-Leiter%3A%3Aladder%20%2F%20leader"],
    ["Viertel", "quarter / neighborhood", "das", "dem Viertel", "Viertel", "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood"],
    ["Gehalt", "salary", "das", "dem Gehalt", "Gehälter", "seed-v3-Gehalt%3A%3Asalary"],
    ["Bitte", "request / plea", "die", "der Bitte", "Bitten", "seed-v3-Bitte%3A%3Arequest%20%2F%20please"],
  ]) {
    const word = words.get(noun);
    assert.deepEqual([word.en, word.gender, word.dative, word.plural, word.id], [gloss, gender, dat, plural, id]);
    const examples = CASE_EXAMPLES.filter(({ nounId }) => nounId === id);
    assert.equal(examples.length, 6);
    assert.ok(examples.every((x) => x.target === word[x.grammaticalCase]));
    if (noun === "Leiter") assert.ok(examples.every((x) => !/ladder/i.test(x.translation)));
  }
});

test("sense and person cues use stable IDs and do not mistake grammar for a person's gender", () => {
  const presentation = (noun) => articlePresentation(words.get(noun));
  assert.equal(presentation("Steuer").visual.icon, "receipt");
  assert.equal(presentation("Leiter").visual.icon, "leader");
  assert.equal(presentation("Beamter").definiteNoun, "Beamte");
  assert.equal(presentation("Beamter").genderHint, "male");
  assert.equal(presentation("Bekannte").genderHint, "female");
  assert.equal(presentation("Partnerin").genderHint, null);
  assert.equal(presentation("Person").genderHint, null);
  assert.equal(articlePresentation({ ...words.get("Steuer"), id: "custom" }).visual, null);
});

test("audit restores second published examples without reviving rejections or duplicates", () => {
  const rejected = CASE_EXAMPLE_CANDIDATES.filter((x) => x.status === "rejected");
  const live = new Set(CASE_EXAMPLES.map((x) => x.id));
  assert.equal(rejected.length, 19);
  for (const row of rejected) {
    assert.ok(!live.has(row.id));
    assert.ok(live.has(`${row.id}-audit-01`));
  }
  const key = (x) => `${x.nounId}|${x.grammaticalCase}|${x.sentence}`;
  const caseSentences = new Set(CASE_EXAMPLES.map(key));
  assert.equal(caseSentences.size, CASE_EXAMPLES.length);
  assert.ok(GOVERNED_EXAMPLES.every((x) => !caseSentences.has(key(x))));
});

test("both Viertel senses are distinct cards; an existing deck installs only the music sense", () => {
  const pair = deck.filter((word) => word.noun === "Viertel");
  assert.deepEqual(pair.map((word) => [word.id, word.gender, articlePresentation(word).visual.icon]), [
    ["seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood", "das", "district"],
    ["seed-v5-Viertel%3A%3Amusic", "die", "quarter-note"],
  ]);
  const [district, music] = pair;
  assert.equal(music.en, "quarter note (music)");
  assert.equal(articlePresentation(music).definiteNoun, "Viertel");
  assert.match(articlePresentation(music).note, /das Viertel/);
  const cases = CASE_EXAMPLES.filter((example) => example.noun === "Viertel");
  assert.equal(cases.length, 6);
  assert.ok(cases.every((example) => example.nounId === district.id));
  assert.deepEqual(seedAdditionsFor(deck.filter((word) => word.id !== music.id)).map(seedCardId), [music.id]);
  assert.deepEqual(seedAdditionsFor(deck), []);
});

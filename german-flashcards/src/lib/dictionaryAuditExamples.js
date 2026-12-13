// December 2026 dictionary audit. Stable IDs retain learner schedules.
const REVISIONS = {
  "seed-v3-Steuer%3A%3Atax-nom-generated-01": ["Im Januar steigt {target} auf Benzin.", "The tax on gasoline goes up in January.", "subject"],
  "seed-v3-Steuer%3A%3Atax-nom-generated-02": ["Für kleine Betriebe fällt {target} nächstes Jahr weg.", "Small businesses will no longer have to pay the tax next year.", "subject"],
  "seed-v3-Steuer%3A%3Atax-dat-generated-01": ["Bei {target} auf Benzin gelten neue Regeln.", "New rules apply to the tax on gasoline.", "bei + dative"],
  "seed-v3-Steuer%3A%3Atax-dat-generated-02": ["Mit {target} auf Zucker will die Stadt den Verbrauch senken.", "The city aims to reduce consumption with the tax on sugar.", "mit + dative"],
  "seed-v3-Steuer%3A%3Atax-acc-generated-01": ["Viele Haushalte zahlen {target} in Raten.", "Many households pay the tax in installments.", "direct object"],
  "seed-v3-Steuer%3A%3Atax-acc-generated-02": ["Das Parlament senkt {target} auf Strom.", "Parliament lowers the tax on electricity.", "direct object"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-nom-generated-01": ["Heute eröffnet {target} die Sitzung.", "Today the person in charge opens the meeting.", "subject"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-nom-generated-02": ["Jeden Montag verteilt {target} die Aufgaben.", "Every Monday the leader assigns the tasks.", "subject"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-dat-generated-01": ["Das Team bespricht den Plan mit {target}.", "The team discusses the plan with its leader.", "mit + dative"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-dat-generated-02": ["Die Mitarbeiterin schickt {target} den Bericht.", "The employee sends the report to the person in charge.", "recipient"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-acc-generated-01": ["Die Gruppe wählt {target} für das nächste Jahr.", "The group elects its leader for the coming year.", "direct object"],
  "seed-v3-Leiter%3A%3Aladder%20%2F%20leader-acc-generated-02": ["Vor der Veranstaltung stellt die Moderatorin {target} vor.", "Before the event, the host introduces the person in charge.", "direct object"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-nom-generated-01": ["Nachts ist {target} rund um den Bahnhof sehr ruhig.", "At night the neighborhood around the station is very quiet.", "subject"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-nom-generated-02": ["Seit Jahren wächst {target} am Fluss.", "The neighborhood by the river has been growing for years.", "subject"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-dat-generated-01": ["In {target} gibt es einen Markt unter freiem Himmel.", "There is an open-air market in the neighborhood.", "in + dative (location)"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-dat-generated-02": ["Aus {target} am Fluss ziehen viele Familien weg.", "Many families are moving away from the riverside neighborhood.", "aus + dative"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-acc-generated-01": ["Am Sonntag erkunden wir {target} zu Fuß.", "On Sunday we’ll explore the neighborhood on foot.", "direct object"],
  "seed-v3-Viertel%3A%3Aquarter%20%2F%20neighborhood-acc-generated-02": ["Die neue Buslinie verbindet {target} mit dem Bahnhof.", "The new bus line connects the neighborhood to the train station.", "direct object"],
  "seed-v3-Gehalt%3A%3Asalary-nom-generated-01": ["Am Monatsende kommt {target} auf ihr Konto.", "Her salary is deposited into her account at the end of the month.", "subject"],
  "seed-v3-Gehalt%3A%3Asalary-nom-generated-02": ["Ab Juli steigt {target} um fünf Prozent.", "The salary increases by five percent starting in July.", "subject"],
  "seed-v3-Gehalt%3A%3Asalary-dat-generated-01": ["Mit {target} allein kann er die Miete kaum bezahlen.", "He can barely pay the rent on his salary alone.", "mit + dative"],
  "seed-v3-Gehalt%3A%3Asalary-dat-generated-02": ["Von {target} legt sie jeden Monat etwas zur Seite.", "She sets aside some of her salary every month.", "von + dative"],
  "seed-v3-Gehalt%3A%3Asalary-acc-generated-01": ["Die Firma überweist {target} jeden Monat pünktlich.", "The company transfers the salary on time every month.", "direct object"],
  "seed-v3-Gehalt%3A%3Asalary-acc-generated-02": ["Im Bewerbungsgespräch sprach niemand über {target}.", "Nobody talked about the salary during the job interview.", "über + accusative"],
  "seed-v3-Hardware%3A%3Ahardware-nom-generated-01": ["Im Laden liegen {target} in beschrifteten Schubladen.", "In the shop, the metal hardware is kept in labeled drawers.", "subject"],
  "seed-v3-Hardware%3A%3Ahardware-nom-generated-02": ["Auf der Ladefläche sind {target} in kleinen Kisten verstaut.", "The metal hardware is packed into small crates in the truck bed.", "subject"],
  "seed-v3-Hardware%3A%3Ahardware-dat-generated-01": ["Der Händler verdient sein Geld mit {target}.", "The merchant makes a living selling metal hardware.", "mit + dative"],
  "seed-v3-Hardware%3A%3Ahardware-dat-generated-02": ["In der Kiste mit {target} liegen auch ein paar Schrauben.", "There are also a few screws in the box of metal hardware.", "mit + dative"],
  "seed-v3-Hardware%3A%3Ahardware-acc-generated-01": ["Vor dem Einräumen zählt sie {target}.", "She counts the pieces of metal hardware before putting them away.", "direct object"],
  "seed-v3-Hardware%3A%3Ahardware-acc-generated-02": ["Wegen des Regens bringt der Händler {target} ins Trockene.", "Because of the rain, the merchant moves the metal hardware somewhere dry.", "direct object"],
  "seed-v3-Software%3A%3Asoftware-nom-generated-01": ["Nach dem Update starten {target} deutlich schneller.", "After the update, the computer programs start much faster.", "subject"],
  "seed-v3-Software%3A%3Asoftware-nom-generated-02": ["Auf älteren Geräten laufen {target} nicht mehr zuverlässig.", "The computer programs no longer run reliably on older devices.", "subject"],
  "seed-v3-Software%3A%3Asoftware-dat-generated-01": ["Mit {target} wertet das Labor die Messdaten aus.", "The lab analyzes the measurements using the computer programs.", "mit + dative"],
  "seed-v3-Software%3A%3Asoftware-dat-generated-02": ["Bei {target} fehlt die Anleitung zur Installation.", "The computer programs are missing their installation instructions.", "bei + dative"],
  "seed-v3-Software%3A%3Asoftware-acc-generated-01": ["Am Montag testet die IT-Abteilung {target} auf neuen Geräten.", "On Monday the IT department tests the computer programs on new devices.", "direct object"],
  "seed-v3-Software%3A%3Asoftware-acc-generated-02": ["Nach dem Kurs löscht sie {target} vom Laptop.", "After the course, she deletes the computer programs from her laptop.", "direct object"],
  "seed-v2-Gl%C3%BCck%3A%3Aluck%20%2F%20happiness-dat-generated-02": ["Sie konnte {target} kaum trauen.", "She could hardly believe her good fortune.", "trauen + dative"],
  "seed-v2-Problem%3A%3Aproblem-dat-generated-01": ["Bei {target} kann uns die Technikerin helfen.", "The technician can help us with the problem.", "bei + dative"],
  "seed-v2-Zeit%3A%3Atime-dat-01": ["In {target} zwischen den Terminen beantwortet sie E-Mails.", "She answers emails in the time between appointments.", "in + dative (time)"],
  "seed-v3-Uhr%3A%3Awatch%20%2F%20clock-nom-01": ["Seit gestern geht {target} fünf Minuten nach.", "The clock has been five minutes slow since yesterday.", "subject"],
  "seed-v2-Seite%3A%3Aside%20%2F%20page-nom-01": ["Im Heft ist {target} mit den Hausaufgaben eingerissen.", "The page with the homework in the notebook is torn.", "subject"],
  "seed-v2-Mann%3A%3Aman-acc-01": ["Die Polizei sucht {target} in der roten Jacke.", "The police are looking for the man in the red jacket.", "direct object"],
  "seed-v2-Weg%3A%3Away%20%2F%20path-acc-01": ["Der Regen hat {target} zum See überschwemmt.", "The rain flooded the path to the lake.", "direct object"],
  "seed-v2-Frau%3A%3Awoman-dat-01": ["Am Eingang zeigt der Junge {target} seine Eintrittskarte.", "At the entrance, the boy shows the woman his ticket.", "recipient"],
  "seed-v2-Stadt%3A%3Acity-acc-01": ["Bei Sonnenaufgang verlassen wir {target}.", "We leave the city at sunrise.", "direct object"],
  "seed-v3-Paar%3A%3Acouple%20%2F%20pair-dat-01": ["Nach der Trauung wirft man {target} Blumen zu.", "After the wedding ceremony, people toss flowers to the couple.", "recipient"],
  "seed-v2-Seite%3A%3Aside%20%2F%20page-acc-01": ["Das Kind knickt {target} um, um die Stelle wiederzufinden.", "The child folds the page over to find the spot again.", "direct object"],
};

const REJECTED_SLOT_REPLACEMENTS = {
  "seed-v3-Bitte%3A%3Arequest%20%2F%20please-dat-supplement-01": ["Mit {target} um einen Aufschub wandte sie sich ans Amt.", "She contacted the office to ask for an extension.", "mit + dative"],
  "seed-v2-Tag%3A%3Aday-nom-supplement-01": ["Nach der langen Reise beginnt {target} für uns erst mittags.", "After the long journey, our day doesn’t start until noon.", "subject"],
  "seed-v2-Tag%3A%3Aday-dat-supplement-01": ["Seit {target} der Eröffnung kommen viele Besucher.", "Many visitors have been coming since opening day.", "seit + dative"],
  "seed-v2-Weg%3A%3Away%20%2F%20path-nom-supplement-01": ["Hinter der Brücke wird {target} schmaler.", "The path gets narrower past the bridge.", "subject"],
  "seed-v2-Weg%3A%3Away%20%2F%20path-dat-supplement-01": ["Neben {target} wachsen wilde Erdbeeren.", "Wild strawberries grow beside the path.", "neben + dative (location)"],
  "seed-v2-Ende%3A%3Aend-nom-supplement-01": ["Nach zwei Stunden rückt {target} der Sitzung näher.", "After two hours, the meeting is drawing to a close.", "subject"],
  "seed-v2-Ende%3A%3Aend-dat-supplement-01": ["Nach {target} der Vorstellung fuhr kein Bus mehr.", "No bus was running after the show ended.", "nach + dative"],
  "seed-v2-Frau%3A%3Awoman-nom-supplement-01": ["Auf dem Bahnsteig winkt {target} ihrer Tochter.", "On the platform, the woman waves to her daughter.", "subject"],
  "seed-v2-Welt%3A%3Aworld-nom-supplement-01": ["Für das Kind wirkt {target} plötzlich viel größer.", "The world suddenly seems much bigger to the child.", "subject"],
  "seed-v2-Welt%3A%3Aworld-dat-supplement-01": ["Auf {target} werden Tausende Sprachen gesprochen.", "Thousands of languages are spoken around the world.", "auf + dative (location)"],
  "seed-v2-Welt%3A%3Aworld-acc-supplement-01": ["Das Internet hat {target} verändert.", "The internet has changed the world.", "direct object"],
  "seed-v2-Stadt%3A%3Acity-nom-supplement-01": ["Im Sommer liegt {target} oft unter einer Hitzeglocke.", "In summer a dome of heat often settles over the city.", "subject"],
  "seed-v2-Stadt%3A%3Acity-dat-supplement-01": ["Aus {target} fährt stündlich ein Zug in die Berge.", "A train leaves the city for the mountains every hour.", "aus + dative"],
  "seed-v2-Geld%3A%3Amoney-nom-supplement-01": ["Für die Reparatur reicht {target} nicht aus.", "There isn’t enough money for the repair.", "subject"],
  "seed-v2-Teil%3A%3Apart-nom-supplement-01": ["Auf der Karte fehlt {target} nördlich des Flusses.", "The part north of the river is missing from the map.", "subject"],
  "seed-v2-Arbeit%3A%3Awork-nom-supplement-01": ["Wegen des Regens ruht {target} auf der Baustelle.", "Work on the construction site has stopped because of the rain.", "subject"],
  "seed-v3-Paar%3A%3Acouple%20%2F%20pair-nom-supplement-01": ["Am Fenster sitzt {target} und teilt sich ein Stück Kuchen.", "The couple sits by the window sharing a slice of cake.", "subject"],
  "seed-v2-Liebe%3A%3Alove-nom-supplement-01": ["Trotz der Trennung bleibt {target} zu ihrer Familie bestehen.", "Despite the separation, her love for her family endures.", "subject"],
  "seed-v2-Land%3A%3Acountry-nom-supplement-01": ["Nach der Wahl steht {target} vor einem politischen Wandel.", "After the election, the country faces political change.", "subject"],
};

function withSentence(example, [template, translation, trigger]) {
  const [before, after] = template.split("{target}");
  const displayTarget = before ? example.target : example.target[0].toUpperCase() + example.target.slice(1);
  return {
    ...example, before, after, displayTarget, translation, trigger,
    sentence: `${before}${displayTarget}${after}`,
  };
}

export function applyDictionaryAudit(examples) {
  return examples.flatMap((example) => {
    const replacement = REJECTED_SLOT_REPLACEMENTS[example.id];
    if (replacement) {
      if (example.status !== "rejected") throw new Error(`Expected rejected source: ${example.id}`);
      return [example, withSentence({
        ...example,
        id: `${example.id}-audit-01`,
        status: "candidate",
        reviewer: null,
        reviewedAt: null,
        reviewNotes: `New example for public coverage; does not replace the rejected review record ${example.id}.`,
      }, replacement)];
    }
    const revision = REVISIONS[example.id];
    if (!revision) return [example];
    if (example.status === "rejected") throw new Error(`Cannot revise rejected content: ${example.id}`);
    const previousReview = example.status === "verified" ? {
      status: example.status, reviewer: example.reviewer, reviewedAt: example.reviewedAt,
      reviewNotes: example.reviewNotes, sentence: example.sentence, translation: example.translation,
    } : undefined;
    return [withSentence({
      ...example,
      status: "candidate",
      reviewer: null,
      reviewedAt: null,
      reviewNotes: "Dictionary audit correction; editorial review pending.",
      ...(previousReview ? { previousReview } : {}),
    }, revision)];
  });
}

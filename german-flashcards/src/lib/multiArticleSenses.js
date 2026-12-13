// Reviewed article-sensitive contrasts of the starting deck. Same-meaning
// regional gender variants do not create more cards. Each alternate has a
// stable sense key and a source; grammar practice is intentionally unchanged.
const ADDITIONAL_GROUPS = [
  ["Steuer::tax", [
    {"noun": "Steuer", "idKey": "Steuer::steering", "gender": "das", "en": "steering wheel / helm", "icon": "wheel", "description": "Ein Lenkrad mit drei Speichen", "source": "https://www.duden.de/rechtschreibung/Steuer_Lenkung", "cefr": "A2", "variants": []},
  ]],
  ["Leiter::ladder / leader", [
    {"noun": "Leiter", "idKey": "Leiter::ladder", "gender": "die", "en": "ladder", "icon": "ladder", "description": "Zwei Holme mit Sprossen", "source": "https://www.duden.de/rechtschreibung/Leiter_Geraet", "cefr": "A2", "variants": []},
  ]],
  ["Gehalt::salary", [
    {"noun": "Gehalt", "idKey": "Gehalt::content", "gender": "der", "en": "content / proportion of a substance", "icon": "beaker", "description": "Ein Messgefäß mit Flüssigkeit", "source": "https://www.duden.de/rechtschreibung/Gehalt_Substanz", "cefr": "B2", "variants": []},
  ]],
  ["Teil::part", [
    {"noun": "Teil", "idKey": "Teil::component", "gender": "das", "en": "separate item / component", "icon": "gear", "description": "Ein einzelnes Zahnrad", "source": "https://www.duden.de/rechtschreibung/Teil", "cefr": "A2", "variants": []},
  ]],
  ["Junge::boy", [
    {"noun": "Junge", "idKey": "Junge::animal", "gender": "das", "en": "young animal", "icon": "paw", "description": "Ein kleiner Pfotenabdruck", "source": "https://www.duden.de/rechtschreibung/Junges", "cefr": "A2", "variants": []},
  ]],
  ["Weizen::wheat", [
    {"noun": "Weizen", "idKey": "Weizen::beer", "gender": "das", "en": "wheat beer", "icon": "beer", "description": "Ein Glas mit Schaumkrone", "source": "https://www.duden.de/rechtschreibung/Weizen_Bier", "cefr": "B1", "variants": []},
  ]],
  ["Flur::hallway", [
    {"noun": "Flur", "idKey": "Flur::fields", "gender": "die", "en": "open countryside / farmland", "icon": "field", "description": "Gezogene Furchen unter einem Hügel", "source": "https://www.duden.de/rechtschreibung/Flur_Land", "cefr": "B2", "variants": []},
  ]],
  ["Tor::gate / goal", [
    {"noun": "Tor", "idKey": "Tor::fool", "gender": "der", "en": "fool (literary)", "icon": "jester", "description": "Eine Narrenkappe mit zwei Schellen", "source": "https://www.duden.de/rechtschreibung/Tor_Dummkopf", "cefr": "C1", "variants": []},
  ]],
  ["BH::bra", [
    {"noun": "BH", "idKey": "BH::district-authority", "gender": "die", "en": "district administrative authority (Austrian abbreviation)", "icon": "civic", "description": "Ein Amtsgebäude mit Säulen", "source": "https://www.duden.de/rechtschreibung/BH_Bezirkshauptmannschaft", "cefr": "C1", "variants": []},
    {"noun": "BH", "idKey": "BH::armed-forces", "gender": "das", "en": "Austrian Armed Forces (abbreviation)", "icon": "shield", "description": "Ein Schild mit einem Stern", "source": "https://www.duden.de/rechtschreibung/BH_Bezirkshauptmannschaft", "cefr": "C1", "variants": []},
  ]],
  ["Bauer::farmer (m)", [
    {"noun": "Bauer", "idKey": "Bauer::birdcage", "gender": "das", "en": "birdcage", "icon": "birdcage", "description": "Ein Käfig mit einer Sitzstange", "source": "https://www.duden.de/rechtschreibung/Bauer_Vogelkaefig", "cefr": "B2", "variants": ["der"]},
  ]],
  ["Boot::boat", [
    {"noun": "Boot", "idKey": "Boot::shoe", "gender": "der", "en": "ankle boot (usually plural)", "icon": "boot", "description": "Ein Schuh mit knöchelhohem Schaft", "source": "https://www.duden.de/rechtschreibung/Boot_Schuh", "cefr": "B2", "variants": []},
  ]],
  ["Bruch::fracture / break", [
    {"noun": "Bruch", "idKey": "Bruch::marsh", "gender": "das", "en": "wooded marsh (geography)", "icon": "marsh", "description": "Ein Baum zwischen Wasserlinien", "source": "https://www.duden.de/rechtschreibung/Bruch_Moor", "cefr": "C1", "variants": ["der"]},
  ]],
  ["Erkenntnis::insight / finding", [
    {"noun": "Erkenntnis", "idKey": "Erkenntnis::judgment", "gender": "das", "en": "judicial ruling (Austrian legal usage)", "icon": "court", "description": "Eine Waage mit zwei Schalen", "source": "https://www.duden.de/rechtschreibung/Erkenntnis_Urteil", "cefr": "C1", "variants": []},
  ]],
  ["Gang::corridor", [
    {"noun": "Gang", "idKey": "Gang::gang", "gender": "die", "en": "gang / criminal group", "icon": "masked", "description": "Eine Gruppe hinter einem maskierten Gesicht", "source": "https://www.duden.de/rechtschreibung/Gang_Bande", "cefr": "B1", "variants": []},
  ]],
  ["Hut::hat", [
    {"noun": "Hut", "idKey": "Hut::guard", "gender": "die", "en": "guard / watchfulness (chiefly auf der Hut)", "icon": "eye", "description": "Ein wachsames Auge", "source": "https://www.duden.de/rechtschreibung/Hut_Obhut", "cefr": "B2", "variants": []},
  ]],
  ["Jeans::jeans", [
    {"noun": "Jeans", "idKey": "Jeans::color", "gender": "das", "en": "faded denim blue (colloquial)", "icon": "denim", "description": "Ein blaues Farbmuster mit Stoffstruktur", "source": "https://www.duden.de/rechtschreibung/Jeans_Farbe", "cefr": "C1", "variants": []},
  ]],
  ["Kredit::loan / credit", [
    {"noun": "Kredit", "idKey": "Kredit::credit-side", "gender": "das", "en": "credit side of an account (banking)", "icon": "ledger", "description": "Ein Buch mit zwei Spalten und einem Pluszeichen", "source": "https://www.duden.de/rechtschreibung/Kredit_Guthaben", "cefr": "C1", "variants": []},
  ]],
  ["Mangel::shortage / defect", [
    {"noun": "Mangel", "idKey": "Mangel::mangle", "gender": "die", "en": "laundry mangle", "icon": "rollers", "description": "Zwei Rollen, zwischen denen ein Tuch läuft", "source": "https://www.duden.de/rechtschreibung/Mangel_Maschine", "cefr": "C1", "variants": []},
  ]],
  ["Messer::knife", [
    {"noun": "Messer", "idKey": "Messer::measurer", "gender": "der", "en": "person who measures (mostly in compounds)", "icon": "ruler", "description": "Eine Person neben einem Maßstab", "source": "https://www.duden.de/rechtschreibung/Messer_Pruefer", "cefr": "C1", "variants": []},
  ]],
  ["Morgen::morning", [
    {"noun": "Morgen", "idKey": "Morgen::future", "gender": "das", "en": "the future", "icon": "timeline", "description": "Eine Zeitlinie mit Pfeil nach vorn", "source": "https://www.duden.de/rechtschreibung/Morgen_Zukunft", "cefr": "B2", "variants": []},
  ]],
  ["Orange::orange", [
    {"noun": "Orange", "idKey": "Orange::color", "gender": "das", "en": "the color orange", "icon": "orange-swatch", "description": "Ein orangefarbenes Farbmuster", "source": "https://www.duden.de/rechtschreibung/Orange_Farbe", "cefr": "A2", "variants": []},
  ]],
  ["Ort::place / location", [
    {"noun": "Ort", "idKey": "Ort::mining", "gender": "das", "en": "working face of a mine (mining)", "icon": "mine", "description": "Ein Grubenstollen mit Spitzhacke", "source": "https://www.duden.de/rechtschreibung/Ort_Bergmannssprache", "cefr": "C1", "variants": []},
  ]],
  ["Post::mail / post", [
    {"noun": "Post", "idKey": "Post::online", "gender": "der", "en": "social-media post", "icon": "social", "description": "Ein Bildschirm mit einem Beitrag und Sprechblase", "source": "https://static.dw.com/downloads/66119517/deine-band-song-06-ich-poste-also-bin-ich-songtext-und-wortschatz-englisch.pdf#page=6", "cefr": "B1", "variants": []},
  ]],
  ["Quark::quark / curd cheese", [
    {"noun": "Quark", "idKey": "Quark::particle", "gender": "das", "en": "quark (subatomic particle)", "icon": "atom", "description": "Kleine Punkte in einem Atommodell", "source": "https://www.duden.de/rechtschreibung/Quark_Elementarteilchen", "cefr": "B2", "variants": []},
  ]],
  ["Reis::rice", [
    {"noun": "Reis", "idKey": "Reis::twig", "gender": "das", "en": "twig / young shoot (literary)", "icon": "sprig", "description": "Ein dünner Zweig mit zwei Blättern", "source": "https://www.duden.de/rechtschreibung/Reis_Zweig", "cefr": "C1", "variants": []},
  ]],
  ["Stift::pen", [
    {"noun": "Stift", "idKey": "Stift::religious-foundation", "gender": "das", "en": "religious foundation / collegiate institution", "icon": "abbey", "description": "Ein großes Gebäude mit einem kleinen Turm", "source": "https://www.duden.de/rechtschreibung/Stift_Koerperschaft", "cefr": "B2", "variants": []},
  ]],
  ["Tag::day", [
    {"noun": "Tag", "idKey": "Tag::label", "gender": "das", "en": "markup tag / electronic label", "icon": "tag", "description": "Ein Etikett mit einem Loch", "source": "https://www.duden.de/rechtschreibung/Tag_Markierung", "cefr": "B1", "variants": []},
  ]],
  ["Tee::tea", [
    {"noun": "Tee", "idKey": "Tee::golf", "gender": "das", "en": "golf tee", "icon": "golf", "description": "Ein Ball auf einem kleinen Stift", "source": "https://www.duden.de/rechtschreibung/Tee_Sportgeraet", "cefr": "B1", "variants": []},
  ]],
  ["Wetter::weather", [
    {"noun": "Wetter", "idKey": "Wetter::bettor", "gender": "der", "en": "bettor (uncommon)", "icon": "bet", "description": "Ein Wettschein mit einem Chip", "source": "https://www.duden.de/rechtschreibung/Wetter_Spieler", "cefr": "C1", "variants": []},
  ]],
  ["Wurm::worm", [
    {"noun": "Wurm", "idKey": "Wurm::child", "gender": "das", "en": "little child (colloquial, often sympathetic)", "icon": "baby", "description": "Ein eingewickeltes Baby", "source": "https://www.duden.de/rechtschreibung/Wurm_Kind", "cefr": "B2", "variants": []},
  ]],
  ["Koch::cook (m)", [
    {"noun": "Koch", "idKey": "Koch::porridge", "gender": "das", "en": "mash / porridge (Bavarian or Austrian)", "icon": "porridge", "description": "Eine Schüssel mit dickem Brei", "source": "https://www.duden.de/rechtschreibung/Koch_Mus", "cefr": "C1", "variants": []},
  ]],
  ["Mensch::person / human being", [
    {"noun": "Mensch", "idKey": "Mensch::derogatory-woman", "gender": "das", "en": "woman (dated, regional and derogatory; recognition only)", "icon": "warning-person", "description": "Eine Person neben einem Warnzeichen", "source": "https://www.duden.de/rechtschreibung/Mensch_Frau", "cefr": "C2", "variants": []},
  ]],
  ["Mode::fashion", [
    {"noun": "Mode", "idKey": "Mode::wave-mode", "gender": "der", "en": "wave mode (engineering)", "icon": "wave", "description": "Eine periodische Wellenlinie", "source": "https://www.duden.de/rechtschreibung/Mode_Elektrotechnik", "cefr": "C1", "variants": ["die"]},
  ]],
  ["Müsli::cereal / muesli", [
    {"noun": "Müsli", "idKey": "Müsli::enthusiast-m", "gender": "der", "en": "health-food enthusiast (jocular) (m)", "icon": "greens-man", "description": "Eine Person mit Gemüse und männlichem Symbol", "source": "https://www.duden.de/rechtschreibung/Muesli_Vollwertkoestler", "cefr": "C2", "variants": []},
    {"noun": "Müsli", "idKey": "Müsli::enthusiast-f", "gender": "die", "en": "health-food enthusiast (jocular) (f)", "icon": "greens-woman", "description": "Eine Person mit Gemüse und weiblichem Symbol", "source": "https://www.duden.de/rechtschreibung/Muesli_Vollwertkoestlerin", "cefr": "C2", "variants": []},
  ]],
  ["Salat::salad", [
    {"noun": "Salat", "idKey": "Salat::prayer", "gender": "die", "en": "Islamic ritual prayer", "icon": "prayer-rug", "description": "Ein Gebetsteppich mit einem Spitzbogenmuster", "source": "https://www.duden.de/rechtschreibung/Salat_Gebet", "cefr": "B2", "variants": []},
  ]],
  ["Zelt::tent", [
    {"noun": "Zelt", "idKey": "Zelt::gait", "gender": "der", "en": "ambling gait of a horse (historical)", "icon": "hoof", "description": "Zwei Hufabdrücke nebeneinander", "source": "https://www.duden.de/rechtschreibung/Zelt_Passgang", "cefr": "C2", "variants": []},
  ]],
  ["Kunde::customer (m)", [
    {"noun": "Kunde", "idKey": "Kunde::tidings", "gender": "die", "en": "tidings / news (literary, dated)", "icon": "news", "description": "Eine geöffnete Schriftrolle mit Zeilen", "source": "https://www.duden.de/rechtschreibung/Kunde_Nachricht", "cefr": "C1", "variants": []},
    {"noun": "Kunde", "idKey": "Kunde::clientele", "gender": "die", "en": "clientele / customer base (Austrian)", "icon": "customers", "description": "Mehrere Personen in einer Reihe vor einer Kasse", "source": "https://www.duden.de/rechtschreibung/Kunde_Kaeufer_oesterr", "cefr": "C1", "variants": []},
  ]],
  ["Dame::lady", [
    {"noun": "Dame", "idKey": "Dame::checkers", "gender": "das", "en": "checkers / draughts", "icon": "checkers", "description": "Ein kariertes Brett mit runden Spielsteinen", "source": "https://lehreipg-swns.vm.uni-bremen.de/w/deu/dame", "cefr": "B1", "variants": []},
  ]],
  ["Freiwillige::volunteer (f)", [
    {"noun": "Freiwillige", "idKey": "Freiwillige::volunteer-m", "gender": "der", "en": "volunteer (m)", "icon": "male", "description": "Symbol für eine männliche Person", "source": "https://www.duden.de/rechtschreibung/Freiwilliger", "cefr": "B1", "variants": []},
  ]],
  ["Foto::photo", [
    {"noun": "Foto", "idKey": "Foto::camera", "gender": "der", "en": "camera (colloquial)", "icon": "camera", "description": "Eine Kamera von vorn", "source": "https://www.duden.de/rechtschreibung/Foto_Fotoapparat", "cefr": "B2", "variants": []},
  ]],
  ["Klima::climate", [
    {"noun": "Klima", "idKey": "Klima::ac", "gender": "die", "en": "air conditioning (colloquial short form)", "icon": "aircon", "description": "Eine Klimaanlage mit Luftlinien", "source": "https://en.wiktionary.org/wiki/Klima#German", "cefr": "B2", "variants": []},
  ]],
];

export const ADDITIONAL_SENSE_WORDS = ADDITIONAL_GROUPS.flatMap(([, senses]) =>
  senses.map(({ noun, idKey, gender, en, source, cefr, variants }) => ({
    seedVersion: 6, idKey, noun, gender, en, cefr,
    sourceVerification: source, articleVariants: variants, casePracticeStatus: "pending",
  }))
);

export const SENSE_CUES = new Map(ADDITIONAL_GROUPS.flatMap(([, senses]) =>
  senses.map(({ idKey, icon, description }) => [idKey, [icon, description]])
));

export const MULTI_ARTICLE_GROUPS = [
  ...ADDITIONAL_GROUPS.map(([primary, senses]) => [primary, ...senses.map(({ idKey }) => idKey)]),
  // Already encoded as stable cards, not part of the version-six batch.
  ["Viertel::quarter / neighborhood", "Viertel::music"],
  ["Bekannter::acquaintance (m)", "Bekannte::acquaintance (f)"],
  ["Angestellter::employee (m)", "Angestellte::employee (f)"],
  ["Jugendlicher::young person (m)", "Jugendliche::young person (f)"],
  ["Erwachsener::adult (m)", "Erwachsene::adult (f)"],
  ["Verwandter::relative (m)", "Verwandte::relative (f)"],
  ["Fremder::stranger (m)", "Fremde::stranger (f)"],
];

export const ARTIKEL_SENSE_KEY = (word) => word.idKey || `${word.noun}::${word.en}`;

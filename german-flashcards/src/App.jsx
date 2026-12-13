import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import Flashcard from "./components/Flashcard.jsx";
import Auth from "./components/Auth.jsx";
import DeckEditor from "./components/DeckEditor.jsx";
import Stats from "./components/Stats.jsx";
import StudyModeSwitch from "./components/StudyModeSwitch.jsx";
import CaseFlashcard from "./components/CaseFlashcard.jsx";
import RuleFlashcard from "./components/RuleFlashcard.jsx";
import { CASE_EXAMPLES } from "./lib/caseExamples.js";
import { GOVERNED_EXAMPLES } from "./lib/governedExamples.js";
import { orderArticleCards, orderCaseCards, orderRuleCards } from "./lib/learningOrder.js";
import { matchesArticle } from "./lib/articlePresentation.js";
import { loadSeed, seedCardId } from "./lib/deck.js";
import { supabase, hasSupabase, initialAuthCallback } from "./lib/supabaseClient.js";
import { readRecoveryUser, writeRecoveryUser } from "./lib/passwordRecovery.js";
import {
  loadCards,
  saveCard,
  deleteCard,
  resetAll,
  saveReviews,
  loadParams,
  loadCaseCards,
  saveCaseCard,
  resetCaseCards,
} from "./lib/storage.js";
import {
  review,
  buildQueue,
  buildAheadQueue,
  cardNextDue,
  humanInterval,
  counts,
  freshItem,
  setUserParams,
  RATING,
  buildItemQueue,
  itemCounts,
  buildItemAheadQueue,
} from "./lib/engine.js";

const NEW_PER_DAY = 15;
const DAY = 864e5;
const CASE_IDS = new Set(CASE_EXAMPLES.map((example) => example.id));
const RULE_IDS = new Set(GOVERNED_EXAMPLES.map((example) => example.id));
const ARTICLE_WORDS = loadSeed().map((word) => ({ ...word, id: seedCardId(word) }));
const articleQueue = (cards, options) => buildQueue(orderArticleCards(cards, ARTICLE_WORDS), options);

export default function App() {
  // ---- auth / session ----
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(!hasSupabase);
  const [recoveryUser, setRecoveryUser] = useState(() => hasSupabase ? readRecoveryUser() : null);
  const [waitingForRecovery, setWaitingForRecovery] = useState(initialAuthCallback === "recovery");
  const [resetNotice, setResetNotice] = useState(initialAuthCallback === "error"
    ? "Dieser E-Mail-Link ist nicht mehr gültig. Fordere bei Bedarf einen neuen Link an." : "");

  useEffect(() => {
    if (!hasSupabase) return;
    let timer;
    let receivedRecovery = false;
    const { data: sub } = supabase.auth.onAuthStateChange((event, nextSession) => {
      const id = nextSession?.user?.id;
      setSession(nextSession);
      setAuthReady(true);
      if (event === "PASSWORD_RECOVERY" && id) {
        receivedRecovery = true;
        window.clearTimeout(timer);
        writeRecoveryUser(id);
        setRecoveryUser(id);
        setWaitingForRecovery(false);
        setResetNotice("");
      } else if (event === "SIGNED_OUT" || (event === "SIGNED_IN" && readRecoveryUser() !== id)) {
        writeRecoveryUser(null);
        setRecoveryUser(null);
      } else if (event === "INITIAL_SESSION" && initialAuthCallback === "recovery" && !receivedRecovery) {
        // Supabase can report INITIAL_SESSION just before PASSWORD_RECOVERY.
        // Keep the deck gated until the verified event or an actionable error.
        timer = window.setTimeout(() => {
          setWaitingForRecovery(false);
          setResetNotice("Dein Link ist nicht mehr gültig. Fordere einen neuen Link an.");
        }, 1500);
      }
    });
    return () => {
      window.clearTimeout(timer);
      sub.subscription.unsubscribe();
    };
  }, []);

  const isRecovering = !!session && session.user.id === recoveryUser;
  const userId = hasSupabase
    ? (waitingForRecovery || isRecovering || resetNotice ? null : session?.user?.id ?? null)
    : "local";

  // ---- deck state ----
  const [cards, setCards] = useState(null);
  const [queue, setQueue] = useState([]);
  const [pos, setPos] = useState(0);
  const [loadError, setLoadError] = useState(null);
  const [caseCards, setCaseCards] = useState(null);
  const [caseQueue, setCaseQueue] = useState([]);
  const [ruleQueue, setRuleQueue] = useState([]);

  const [revealed, setRevealed] = useState(false);
  const [aGrade, setAGrade] = useState(null);
  const [mGrade, setMGrade] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [incorrectAttempt, setIncorrectAttempt] = useState(0);
  const cardShownAt = useRef(Date.now());
  const [stat, setStat] = useState({ done: 0, artMissed: 0, meaMissed: 0 });
  const [view, setView] = useState("review"); // "review" | "deck" | "stats"
  const [studyMode, setStudyMode] = useState(() => {
    try {
      return localStorage.getItem("artikel.studyMode.v1") || "article";
    } catch {
      return "article";
    }
  });
  const [casePos, setCasePos] = useState(0);
  const [rulePos, setRulePos] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem("artikel.studyMode.v1", studyMode);
    } catch {}
  }, [studyMode]);

  // Load learned weights (if any), then the deck.
  useEffect(() => {
    if (!userId || cards !== null) return;
    let alive = true;
    (async () => {
      try {
        const w = await loadParams(userId);
        setUserParams(w); // defaults if null
        const [c, loadedCaseCards] = await Promise.all([
          loadCards(userId),
          loadCaseCards(userId),
        ]);
        if (!alive) return;
        setCards(c);
        setQueue(articleQueue(c, { newPerDay: NEW_PER_DAY }));
        setCaseCards(loadedCaseCards);
        setCaseQueue(buildItemQueue(orderCaseCards(loadedCaseCards.filter((card) => CASE_IDS.has(card.id)), CASE_EXAMPLES), { newPerDay: NEW_PER_DAY }));
        setRuleQueue(buildItemQueue(orderRuleCards(loadedCaseCards.filter((card) => RULE_IDS.has(card.id)), GOVERNED_EXAMPLES), { newPerDay: NEW_PER_DAY }));
        setPos(0);
      } catch (e) {
        if (alive) setLoadError(e.message || "Dein Stapel konnte nicht geladen werden.");
      }
    })();
    return () => {
      alive = false;
    };
  }, [userId, cards]);

  const current = queue[pos];
  const finished = pos >= queue.length;
  const currentCaseCard = caseQueue[casePos];
  const caseFinished = casePos >= caseQueue.length;
  const currentRuleCard = ruleQueue[rulePos];
  const rulesFinished = rulePos >= ruleQueue.length;

  useEffect(() => {
    if (!current) return;
    cardShownAt.current = Date.now();
    setRevealed(false);
    setAGrade(null);
    setMGrade(null);
    setSelectedArticle(null);
    setIncorrectAttempt(0);
  }, [current?.id, pos]);

  const commit = useCallback(
    (a, m) => {
      const now = Date.now();
      const ra = review(current.article, a, now);
      const rm = review(current.meaning, m, now);
      const updated = { ...current, article: ra.item, meaning: rm.item };
      const next = cards.map((c) => (c.id === current.id ? updated : c));
      setCards(next);

      const at = new Date(now).toISOString();
      const rows = [
        { card_id: current.id, track: "article", rating: a, state: ra.log.state,
          elapsed_days: ra.log.elapsed_days, stability: ra.item.stability,
          difficulty: ra.item.difficulty, reviewed_at: at },
        { card_id: current.id, track: "meaning", rating: m, state: rm.log.state,
          elapsed_days: rm.log.elapsed_days, stability: rm.item.stability,
          difficulty: rm.item.difficulty, reviewed_at: at },
      ];
      saveCard(userId, updated, next).catch((e) => setLoadError(e.message || "Speichern fehlgeschlagen."));
      saveReviews(userId, rows).catch(() => {});

      setStat((s) => ({
        done: s.done + 1,
        artMissed: s.artMissed + (a === RATING.MISSED ? 1 : 0),
        meaMissed: s.meaMissed + (m === RATING.MISSED ? 1 : 0),
      }));
      setRevealed(false);
      setAGrade(null);
      setMGrade(null);
      setSelectedArticle(null);
      setIncorrectAttempt(0);
      setPos((p) => p + 1);
    },
    [cards, current, userId]
  );

  const chooseArticle = useCallback(
    (article) => {
      if (revealed || !current) return;
      const correct = matchesArticle(current, article);
      if (!correct) {
        setAGrade(RATING.MISSED);
        setSelectedArticle(null);
        setIncorrectAttempt((attempt) => attempt + 1);
        return;
      }
      const elapsed = Date.now() - cardShownAt.current;
      const grade = aGrade === RATING.MISSED
        ? RATING.MISSED
        : elapsed <= 3000
          ? RATING.EASY
          : RATING.GOT;
      setSelectedArticle(article);
      setAGrade(grade);
      setRevealed(true);
    },
    [aGrade, current, revealed]
  );
  const gradeMeaning = useCallback(
    (g) => {
      setMGrade(g);
      if (aGrade != null) commit(aGrade, g);
    },
    [aGrade, commit]
  );

  const completeCase = useCallback(
    (rating, meaningRating) => {
      if (!currentCaseCard || rating == null || meaningRating == null) return;
      const now = Date.now();
      const result = review(currentCaseCard.schedule, rating, now);
      const meaningResult = review(currentCaseCard.meaningSchedule, meaningRating, now);
      const updated = { ...currentCaseCard, schedule: result.item, meaningSchedule: meaningResult.item };
      const next = caseCards.map((card) => card.id === updated.id ? updated : card);
      setCaseCards(next);
      saveCaseCard(userId, updated, next).catch((error) =>
        setLoadError(error.message || "Der Fortschritt konnte nicht gespeichert werden.")
      );
      saveReviews(userId, [{
        card_id: updated.id,
        track: "case",
        rating,
        state: result.log.state,
        elapsed_days: result.log.elapsed_days,
        stability: result.item.stability,
        difficulty: result.item.difficulty,
        reviewed_at: new Date(now).toISOString(),
      }, {
        card_id: updated.id, track: "meaning", rating: meaningRating,
        state: meaningResult.log.state, elapsed_days: meaningResult.log.elapsed_days,
        stability: meaningResult.item.stability, difficulty: meaningResult.item.difficulty,
        reviewed_at: new Date(now).toISOString(),
      }]).catch(() => {});
      setCasePos((position) => position + 1);
    },
    [caseCards, currentCaseCard, userId]
  );

  const completeRule = useCallback(
    (rating, meaningRating) => {
      if (!currentRuleCard || rating == null || meaningRating == null) return;
      const now = Date.now();
      const result = review(currentRuleCard.schedule, rating, now);
      const meaningResult = review(currentRuleCard.meaningSchedule, meaningRating, now);
      const updated = { ...currentRuleCard, schedule: result.item, meaningSchedule: meaningResult.item };
      const next = caseCards.map((card) => card.id === updated.id ? updated : card);
      setCaseCards(next);
      saveCaseCard(userId, updated, next).catch((error) =>
        setLoadError(error.message || "Der Fortschritt konnte nicht gespeichert werden.")
      );
      saveReviews(userId, [{
        card_id: updated.id, track: "case", rating, state: result.log.state,
        elapsed_days: result.log.elapsed_days, stability: result.item.stability,
        difficulty: result.item.difficulty, reviewed_at: new Date(now).toISOString(),
      }, {
        card_id: updated.id, track: "meaning", rating: meaningRating,
        state: meaningResult.log.state, elapsed_days: meaningResult.log.elapsed_days,
        stability: meaningResult.item.stability, difficulty: meaningResult.item.difficulty,
        reviewed_at: new Date(now).toISOString(),
      }]).catch(() => {});
      setRulePos((position) => position + 1);
    }, [caseCards, currentRuleCard, userId]
  );

  useEffect(() => {
    function onKey(e) {
      if (finished || cards === null || view !== "review" || studyMode !== "article") return;
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
      if (!revealed && ["1", "2", "3"].includes(e.key)) {
        e.preventDefault();
        chooseArticle({ 1: "der", 2: "die", 3: "das" }[e.key]);
        return;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, finished, cards, view, studyMode, chooseArticle]);

  const stats = useMemo(
    () => (cards ? counts(cards) : { due: 0, fresh: 0, learned: 0, total: 0 }),
    [cards]
  );
  const nextDueLabel = useMemo(() => {
    if (!cards || !cards.length) return null;
    const soonest = Math.min(...cards.map(cardNextDue));
    return humanInterval(Math.max(0, Math.ceil((soonest - Date.now()) / DAY)));
  }, [cards]);
  const ahead = useMemo(() => (cards ? buildAheadQueue(cards) : []), [cards]);
  const caseStats = useMemo(
    () => caseCards ? itemCounts(caseCards.filter((card) => CASE_IDS.has(card.id))) : { due: 0, fresh: 0, learned: 0, total: 0 },
    [caseCards]
  );
  const ruleStats = useMemo(
    () => caseCards ? itemCounts(caseCards.filter((card) => RULE_IDS.has(card.id))) : { due: 0, fresh: 0, learned: 0, total: 0 },
    [caseCards]
  );
  const caseAhead = useMemo(
    () => caseCards ? buildItemAheadQueue(caseCards.filter((card) => CASE_IDS.has(card.id))) : [],
    [caseCards]
  );
  const ruleAhead = useMemo(
    () => caseCards ? buildItemAheadQueue(caseCards.filter((card) => RULE_IDS.has(card.id))) : [],
    [caseCards]
  );

  function rebuildGrammarQueue(mode) {
    const ids = mode === "rules" ? RULE_IDS : CASE_IDS;
    const pool = caseCards.filter((card) => ids.has(card.id));
    const ordered = mode === "rules"
      ? orderRuleCards(pool, GOVERNED_EXAMPLES)
      : orderCaseCards(pool, CASE_EXAMPLES);
    const nextQueue = buildItemQueue(ordered, { newPerDay: NEW_PER_DAY });
    if (mode === "rules") {
      setRuleQueue(nextQueue);
      setRulePos(0);
    } else {
      setCaseQueue(nextQueue);
      setCasePos(0);
    }
  }

  function reviewGrammarAhead(mode) {
    if (mode === "rules") {
      setRuleQueue(ruleAhead);
      setRulePos(0);
    } else {
      setCaseQueue(caseAhead);
      setCasePos(0);
    }
  }

  function rebuild() {
    setQueue(articleQueue(cards, { newPerDay: NEW_PER_DAY }));
    setPos(0);
    setStat({ done: 0, artMissed: 0, meaMissed: 0 });
  }
  function reviewAhead() {
    setQueue(buildAheadQueue(cards));
    setPos(0);
    setRevealed(false);
    setAGrade(null);
    setMGrade(null);
    setSelectedArticle(null);
    setIncorrectAttempt(0);
    setStat({ done: 0, artMissed: 0, meaMissed: 0 });
  }
  async function hardReset() {
    const [fresh, freshCaseCards] = await Promise.all([resetAll(userId), resetCaseCards(userId)]);
    setCards(fresh);
    setQueue(articleQueue(fresh, { newPerDay: NEW_PER_DAY }));
    setPos(0);
    setCaseCards(freshCaseCards);
    setCaseQueue(buildItemQueue(orderCaseCards(freshCaseCards.filter((card) => CASE_IDS.has(card.id)), CASE_EXAMPLES), { newPerDay: NEW_PER_DAY }));
    setRuleQueue(buildItemQueue(orderRuleCards(freshCaseCards.filter((card) => RULE_IDS.has(card.id)), GOVERNED_EXAMPLES), { newPerDay: NEW_PER_DAY }));
    setCasePos(0);
    setRulePos(0);
    setRevealed(false);
    setAGrade(null);
    setMGrade(null);
    setSelectedArticle(null);
    setIncorrectAttempt(0);
    setStat({ done: 0, artMissed: 0, meaMissed: 0 });
  }

  function addCard({ noun, gender, en }) {
    const now = Date.now();
    const card = {
      id: `c-${now}-${Math.random().toString(36).slice(2, 7)}`,
      noun, gender, en,
      article: freshItem(now),
      meaning: freshItem(now),
    };
    const next = [...cards, card];
    setCards(next);
    setQueue(articleQueue(next, { newPerDay: NEW_PER_DAY }));
    saveCard(userId, card, next).catch((e) => setLoadError(e.message || "Die Karte konnte nicht hinzugefügt werden."));
  }
  function updateCard(id, fields) {
    let changed = null;
    const next = cards.map((c) => (c.id === id ? (changed = { ...c, ...fields }) : c));
    setCards(next);
    setQueue((q) => q.map((c) => (c.id === id ? { ...c, ...fields } : c)));
    if (changed) saveCard(userId, changed, next).catch((e) => setLoadError(e.message || "Speichern fehlgeschlagen."));
  }
  function removeCard(id) {
    const next = cards.filter((c) => c.id !== id);
    setCards(next);
    setQueue(articleQueue(next, { newPerDay: NEW_PER_DAY }));
    setPos(0);
    deleteCard(userId, id, next).catch((e) => setLoadError(e.message || "Löschen fehlgeschlagen."));
  }

  async function signOut() {
    await supabase.auth.signOut();
    setCards(null);
    setQueue([]);
    setCaseCards(null);
    setCaseQueue([]);
    setRuleQueue([]);
    setPos(0);
    setView("review");
  }

  // ---- gates ----
  if (hasSupabase && (!authReady || waitingForRecovery)) return <div className="splash">Wird geladen…</div>;
  if (hasSupabase && isRecovering) return (
    <Auth key="recovery" recovery onRecoveryComplete={() => {
      writeRecoveryUser(null);
      setRecoveryUser(null);
    }} />
  );
  if (hasSupabase && (!session || resetNotice)) return (
    <Auth key={resetNotice ? "expired-link" : "signin"} resetNotice={resetNotice}
      onDismissResetNotice={() => setResetNotice("")} />
  );
  if (cards === null || caseCards === null) return <div className="splash">{loadError || "Dein Stapel wird geladen…"}</div>;

  const progress = studyMode === "case"
    ? caseQueue.length ? Math.min(casePos / caseQueue.length, 1) : 0
    : studyMode === "rules"
      ? ruleQueue.length ? Math.min(rulePos / ruleQueue.length, 1) : 0
    : queue.length
      ? Math.min(pos / queue.length, 1)
      : 0;
  const currentCaseExample = currentCaseCard
    ? CASE_EXAMPLES.find((example) => example.id === currentCaseCard.id)
    : null;
  const currentRuleExample = currentRuleCard
    ? GOVERNED_EXAMPLES.find((example) => example.id === currentRuleCard.id)
    : null;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">artikel<span className="brand__dot">.</span></div>
        <div className="topbar__right">
          <div className="topbar__stats">
            {studyMode === "case" || studyMode === "rules" ? (
              <>
                <span><b>{studyMode === "rules" ? ruleStats.due : caseStats.due}</b> fällig</span>
                <span><b>{studyMode === "rules" ? ruleStats.fresh : caseStats.fresh}</b> neu</span>
                <span><b>{studyMode === "rules" ? ruleStats.learned : caseStats.learned}</b> gelernt</span>
              </>
            ) : (
              <>
                <span><b>{stats.due}</b> fällig</span>
                <span><b>{stats.fresh}</b> neu</span>
                <span><b>{stats.learned}</b> gelernt</span>
              </>
            )}
          </div>
          <button className={"navlink" + (view === "stats" ? " navlink--on" : "")} onClick={() => setView(view === "stats" ? "review" : "stats")}>Statistik</button>
          <button className={"navlink" + (view === "deck" ? " navlink--on" : "")} onClick={() => setView(view === "deck" ? "review" : "deck")}>Stapel</button>
          {hasSupabase && <button className="signout" onClick={signOut} title="Abmelden">⏻</button>}
        </div>
      </header>

      {view === "review" && (
        <>
          <StudyModeSwitch value={studyMode} onChange={setStudyMode} />
          <div className="progress" aria-hidden="true">
            <div className="progress__fill" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </>
      )}

      {view === "deck" ? (
        <DeckEditor cards={cards} onAdd={addCard} onUpdate={updateCard} onDelete={removeCard} onClose={() => setView("review")} />
      ) : view === "stats" ? (
        <Stats userId={userId} cards={cards} onClose={() => setView("review")} />
      ) : (
        <main className="stage">
          {studyMode === "case" && !caseFinished && currentCaseExample ? (
            <CaseFlashcard
              key={currentCaseExample.id}
              example={currentCaseExample}
              onComplete={completeCase}
            />
          ) : studyMode === "case" ? (
            <div className="done">
              <h2>Fertig f&uuml;r jetzt.</h2>
              <p className="done__line">Alle fälligen Fallbeispiele wurden wiederholt.</p>
              <div className="done__actions">
                {caseAhead.length > 0 && <button className="btn" onClick={() => reviewGrammarAhead("case")}>Vorab wiederholen ({caseAhead.length})</button>}
                <button className="btn btn--ghost" onClick={() => rebuildGrammarQueue("case")}>Warteschlange neu aufbauen</button>
                <button className="btn btn--ghost" onClick={hardReset}>Fortschritt zurücksetzen</button>
              </div>
            </div>
          ) : studyMode === "rules" && !rulesFinished && currentRuleExample ? (
            <RuleFlashcard
              key={currentRuleExample.id}
              example={currentRuleExample}
              onComplete={completeRule}
            />
          ) : studyMode === "rules" ? (
            <div className="done">
              <h2>Fertig f&uuml;r jetzt.</h2>
              <p className="done__line">Alle fälligen Regelkarten wurden wiederholt.</p>
              <div className="done__actions">
                {ruleAhead.length > 0 && <button className="btn" onClick={() => reviewGrammarAhead("rules")}>Vorab wiederholen ({ruleAhead.length})</button>}
                <button className="btn btn--ghost" onClick={() => rebuildGrammarQueue("rules")}>Warteschlange neu aufbauen</button>
                <button className="btn btn--ghost" onClick={hardReset}>Fortschritt zurücksetzen</button>
              </div>
            </div>
          ) : !finished && current ? (
            <Flashcard
              key={current.id + pos}
              card={current}
              revealed={revealed}
              selectedArticle={selectedArticle}
              incorrectAttempt={incorrectAttempt}
              mGrade={mGrade}
              onChooseArticle={chooseArticle}
              onGradeMeaning={gradeMeaning}
            />
          ) : (
            <div className="done">
              <h2>Fertig f&uuml;r jetzt.</h2>
              <p className="done__line">
                {stat.done} Karten wiederholt
                {stat.done > 0 && (
                  <>
                    {" \u2014 "}
                    {stat.artMissed} Artikel nicht gewusst,{" "}
                    {stat.meaMissed} Bedeutungen nicht gewusst
                  </>
                )}
                .
              </p>
              {nextDueLabel && <p className="done__next">Die nächsten Karten sind in etwa {nextDueLabel} fällig.</p>}
              <div className="done__actions">
                {ahead.length > 0 && <button className="btn" onClick={reviewAhead}>Vorab wiederholen ({ahead.length})</button>}
                <button className="btn btn--ghost" onClick={rebuild}>Warteschlange neu aufbauen</button>
                <button className="btn btn--ghost" onClick={hardReset}>Fortschritt zurücksetzen</button>
              </div>
            </div>
          )}
        </main>
      )}

      <footer className="footer">
        <span>
          {studyMode === "case" || studyMode === "rules"
            ? <>Nominativ = blau &middot; Dativ = orange &middot; Akkusativ = mint</>
            : <>der = blau &middot; die = orange &middot; das = mint</>}
        </span>
      </footer>
    </div>
  );
}

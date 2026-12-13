import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient.js";
import { changeRecoveredPassword, requestPasswordReset } from "../lib/passwordRecovery.js";

export default function Auth({ recovery = false, resetNotice = "", onRecoveryComplete, onDismissResetNotice }) {
  const [mode, setMode] = useState(resetNotice ? "forgot" : "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(resetNotice);
  const [updated, setUpdated] = useState(false);
  const needsEmail = !recovery;
  const needsPassword = recovery || mode !== "forgot";

  function selectMode(next) {
    if (onDismissResetNotice && next === "signin") onDismissResetNotice();
    setMode(next);
    setPassword("");
    setError(null);
    setNotice(null);
  }

  async function submit(e) {
    e.preventDefault();
    if (busy || updated) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (recovery) {
        await changeRecoveredPassword(supabase.auth, password, confirmation);
        setPassword("");
        setConfirmation("");
        setUpdated(true);
      } else if (mode === "forgot") {
        await requestPasswordReset(supabase.auth, email, window.location.origin);
        setNotice("Wenn zu dieser Adresse ein Konto gehört, erhältst du einen Link zum Zurücksetzen deines Passworts. Prüfe auch deinen Spam-Ordner.");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user && !data.session) {
          setNotice("Bestätige deine E-Mail-Adresse und melde dich danach an.");
          setMode("signin");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setError(err.message || "Etwas ist schiefgegangen.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <div className="auth__brand">artikel<span className="brand__dot">.</span></div>
      <p className="auth__tag">
        {recovery ? "Lege ein neues Passwort fest." : mode === "forgot"
          ? "Setze dein Passwort zurück." : "Deine Stapel, überall synchron."}
      </p>

      {updated ? (
        <div className="auth__form">
          <p className="auth__notice" role="status">Dein Passwort wurde geändert.</p>
          <button className="btn auth__submit" type="button" onClick={onRecoveryComplete}>Weiter zum Lernen</button>
        </div>
      ) : (
        <form className="auth__form" onSubmit={submit}>
          {needsEmail && (
            <label className="auth__field">
              <span>E-Mail</span>
              <input type="email" value={email} autoComplete="email" required
                onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>
          )}
          {needsPassword && (
            <label className="auth__field">
              <span>{recovery ? "Neues Passwort" : "Passwort"}</span>
              <input type="password" value={password}
                autoComplete={recovery || mode === "signup" ? "new-password" : "current-password"}
                required minLength={6} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </label>
          )}
          {recovery && (
            <label className="auth__field">
              <span>Neues Passwort wiederholen</span>
              <input type="password" value={confirmation} autoComplete="new-password"
                required minLength={6} onChange={(e) => setConfirmation(e.target.value)} />
            </label>
          )}
          {error && <p className="auth__error" role="alert">{error}</p>}
          {notice && <p className="auth__notice" role="status">{notice}</p>}
          <button className="btn auth__submit" type="submit" disabled={busy}>
            {busy ? "…" : recovery ? "Neues Passwort speichern" : mode === "forgot" ? "Link anfordern"
              : mode === "signup" ? "Konto erstellen" : "Anmelden"}
          </button>
        </form>
      )}

      {!recovery && mode === "signin" && (
        <button className="auth__toggle" type="button" disabled={busy} onClick={() => selectMode("forgot")}>
          Passwort vergessen?
        </button>
      )}
      {!recovery && (
        <button className="auth__toggle" type="button" disabled={busy}
          onClick={() => selectMode(mode === "signin" ? "signup" : "signin")}>
          {mode === "signin" ? "Neu hier? Konto erstellen" : "Zurück zur Anmeldung"}
        </button>
      )}
    </div>
  );
}

const PENDING_RECOVERY = "artikel.passwordRecovery.user.v1";

export function readRecoveryUser() {
  try { return window.sessionStorage.getItem(PENDING_RECOVERY); } catch { return null; }
}

export function writeRecoveryUser(id) {
  try {
    if (id) window.sessionStorage.setItem(PENDING_RECOVERY, id);
    else window.sessionStorage.removeItem(PENDING_RECOVERY);
  } catch { /* Recovery still works when session storage is blocked. */ }
}

export function readAuthCallback({ hash, search }) {
  // Supabase consumes the URL fragment during client initialization. Read the
  // intent first, but the URL alone never authorizes a password update.
  const fragment = new URLSearchParams(hash.slice(1));
  const query = new URLSearchParams(search);
  if (fragment.has("error_code") || query.has("error_code")) return "error";
  if (fragment.get("type") === "recovery" || query.get("type") === "recovery") return "recovery";
  return null;
}

export async function requestPasswordReset(auth, email, origin) {
  try {
    const { error } = await auth.resetPasswordForEmail(email.trim(), {
      redirectTo: new URL("/", origin).href,
    });
    if (error) throw error;
  } catch {
    throw new Error("Der Link konnte nicht angefordert werden. Bitte versuche es später erneut.");
  }
}

export async function changeRecoveredPassword(auth, password, confirmation) {
  if (password.length < 6) throw new Error("Dein Passwort muss mindestens 6 Zeichen lang sein.");
  if (password !== confirmation) throw new Error("Die Passwörter stimmen nicht überein.");
  try {
    const { error } = await auth.updateUser({ password });
    if (error) throw error;
  } catch (error) {
    if (error?.code === "same_password") {
      throw new Error("Wähle ein Passwort, das du bisher nicht für dieses Konto verwendet hast.");
    }
    if (error?.code === "weak_password") {
      throw new Error("Dieses Passwort ist zu schwach. Wähle ein längeres, einzigartiges Passwort.");
    }
    if (["session_not_found", "session_expired", "bad_jwt"].includes(error?.code)) {
      throw new Error("Dein Link ist nicht mehr gültig. Fordere einen neuen Link an.");
    }
    throw new Error("Dein Passwort konnte nicht gespeichert werden. Bitte versuche es erneut.");
  }
}

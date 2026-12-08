const WINDOW_MS = 10 * 60 * 1000;

export function shouldSendLead(email: string, phone: string, scope = ""): boolean {
  const e = (email || "").trim().toLowerCase();
  const p = (phone || "").replace(/\D/g, "");
  if (!e || p.length < 10) return false;
  const key = `ffc_sent:${scope}:${e}|${p}`;
  try {
    const last = Number(sessionStorage.getItem(key) || 0);
    if (last && Date.now() - last < WINDOW_MS) return false;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    /* storage blocked: send anyway */
  }
  return true;
}

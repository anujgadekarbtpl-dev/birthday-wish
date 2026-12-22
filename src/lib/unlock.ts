// Target unlock: 23 December 2026, 12:00:00 AM IST (+05:30)
export const UNLOCK_AT_ISO = "2026-12-23T00:00:00+05:30";
export const UNLOCK_AT_MS = Date.parse(UNLOCK_AT_ISO);

export function isUnlockedServer(): boolean {
  // Only works on local machine via .env.local (ignored by git, never deployed to Vercel)
  if (process.env.LOCAL_PREVIEW_UNLOCK === "true") {
    return true;
  }
  return Date.now() >= UNLOCK_AT_MS;
}

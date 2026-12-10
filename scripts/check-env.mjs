import { existsSync, readFileSync } from "node:fs";

const envPath = ".env.local";
const values = {};
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !match[2].startsWith("#")) values[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}
const get = (key) => (values[key] || process.env[key] || "").trim();
const checks = [];
const endpoint = get("FORMSPREE_ENDPOINT");
const siteKey = get("NEXT_PUBLIC_TURNSTILE_SITE_KEY");
const secret = get("TURNSTILE_SECRET_KEY");
const enabled = get("NEXT_PUBLIC_CONTACT_FORM_ENABLED") === "true";
const siteUrl = get("NEXT_PUBLIC_SITE_URL");
const booking = get("NEXT_PUBLIC_CALCOM_URL");
const appUrl = get("NEXT_PUBLIC_APP_URL");
const repoUrl = get("NEXT_PUBLIC_REPO_URL");
const companyUrl = get("NEXT_PUBLIC_COMPANY_URL");
const optionalHttpsUrl = (value) => !value || (() => { try { const u = new URL(value); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; } })();

checks.push(["Formspree endpoint", /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)]);
checks.push(["Turnstile site key", Boolean(siteKey)]);
checks.push(["Turnstile secret key (server-only)", Boolean(secret)]);
checks.push(["Production site URL (HTTPS)", (() => { try { return new URL(siteUrl).protocol === "https:"; } catch { return false; } })()]);
checks.push(["Cal.com booking URL (optional)", !booking || (() => { try { const u = new URL(booking); return u.protocol === "https:" && ["cal.com", "www.cal.com", "cal.eu", "www.cal.eu"].includes(u.hostname); } catch { return false; } })()]);
checks.push(["Fintarg app URL (optional HTTPS)", optionalHttpsUrl(appUrl)]);
checks.push(["Source repository URL (optional HTTPS)", optionalHttpsUrl(repoUrl)]);
checks.push(["Company URL (optional HTTPS)", optionalHttpsUrl(companyUrl)]);
checks.push(["Live contact form enabled only with all required keys", !enabled || Boolean(endpoint && siteKey && secret)]);

console.log(`Environment check (${existsSync(envPath) ? envPath : "process environment"})`);
for (const [label, ok] of checks) console.log(`${ok ? "[OK]" : "[MISSING / INVALID]"} ${label}`);
if (enabled && !(endpoint && siteKey && secret)) process.exitCode = 1;
if (checks.some(([label, ok]) => !ok && !label.startsWith("Cal.com"))) process.exitCode = 1;

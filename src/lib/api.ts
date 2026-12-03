/**
 * Build-time reads from srabon-api, with quiet fallbacks so the site still builds offline
 * (or before the API is live). The /book form posts from the browser.
 */
export const API = (import.meta.env.PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

async function get<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(API + path, { signal: AbortSignal.timeout(2500), headers: { Accept: "application/json" } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export interface Settings {
  booking_open: boolean; booking_note: string; contact_email: string; whatsapp: string;
  instagram: string; youtube: string; behance: string; announcement: string; announcement_link: string;
}
export interface News { title: string; slug: string; summary: string; body: string; published_at: string }
export interface Faq { group: string; question: string; answer: string }

const defaults: Settings = {
  booking_open: true, booking_note: "", contact_email: "contact@studiosrabon.com", whatsapp: "",
  instagram: "", youtube: "", behance: "", announcement: "", announcement_link: "",
};

let settingsCache: Promise<Settings> | null = null;
export function getSettings(): Promise<Settings> {
  settingsCache ??= get<Partial<Settings>>("/v1/content/settings/", {}).then((s) => ({ ...defaults, ...s }));
  return settingsCache;
}

export async function getNews(): Promise<News[]> {
  const page = await get<{ results?: News[] }>("/v1/content/news/", {});
  return page.results ?? [];
}

export async function getFaq(group?: string): Promise<Faq[]> {
  return get<Faq[]>("/v1/content/faq/" + (group ? `?group=${group}` : ""), []);
}

export function socials(s: Settings) {
  const out: { label: string; href: string }[] = [];
  if (s.instagram) out.push({ label: "Instagram", href: s.instagram });
  if (s.youtube) out.push({ label: "YouTube", href: s.youtube });
  if (s.behance) out.push({ label: "Behance", href: s.behance });
  if (s.whatsapp) out.push({ label: "WhatsApp", href: `https://wa.me/${s.whatsapp.replace(/\D/g, "")}` });
  return out;
}

export const dateLong = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

import { getSupabaseClient } from "@/lib/supabase";

export const BOT_URL = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL ?? "https://t.me/safa_ai_course_bot";

function randId(): string {
  let s = "";
  for (let i = 0; i < 16; i++) s += Math.floor(Math.random() * 10);
  return s;
}

function getCookie(name: string): string {
  const v = `; ${document.cookie}`;
  const p = v.split(`; ${name}=`);
  return p.length === 2 ? (p.pop()?.split(";").shift() ?? "") : "";
}

function createFbpFallback(): string {
  const ts = Math.floor(Date.now() / 1000);
  let r = "";
  for (let i = 0; i < 10; i++) r += Math.floor(Math.random() * 10);
  return `fb.1.${ts}.${r}`;
}

function setFbpCookie(value: string) {
  const maxAge = 90 * 24 * 60 * 60;
  document.cookie = `_fbp=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function ensureFbp(): string {
  let fbp = getCookie("_fbp");
  if (!fbp) {
    fbp = createFbpFallback();
    setFbpCookie(fbp);
  }
  return fbp;
}

function getDeviceInfo(): string {
  const ua = navigator.userAgent || "";
  let os = "Unknown";
  if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPod/i.test(ua)) os = "iOS";
  else if (/iPad/i.test(ua)) os = "iPadOS";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Unknown";
  if (/Edg\/|Edge/i.test(ua)) browser = "Edge";
  else if (/OPR|Opera/i.test(ua)) browser = "Opera";
  else if (/Chrome/i.test(ua) && !/Edg|OPR/i.test(ua)) browser = "Chrome";
  else if (/Safari/i.test(ua) && !/Chrome|Chromium/i.test(ua)) browser = "Safari";
  else if (/Firefox|FxiOS/i.test(ua)) browser = "Firefox";

  return `${os} ${browser}`;
}

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
    fbclid: params.get("fbclid") || "",
  };
}

async function getGeoData(): Promise<{ ip_address: string; city: string; state: string }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch("https://get.geojs.io/v1/ip/geo.json", { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return { ip_address: "", city: "", state: "" };
    const data = await res.json();
    return {
      ip_address: data?.ip ? String(data.ip) : "",
      city: data?.city ? String(data.city) : "",
      state: data?.region ? String(data.region) : "",
    };
  } catch {
    return { ip_address: "", city: "", state: "" };
  }
}

let attributionId: string | null = null;
let hasRun = false;

export function getAttributionId(): string {
  if (attributionId) return attributionId;

  try {
    const stored = sessionStorage.getItem("attribution_id");
    if (stored) {
      attributionId = stored;
      return stored;
    }
  } catch {
    // Ignore session storage access errors in hardened browsers.
  }

  const id = randId();
  attributionId = id;
  try {
    sessionStorage.setItem("attribution_id", id);
  } catch {
    // Ignore session storage write errors.
  }
  return id;
}

export function getBotLink(): string {
  const id = getAttributionId();
  return `${BOT_URL}?start=${id}`;
}

export async function runAttribution() {
  if (hasRun) return;
  hasRun = true;

  const supabase = getSupabaseClient();
  if (!supabase) return;

  const id = getAttributionId();
  const { data: existing } = await supabase
    .from("attribution_logs")
    .select("id")
    .eq("id", id)
    .maybeSingle();

  if (existing) return;

  const utms = getUtmParams();
  const fbp = ensureFbp();
  const fbc = utms.fbclid ? `fb.1.${Math.floor(Date.now() / 1000)}.${utms.fbclid}` : "";

  const row = {
    id,
    ip_address: "",
    city: "",
    state: "",
    device: getDeviceInfo(),
    fbp,
    fbc,
    fbclid: utms.fbclid,
    user_agent: navigator.userAgent || "",
    utm_source: utms.utm_source,
    utm_medium: utms.utm_medium,
    utm_campaign: utms.utm_campaign,
    utm_term: utms.utm_term,
    utm_content: utms.utm_content,
  };

  const { error } = await supabase.from("attribution_logs").insert([row]);
  if (error) return;

  const geo = await getGeoData();
  if (geo.ip_address || geo.city || geo.state) {
    await supabase
      .from("attribution_logs")
      .update({ ip_address: geo.ip_address, city: geo.city, state: geo.state })
      .eq("id", id);
  }
}

export function trackBotClicked() {
  if (typeof window !== "undefined" && typeof (window as { fbq?: (...args: unknown[]) => void }).fbq === "function") {
    (window as { fbq?: (...args: unknown[]) => void }).fbq?.("track", "BotClicked");
  }
}

interface SubmitLeadInput {
  fullName: string;
  phoneNumber: string;
  pagePath: string;
}

export async function submitLead(input: SubmitLeadInput) {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  const id = getAttributionId();
  const payload = {
    full_name: input.fullName.trim(),
    phone_number: input.phoneNumber.trim(),
    attribution_id: id,
    page_path: input.pagePath,
    created_at: new Date().toISOString(),
  };

  const { data: updatedRows, error: updateError } = await supabase
    .from("attribution_logs")
    .update({ new_landing_data: JSON.stringify(payload) })
    .eq("id", id)
    .select("id");

  if (updateError) throw updateError;

  if (!updatedRows || updatedRows.length === 0) {
    const { error: insertError } = await supabase.from("attribution_logs").insert([
      {
        id,
        new_landing_data: JSON.stringify(payload),
      },
    ]);
    if (insertError) throw insertError;
  }

  if (typeof window !== "undefined" && typeof (window as { fbq?: (...args: unknown[]) => void }).fbq === "function") {
    (window as { fbq?: (...args: unknown[]) => void }).fbq?.("track", "Lead", {
      content_name: "Lead Modal",
      attribution_id: id,
    });
  }
}

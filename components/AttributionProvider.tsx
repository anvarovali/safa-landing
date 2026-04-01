"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BOT_URL, getBotLink, runAttribution, submitLead, trackBotClicked } from "@/lib/attribution";

interface AttributionContextValue {
  botLink: string;
  openLeadModal: () => void;
}

const AttributionContext = createContext<AttributionContextValue>({
  botLink: "https://t.me/safa_ai_course_bot",
  openLeadModal: () => {},
});

export function useAttribution() {
  return useContext(AttributionContext);
}

export default function AttributionProvider({ children }: { children: React.ReactNode }) {
  const [botLink, setBotLink] = useState("https://t.me/safa_ai_course_bot");
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    setBotLink(getBotLink());
    runAttribution().catch(() => undefined);

    function handleClick(event: MouseEvent) {
      let el = event.target as HTMLElement | null;
      while (el && el !== document.body) {
        if (el.nodeName === "A" && (el as HTMLAnchorElement).href) {
          const href = (el as HTMLAnchorElement).href;
          if (href.includes(BOT_URL)) {
            trackBotClicked();
          }
          break;
        }
        el = el.parentNode as HTMLElement | null;
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function openLeadModal() {
    setErrorText("");
    setIsOpen(true);
  }

  function closeLeadModal() {
    if (isSubmitting) return;
    setIsOpen(false);
  }

  async function onLeadSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorText("");

    const cleanName = fullName.trim();
    const cleanPhone = phoneNumber.trim();
    if (!cleanName || !cleanPhone) {
      setErrorText("Ism va telefon raqamni to'ldiring.");
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLead({
        fullName: cleanName,
        phoneNumber: cleanPhone,
        pagePath: window.location.pathname,
      });
      trackBotClicked();
      window.location.href = botLink;
    } catch {
      setErrorText("Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const value = useMemo(
    () => ({
      botLink,
      openLeadModal,
    }),
    [botLink]
  );

  return (
    <AttributionContext.Provider value={value}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-md rounded-2xl bg-[var(--bg-card-elevated)] p-6 shadow-2xl border border-[var(--border-subtle)]">
            <h3 className="font-display text-2xl font-bold text-white">Yana bir qadam</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Iltimos, ismingiz va telefon raqamingizni kiriting. Shundan so'ng siz Telegram botga yo'naltirilasiz.
            </p>

            <form className="mt-5 space-y-4" onSubmit={onLeadSubmit}>
              <div>
                <label className="mb-1 block text-sm text-[var(--text-secondary)]">Ismingiz</label>
                <input
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-white outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  placeholder="Masalan: Ali Valiyev"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-[var(--text-secondary)]">Telefon raqam</label>
                <input
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-white outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  placeholder="+998 90 123 45 67"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>

              {errorText ? <p className="text-sm text-red-500">{errorText}</p> : null}

              <div className="mt-2 flex gap-3">
                <button
                  type="button"
                  onClick={closeLeadModal}
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] px-4 py-3 font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-card)]"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl bg-[var(--accent-bright)] px-4 py-3 font-semibold text-[#0A0A0A] disabled:opacity-70"
                >
                  {isSubmitting ? "Yuborilmoqda..." : "Davom etish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AttributionContext.Provider>
  );
}

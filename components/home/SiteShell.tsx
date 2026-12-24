"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { DonateModal } from "@/components/home/Modals";
import { useLanguage } from "@/components/LanguageContext";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { HTML_LANG } from "@/lib/routes";
import { saveToLocalStorage } from "@/lib/utils";

export const DONATE_KEY = "converter-donate-last-prompted";

interface ShellActions {
  openDonate: () => void;
}

const ShellContext = createContext<ShellActions | null>(null);

export function useSiteShell(): ShellActions {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useSiteShell must be used inside <SiteShell>");
  return ctx;
}

/** Header, footer and the donate dialog shared by every page. */
export function SiteShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  const { locale } = useLanguage();
  const { isHome } = useHomeAnchors();
  const [donateOpen, setDonateOpen] = useState(false);

  const openDonate = useCallback(() => setDonateOpen(true), []);
  const closeDonate = useCallback(() => {
    setDonateOpen(false);
    saveToLocalStorage(DONATE_KEY, String(Date.now()));
  }, []);

  const actions = useMemo(() => ({ openDonate }), [openDonate]);

  return (
    <ShellContext.Provider value={actions}>
      {/* The root layout is Uzbek; /ru, /en and /uz-cyrl say so in their own HTML. */}
      <div lang={isHome ? HTML_LANG[locale] : undefined} className="flex flex-col min-h-screen w-full max-w-full overflow-x-clip">
        <SiteHeader onDonate={openDonate} wide={wide} />
        {children}
        <SiteFooter onDonate={openDonate} />
      </div>
      <DonateModal open={donateOpen} onClose={closeDonate} />
    </ShellContext.Provider>
  );
}

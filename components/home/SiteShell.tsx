"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { DonateModal } from "@/components/home/Modals";
import { useLanguage } from "@/components/LanguageContext";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { track } from "@/lib/analytics";
import type { DonateSource } from "@/lib/donate";
import { HTML_LANG } from "@/lib/routes";
import { saveToLocalStorage } from "@/lib/utils";

export const DONATE_KEY = "converter-donate-last-prompted";

interface ShellActions {
  openDonate: (source: DonateSource) => void;
}

const ShellContext = createContext<ShellActions | null>(null);

export function useSiteShell(): ShellActions {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useSiteShell must be used inside <SiteShell>");
  return ctx;
}

/** Header, footer and the donate dialog shared by every page. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  const { isHome } = useHomeAnchors();
  const [donateFrom, setDonateFrom] = useState<DonateSource | null>(null);

  const openDonate = useCallback((source: DonateSource) => {
    setDonateFrom(source);
    track("donate_opened", { source });
  }, []);
  const closeDonate = useCallback(() => {
    setDonateFrom(null);
    saveToLocalStorage(DONATE_KEY, String(Date.now()));
  }, []);

  const actions = useMemo(() => ({ openDonate }), [openDonate]);

  return (
    <ShellContext.Provider value={actions}>
      {/* The root layout is Uzbek; /ru, /en and /uz-cyrl say so in their own HTML. */}
      <div lang={isHome ? HTML_LANG[locale] : undefined} className="flex flex-col min-h-screen w-full max-w-full overflow-x-clip">
        <SiteHeader onDonate={() => openDonate("header")} />
        {children}
        <SiteFooter />
      </div>
      <DonateModal source={donateFrom} onClose={closeDonate} />
    </ShellContext.Provider>
  );
}

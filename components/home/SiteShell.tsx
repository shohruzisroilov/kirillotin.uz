"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { ContactModal, DonateModal } from "@/components/home/Modals";
import { saveToLocalStorage } from "@/lib/utils";

export const DONATE_KEY = "converter-donate-last-prompted";

interface ShellActions {
  openContact: () => void;
  openDonate: () => void;
}

const ShellContext = createContext<ShellActions | null>(null);

export function useSiteShell(): ShellActions {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useSiteShell must be used inside <SiteShell>");
  return ctx;
}

/** Header, footer and the contact/donate dialogs shared by every page. */
export function SiteShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openDonate = useCallback(() => setDonateOpen(true), []);
  const closeDonate = useCallback(() => {
    setDonateOpen(false);
    saveToLocalStorage(DONATE_KEY, String(Date.now()));
  }, []);

  const actions = useMemo(() => ({ openContact, openDonate }), [openContact, openDonate]);

  return (
    <ShellContext.Provider value={actions}>
      <div className="flex flex-col min-h-screen w-full max-w-full overflow-x-clip">
        <SiteHeader onContact={openContact} onDonate={openDonate} wide={wide} />
        {children}
        <SiteFooter onDonate={openDonate} />
      </div>
      <ContactModal open={contactOpen} onClose={closeContact} />
      <DonateModal open={donateOpen} onClose={closeDonate} />
    </ShellContext.Provider>
  );
}

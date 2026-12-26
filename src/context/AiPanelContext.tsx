import { createContext, useState, type ReactNode } from 'react';

export interface AiPanelCtx {
  open: boolean;
  openPanel: () => void;
  closePanel: () => void;
}

export const AiPanelContext = createContext<AiPanelCtx | null>(null);

export function AiPanelProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <AiPanelContext.Provider
      value={{ open, openPanel: () => setOpen(true), closePanel: () => setOpen(false) }}
    >
      {children}
    </AiPanelContext.Provider>
  );
}

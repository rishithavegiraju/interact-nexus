import { useContext } from 'react';
import { AiPanelContext } from '@/context/AiPanelContext';

export function useAiPanel() {
  const ctx = useContext(AiPanelContext);
  if (!ctx) throw new Error('useAiPanel must be used within AiPanelProvider');
  return ctx;
}

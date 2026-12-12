import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { defaultTranscript } from './data/farm';

export type Dir = 'push' | 'pop' | 'up' | 'fade' | 'none';
export type Entry = { id: string; params?: Record<string, string>; key: number };

// 진료 부탁(W2-8 → W2-11)에서 고른 값 — 마지막 요청서까지 이어짐
export type Draft = {
  cow: string;
  symptoms: string[];
  onset: string;
  transcript: string;
  voiceSec: number;
  extraVideo: boolean;
  method: '방문 진료' | '원격 상담 먼저';
  time: string;
};
const initialDraft: Draft = {
  cow: '3087', symptoms: ['식욕 부진', '기립 불능', '발열'], onset: '어제', transcript: defaultTranscript,
  voiceSec: 18, extraVideo: false, method: '방문 진료', time: '오늘 오후',
};

type Nav = {
  stack: Entry[];
  top: Entry;
  dir: Dir;
  push: (id: string, params?: Record<string, string>, dir?: Dir) => void;
  replace: (id: string, params?: Record<string, string>, dir?: Dir) => void;
  back: () => void;
  popTo: (id: string) => void;
  tab: (id: string) => void;
  home: (toast?: string) => void;
  draft: Draft;
  setDraft: (d: Partial<Draft>) => void;
  resetDraft: () => void;
  toast: string | null;
  showToast: (t: string) => void;
};

const Ctx = createContext<Nav | null>(null);
export const useNav = () => useContext(Ctx)!;

let k = 1;
const HOME = 'W2-1';

function fromHash(): Entry[] {
  const m = location.hash.match(/^#\/([^?]+)(?:\?(.*))?/);
  const base: Entry = { id: HOME, key: k++ };
  if (!m || m[1] === HOME) return [base];
  const params = m[2] ? Object.fromEntries(new URLSearchParams(m[2])) : undefined;
  return [base, { id: decodeURIComponent(m[1]), params, key: k++ }];
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Entry[]>(fromHash);
  const [dir, setDir] = useState<Dir>('none');
  const [draft, setDraftState] = useState<Draft>(initialDraft);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>(0);
  const top = stack[stack.length - 1];

  useEffect(() => {
    const q = top.params ? '?' + new URLSearchParams(top.params).toString() : '';
    history.replaceState(null, '', `#/${top.id}${q}`);
  }, [top]);

  const push = useCallback((id: string, params?: Record<string, string>, d: Dir = 'push') => {
    setDir(d); setStack((s) => [...s, { id, params, key: k++ }]);
  }, []);
  const replace = useCallback((id: string, params?: Record<string, string>, d: Dir = 'fade') => {
    setDir(d); setStack((s) => [...s.slice(0, -1), { id, params, key: k++ }]);
  }, []);
  const back = useCallback(() => {
    setDir('pop'); setStack((s) => (s.length > 1 ? s.slice(0, -1) : [{ id: HOME, key: k++ }]));
  }, []);
  const popTo = useCallback((id: string) => {
    setDir('pop');
    setStack((s) => { const i = s.map((e) => e.id).lastIndexOf(id); return i >= 0 ? s.slice(0, i + 1) : [...s, { id, key: k++ }]; });
  }, []);
  const tab = useCallback((id: string) => { setDir('fade'); setStack([{ id, key: k++ }]); }, []);
  const showToast = useCallback((t: string) => {
    setToast(null);
    window.clearTimeout(toastTimer.current);
    requestAnimationFrame(() => setToast(t));
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  }, []);
  const home = useCallback((t?: string) => { setDir('pop'); setStack([{ id: HOME, key: k++ }]); if (t) showToast(t); }, [showToast]);
  const setDraft = useCallback((d: Partial<Draft>) => setDraftState((p) => ({ ...p, ...d })), []);
  const resetDraft = useCallback(() => setDraftState(initialDraft), []);

  const value = useMemo(() => ({ stack, top, dir, push, replace, back, popTo, tab, home, draft, setDraft, resetDraft, toast, showToast }),
    [stack, top, dir, push, replace, back, popTo, tab, home, draft, setDraft, resetDraft, toast, showToast]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

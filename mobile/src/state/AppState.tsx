import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AgeGroup, Lang } from '../data/types';
import { translate } from '../i18n/strings';
import { EMPTY_PROGRESS, Progress, recordActivity, toggleFavorite } from '../lib/progress';

export interface Settings { lang: Lang; age: AgeGroup; onboarded: boolean; sound: boolean; reminder: boolean; calm: boolean }
const DEFAULT: Settings = { lang: 'en', age: '2-3', onboarded: false, sound: true, reminder: false, calm: false };
const KEY = 'lgk.v1';

interface Ctx {
  ready: boolean;
  settings: Settings;
  progress: Progress;
  setSettings: (s: Partial<Settings>) => void;
  t: (key: string) => string;
  log: (kind: string, id: string, stars?: number) => void;
  fav: (key: string) => void;
  resetProgress: () => void;
}
const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setS] = useState<Settings>(DEFAULT);
  const [progress, setP] = useState<Progress>(EMPTY_PROGRESS);
  const loaded = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const d = JSON.parse(raw);
          setS({ ...DEFAULT, ...d.settings });
          setP({ ...EMPTY_PROGRESS, ...d.progress });
        }
      })
      .catch(() => undefined)
      .finally(() => { loaded.current = true; setReady(true); });
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    AsyncStorage.setItem(KEY, JSON.stringify({ settings, progress })).catch(() => undefined);
  }, [settings, progress]);

  const setSettings = useCallback((s: Partial<Settings>) => setS((p) => ({ ...p, ...s })), []);
  const t = useCallback((key: string) => translate(settings.lang, key), [settings.lang]);
  const log = useCallback((kind: string, id: string, stars = 0) => setP((p) => recordActivity(p, kind, id, stars)), []);
  const fav = useCallback((key: string) => setP((p) => toggleFavorite(p, key)), []);
  const resetProgress = useCallback(() => setP(EMPTY_PROGRESS), []);

  const value = useMemo(
    () => ({ ready, settings, progress, setSettings, t, log, fav, resetProgress }),
    [ready, settings, progress, setSettings, t, log, fav, resetProgress],
  );
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp(): Ctx {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
}

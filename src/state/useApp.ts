import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addExamResult,
  addAttempt,
  completeLesson,
  defaultState,
  exportStateJson,
  loadState,
  parseStateJson,
  saveState,
  setFlashcardStatus,
  toggleBookmark,
  updateNote,
  type AppState,
} from '../lib/storage';

export interface AppApi {
  state: AppState;
  update: (fn: (s: AppState) => AppState) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (text: string) => void;
}

export function useAppState(): AppApi {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.settings.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.settings.theme === 'dark' ? '#070b12' : '#ffffff');
  }, [state.settings.theme]);

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);

  const reset = useCallback(() => {
    if (window.confirm('Xoá toàn bộ dữ liệu học tập trên trình duyệt?')) setState(defaultState());
  }, []);

  const exportJson = useCallback(() => exportStateJson(state), [state]);

  const importJson = useCallback((text: string) => {
    try {
      setState(parseStateJson(text));
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Không đọc được tệp dữ liệu.');
    }
  }, []);

  return useMemo(
    () => ({ state, update, reset, exportJson, importJson }),
    [state, update, reset, exportJson, importJson],
  );
}
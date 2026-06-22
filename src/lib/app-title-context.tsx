import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getTitle } from './data-access-config';

const DEFAULT_TITLE = 'PolyShopping';

const AppTitleContext = createContext<string>(DEFAULT_TITLE);

export function AppTitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState(DEFAULT_TITLE);

  useEffect(() => {
    let active = true;
    getTitle()
      .then((value) => {
        if (active) setTitle(value);
      })
      .catch(() => {
        // Keep the default title on failure so the UI never breaks.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <AppTitleContext.Provider value={title}>
      {children}
    </AppTitleContext.Provider>
  );
}

export function useAppTitle(): string {
  return useContext(AppTitleContext);
}

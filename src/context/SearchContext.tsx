import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';

interface SearchContextValue {
  query: string;
  setQuery: (q: string) => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const location = useLocation();

  // Clear the search whenever the user navigates to a different page,
  // so the previous page's query doesn't leak into a different context.
  useEffect(() => {
    setQuery('');
  }, [location.pathname]);

  return (
    <SearchContext.Provider value={{ query, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
}
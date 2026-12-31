import { useCallback, useRef, useState } from 'react';

type Stored<T> = { key: string, value: T };

/**
 * Runs a request on demand. Data, errors and the loading state are stored with a
 * key describing the inputs, so they are only visible while the inputs match.
 * Only the latest request is allowed to store its outcome.
 */
export const useKeyedRequest = <T,>(key: string, request: () => Promise<T>) => {
  const [data, setData] = useState<Stored<T> | null>(null);
  const [error, setError] = useState<Stored<string> | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const latestRef = useRef(0);

  /** Resolves to true if this request's data was stored. */
  const run = useCallback(async () => {
    const id = ++latestRef.current;
    setError(null);
    setLoadingKey(key);
    try {
      const value = await request();
      if (id !== latestRef.current) return false;
      setData({ key, value });
      return true;
    } catch (e) {
      if (id === latestRef.current) setError({ key, value: (e as Error).message });
      return false;
    } finally {
      if (id === latestRef.current) setLoadingKey(null);
    }
  }, [key, request]);

  return {
    data: data?.key === key ? data.value : null,
    error: error?.key === key ? error.value : null,
    isLoading: loadingKey === key,
    run,
  };
};

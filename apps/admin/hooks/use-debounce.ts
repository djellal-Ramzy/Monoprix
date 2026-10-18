import { useEffect, useState } from 'react';

/**
 * Debounces a value by the specified delay (in milliseconds).
 *
 * Useful for delaying API search calls while the user is still typing.
 *
 * @example
 * const debouncedSearch = useDebounce(searchInput, 400);
 * // Use debouncedSearch as the `search` param in an RTK Query hook
 */
export function useDebounce<T>(value: T, delay: number = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

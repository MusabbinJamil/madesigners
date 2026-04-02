import { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce';

export default function SearchInput() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    // Simulated API call — only fires after 400ms of no typing
    console.log(`Searching for: ${debouncedQuery}`);
    setResults([
      `Result for "${debouncedQuery}" #1`,
      `Result for "${debouncedQuery}" #2`,
      `Result for "${debouncedQuery}" #3`,
    ]);
  }, [debouncedQuery]);

  return (
    <div style={{ padding: 20 }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to search (debounced at 400ms)..."
        style={{ width: 300, padding: 8, fontSize: 16 }}
      />
      <p style={{ color: '#888', fontSize: 12 }}>
        Raw value: "{query}" | Debounced: "{debouncedQuery}"
      </p>
      <ul>
        {results.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
}

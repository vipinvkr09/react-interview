import React, { useState, useEffect } from 'react';
import useDebounce from './useDebounce';

const Search = () => {
  const [query, setQuery] = useState('');
  //custom hook example
  const debounceQuery = useDebounce(query, 5000);

  useEffect(() => {
    if (!debounceQuery.trim()) return;
    // triggger api search
    console.log(`debounceQuery: ${debounceQuery}`);
  }, [debounceQuery]);

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

export default Search;

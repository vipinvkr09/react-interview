import React, { useState, useEffect } from 'react';

const useDebounce = (value, delay = 400) => {
  const [debounceQuery, setDebounceQuery] = useState('');
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebounceQuery(value);
    }, delay);
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debounceQuery;
};

export default useDebounce;

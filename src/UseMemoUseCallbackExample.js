import React, { useState, useEffect, useCallback, useMemo } from 'react';

export const SquareBadge = React.memo(({ value }) => {
  console.log('Rendering Square Badge');
  return <p>Square : {value}</p>;
});

export const ActionButton = React.memo(({ onAction, label }) => {
  console.log(`Rendering ${label}`);
  return <button onClick={onAction}>{label}</button>;
});

const UseMemoUseCallbackExample = () => {
  const [number, setNumber] = useState(0);
  const [count, setCount] = useState(0);

  //usememo is to memoize a derived value. it is called on when number changes else returns memoized value
  const calcSquare = useMemo(() => {
    console.log('Computing square');
    return { input: number, square: number * number };
  }, [number]);
  // if i dont use usecallback then when i change number this method gets called
  const logCount = useCallback(() => {
    console.log(`count is ${count}`);
  }, [count]);
  // const logCount = () => {
  //   console.log(`count is ${count}`);
  // };
  useEffect(() => {
    logCount();
  }, [logCount]);

  //usecallback to memoize function reference
  //if usecallback is not used then when increment is clicked new function reference gets created which in turn rerenders actionbutton
  const handleReset = useCallback(() => {
    setCount(0);
  }, []);
  // const handleReset = () => {
  //   setCount(0);
  // };
  const handleNumberChange = (e) => {
    const raw = e.target.value;
    setNumber(raw === '' ? 0 : Number(raw));
  };
  return (
    <div>
      <input type="number" value={number} onChange={handleNumberChange} />
      <SquareBadge value={calcSquare.square} />
      <p> Count is {count} </p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <ActionButton onAction={handleReset} label="Reset Count" />
    </div>
  );
};

export default UseMemoUseCallbackExample;

import { useEffect, useRef, useState } from 'react';

export function useTurnTimer(onTimeout) {
  const [time, setTime] = useState(60);
  const [running, setRunning] = useState(false);
  const timeoutRef = useRef(onTimeout);

  useEffect(() => {
    timeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!running) return undefined;

    const id = setInterval(() => {
      setTime(current => {
        if (current <= 0) {
          clearInterval(id);
          setRunning(false);
          timeoutRef.current();
          return 60;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  function toggle() {
    setRunning(current => !current);
  }

  return { time, running, toggle };
}

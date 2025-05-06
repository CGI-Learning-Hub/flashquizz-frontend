import { useCallback, useEffect, useState } from "react";

interface IUseCountdownPlayerOptions {
  initialCount?: number;
  onComplete?: () => void;
}

export const useCountdownPlayer = ({ initialCount = 0, onComplete }: IUseCountdownPlayerOptions = {}) => {
  const [count, setCount] = useState<number>(initialCount);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);

      return () => {
        clearTimeout(timer);
      };
    } else if (count === 0) {
      if (onComplete) {
        onComplete();
      }
    }
  }, [count, onComplete]);

  const startCountdown = useCallback((duration: number) => {
    setCount(duration);
  }, []);

  const resetCountdown = useCallback(() => {
    setCount(initialCount);
  }, [initialCount]);

  return {
    count,
    startCountdown,
    resetCountdown,
  };
};

import { useEffect, useState } from "react";

export function useDelayedFlag(active, delay = 200) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active) {
      setReady(false);
      return;
    }

    const timer = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(timer);
  }, [active, delay]);

  return active && ready;
}
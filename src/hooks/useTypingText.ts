import { useEffect, useRef, useState } from "react";

export function useTypingText(
  fullText: string,
  opts: { msPerChar?: number; enabled?: boolean; onComplete?: () => void }
) {
  const msPerChar = opts.msPerChar ?? 42;
  const enabled = opts.enabled ?? true;
  const onCompleteRef = useRef(opts.onComplete);
  onCompleteRef.current = opts.onComplete;
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!enabled) {
      setShown("");
      return;
    }
    setShown("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(fullText.slice(0, i));
      if (i >= fullText.length) {
        window.clearInterval(id);
        onCompleteRef.current?.();
      }
    }, msPerChar);
    return () => window.clearInterval(id);
  }, [fullText, enabled, msPerChar]);

  return shown;
}

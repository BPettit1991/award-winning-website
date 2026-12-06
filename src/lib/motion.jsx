import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MotionContext = createContext({ motionOk: false, paused: false, toggle: () => {} });
const KEY = "rc-motion-paused";

// Storage can be blocked (private mode, embedded frames). The choice then lasts for the visit only.
const readPaused = () => {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};
// The choice is only remembered between visits when the visitor has switched on "Preferences" in the
// cookie settings. Without that it still works, for this visit only.
const mayRemember = () => {
  try {
    return Boolean(JSON.parse(window.localStorage.getItem("rc_cookie_consent_v1") || "null")?.preferences);
  } catch {
    return false;
  }
};
const writePaused = (paused) => {
  try {
    if (!mayRemember()) return;
    window.localStorage.setItem(KEY, paused ? "1" : "0");
  } catch {
    // nothing to do: the in-memory state still applies
  }
};

// Motion runs only when the visitor has not asked the OS for reduced motion
// and has not pressed "Pause motion" in the dock. Server render assumes no motion,
// so the page is complete and readable before any script runs.
export const MotionProvider = ({ children }) => {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setPaused(readPaused());
    setReady(true);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const motionOk = ready && !reduced && !paused;

  useEffect(() => {
    document.documentElement.dataset.motion = motionOk ? "on" : "off";
    // Pinned sections change height with the motion setting, so scroll positions must be measured again.
    ScrollTrigger.refresh();
  }, [motionOk]);

  const value = useMemo(
    () => ({
      motionOk,
      paused: paused || reduced,
      toggle: () =>
        setPaused((p) => {
          const next = reduced ? false : !p;
          writePaused(next);
          if (reduced) setReduced(false);
          return next;
        }),
    }),
    [motionOk, paused, reduced]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useMotion = () => useContext(MotionContext);

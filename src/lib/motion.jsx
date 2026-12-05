import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MotionContext = createContext({ motionOk: false, paused: false, toggle: () => {} });
const KEY = "rc-motion-paused";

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
    setPaused(window.localStorage.getItem(KEY) === "1");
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
          window.localStorage.setItem(KEY, next ? "1" : "0");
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

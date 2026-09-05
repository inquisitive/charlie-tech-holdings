import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * A single boolean the whole page can trust: `motionOff`.
 *
 * It is true when EITHER the operating system requests reduced motion OR the
 * visitor has pressed "Skip motion". Every scrubbed timeline, parallax layer
 * and dramatic transition reads this and degrades to a simple fade / static
 * layout. This keeps the accessibility contract in one place.
 */
interface MotionState {
  /** OS-level prefers-reduced-motion. */
  systemReduced: boolean;
  /** Visitor pressed the in-page control. */
  userSkipped: boolean;
  /** The value components should actually branch on. */
  motionOff: boolean;
  toggleSkip: () => void;
  setSkip: (v: boolean) => void;
}

const MotionContext = createContext<MotionState | null>(null);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(false);
  const [userSkipped, setUserSkipped] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const value = useMemo<MotionState>(
    () => ({
      systemReduced,
      userSkipped,
      motionOff: systemReduced || userSkipped,
      toggleSkip: () => setUserSkipped((v) => !v),
      setSkip: setUserSkipped,
    }),
    [systemReduced, userSkipped],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion(): MotionState {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error("useMotion must be used within <MotionProvider>");
  return ctx;
}

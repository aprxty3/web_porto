import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  createAudioEngine,
  isAudioContextSupported,
  type AudioEngine,
} from "@/lib/audio/engine";
import { nextSoundState, type SoundState } from "@/lib/audio/soundState";

export type SoundContextValue = {
  state: SoundState;
  supported: boolean;
  enable: () => Promise<void>;
  disable: () => void;
  tick: () => void;
};

const noopAsync = async () => undefined;
const noop = () => undefined;

const defaultSoundContext: SoundContextValue = {
  state: "off",
  supported: false,
  enable: noopAsync,
  disable: noop,
  tick: noop,
};

const SoundContext = createContext<SoundContextValue>(defaultSoundContext);

const emptySubscribe = () => () => undefined;

export function SoundProvider({ children }: { children: ReactNode }) {
  const clientSupported = useSyncExternalStore(
    emptySubscribe,
    isAudioContextSupported,
    () => false,
  );
  const [runtimeUnsupported, setRuntimeUnsupported] = useState(false);
  const [state, setState] = useState<SoundState>("off");
  const stateRef = useRef<SoundState>("off");
  const engineRef = useRef<AudioEngine | null>(null);

  const supported = clientSupported && !runtimeUnsupported;

  const getEngine = useCallback((): AudioEngine => {
    engineRef.current ??= createAudioEngine();
    return engineRef.current;
  }, []);

  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      const event = document.hidden ? "hidden" : "visible";
      const prev = stateRef.current;
      const next = nextSoundState(prev, event);
      if (next === prev) return;

      stateRef.current = next;
      setState(next);

      const engine = engineRef.current;
      if (!engine) return;

      if (next === "suspended") {
        engine.suspend();
      } else if (next === "on" && prev === "suspended") {
        engine.resume();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const enable = useCallback(async () => {
    if (!supported) return;

    const engine = getEngine();
    await engine.start();

    if (!engine.supported) {
      setRuntimeUnsupported(true);
      stateRef.current = "off";
      setState("off");
      return;
    }

    if (!engine.enabled) {
      stateRef.current = "off";
      setState("off");
      return;
    }

    const next = nextSoundState(stateRef.current, "enable");
    stateRef.current = next;
    setState(next);
  }, [getEngine, supported]);

  const disable = useCallback(() => {
    engineRef.current?.setEnabled(false);
    const next = nextSoundState(stateRef.current, "disable");
    stateRef.current = next;
    setState(next);
  }, []);

  const tick = useCallback(() => {
    if (stateRef.current !== "on") return;
    engineRef.current?.tick();
  }, []);

  // Every click gets a short tick once the soundtrack is running, so the page answers the pointer.
  useEffect(() => {
    if (state !== "on") return;
    const onPointerDown = () => engineRef.current?.tick();
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [state]);

    const value = useMemo<SoundContextValue>(
    () => ({
      state,
      supported,
      enable,
      disable,
      tick,
    }),
    [state, supported, enable, disable, tick],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  return useContext(SoundContext);
}

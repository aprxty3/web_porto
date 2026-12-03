export type DeviceEnv = {
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
};

type NavigatorWithDevice = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

export function canRunHeroScene(env: DeviceEnv): boolean {
  if (env.reducedMotion || env.saveData || !env.webgl) {
    return false;
  }
  // Only clearly weak hardware falls back to the poster. iPhone Safari reports 4 cores and no
  // deviceMemory, so a "<= 4" rule would wrongly send every iPhone to the static image.
  if (typeof env.deviceMemory === "number" && env.deviceMemory <= 2) {
    return false;
  }
  if (
    typeof env.hardwareConcurrency === "number" &&
    env.hardwareConcurrency <= 2
  ) {
    return false;
  }
  return true;
}

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { powerPreference: "high-performance" }) ??
      canvas.getContext("webgl", { powerPreference: "high-performance" });
    if (!gl) return false;
    // Release the probe context immediately so we do not hold an extra WebGL context slot.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function readDeviceEnv(): Parameters<typeof canRunHeroScene>[0] {
  if (typeof window === "undefined") {
    return {
      reducedMotion: true,
      saveData: false,
      webgl: false,
    };
  }

  const nav = navigator as NavigatorWithDevice;
  const reducedMotion =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
  const saveData = Boolean(nav.connection?.saveData);
  const deviceMemory =
    typeof nav.deviceMemory === "number" && Number.isFinite(nav.deviceMemory)
      ? nav.deviceMemory
      : undefined;
  const hardwareConcurrency =
    typeof nav.hardwareConcurrency === "number" &&
    Number.isFinite(nav.hardwareConcurrency)
      ? nav.hardwareConcurrency
      : undefined;

  return {
    reducedMotion,
    saveData,
    webgl: detectWebGLSupport(),
    deviceMemory,
    hardwareConcurrency,
  };
}

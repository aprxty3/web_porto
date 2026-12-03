export type SoundState = "off" | "on" | "suspended";

export type SoundEvent = "enable" | "disable" | "hidden" | "visible";

export function nextSoundState(
  state: SoundState,
  event: SoundEvent,
): SoundState {
  switch (event) {
    case "enable":
      return "on";
    case "disable":
      return "off";
    case "hidden":
      return state === "on" ? "suspended" : state;
    case "visible":
      return state === "suspended" ? "on" : state;
  }
}

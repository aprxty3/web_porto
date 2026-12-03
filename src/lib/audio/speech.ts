export type Greeting = { text: string; lang: string };

export const GREETINGS: readonly Greeting[] = [
  { text: "Hello", lang: "en-US" },
  { text: "Halo", lang: "id-ID" },
  { text: "Bonjour", lang: "fr-FR" },
  { text: "Ciao", lang: "it-IT" },
  { text: "Olá", lang: "pt-PT" },
  { text: "おはよう", lang: "ja-JP" },
  { text: "Hallå", lang: "sv-SE" },
  { text: "Guten Tag", lang: "de-DE" },
];

type VoiceLike = { lang: string; localService?: boolean };

/** Best voice for a BCP-47 tag: exact match, then same language, preferring on-device voices. */
export function pickVoice<V extends VoiceLike>(voices: readonly V[], lang: string): V | null {
  const exact = voices.filter((v) => v.lang.toLowerCase() === lang.toLowerCase());
  const prefix = lang.split("-")[0]?.toLowerCase() ?? "";
  const sameLanguage = voices.filter((v) => v.lang.toLowerCase().split(/[-_]/)[0] === prefix);
  const pool = exact.length > 0 ? exact : sameLanguage;
  return pool.find((v) => v.localService) ?? pool[0] ?? null;
}

const SPEAK_TIMEOUT_MS = 1600;

/**
 * Speaks one greeting and resolves when it ends. Resolves anyway after a timeout or on any error,
 * so a missing voice or a blocked speech engine never stalls the boot sequence.
 */
export function speakGreeting(greeting: Greeting): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      resolve();
      return;
    }
    const timer = window.setTimeout(resolve, SPEAK_TIMEOUT_MS);
    const done = () => {
      window.clearTimeout(timer);
      resolve();
    };
    try {
      const utterance = new SpeechSynthesisUtterance(greeting.text);
      utterance.lang = greeting.lang;
      utterance.rate = 1.05;
      utterance.volume = 0.9;
      const voice = pickVoice(window.speechSynthesis.getVoices(), greeting.lang);
      if (voice) utterance.voice = voice;
      utterance.onend = done;
      utterance.onerror = done;
      window.speechSynthesis.speak(utterance);
    } catch {
      done();
    }
  });
}

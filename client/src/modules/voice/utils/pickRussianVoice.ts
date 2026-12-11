/**
 * Picks a Russian system voice when available.
 */
export function pickRussianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const byLang = voices.filter(
    (voice) => voice.lang.toLowerCase() === 'ru-ru' || voice.lang.toLowerCase().startsWith('ru'),
  );

  if (byLang.length === 0) {
    return null;
  }

  const preferredNames = ['irina', 'ekaterina', 'milena', 'russian'];
  const preferred = byLang.find((voice) =>
    preferredNames.some((name) => voice.name.toLowerCase().includes(name)),
  );

  return preferred ?? byLang[0] ?? null;
}

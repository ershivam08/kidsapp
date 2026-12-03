import * as Speech from 'expo-speech';
import { Lang } from '../data/types';

/** Speaks text with the device's offline TTS. Only called from explicit taps (never automatically on load). */
export function speak(text: string, lang: Lang, enabled: boolean) {
  if (!enabled || !text) return;
  try {
    Speech.stop();
    Speech.speak(text, { language: lang === 'hi' ? 'hi-IN' : 'en-US', rate: 0.8, pitch: 1.1 });
  } catch {
    /* TTS unavailable: fail silently, visual content still works */
  }
}
export function stopSpeaking() { try { Speech.stop(); } catch { /* ignore */ } }

export type Lang = 'en' | 'hi';
export type AgeGroup = '1-2' | '2-3' | '3-4' | '4-5';
export const AGE_GROUPS: AgeGroup[] = ['1-2', '2-3', '3-4', '4-5'];

export interface Item {
  id: string;
  en: string;
  hi: string;
  /** Emoji used as the on-device illustration (see docs/ASSET_LICENSING.md). */
  art: string;
  category: string;
  /** Minimum age group index (0 = 1-2 yrs). */
  minAge: number;
  /** Optional animal-sound text (onomatopoeia) spoken via device TTS. */
  sound?: { en: string; hi: string };
  /** Example word for letters. */
  example?: { en: string; hi: string; art: string };
}

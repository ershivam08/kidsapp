# Known Limitations (honest list)

**Not built / not as specified**
- No custom illustrations, logo image, splash screen or app icon. Emoji + shape-drawn mascots are used. Animals/body parts etc. are emoji, not "realistic or cartoon illustrations".
- No recorded audio. Pronunciation, animal sounds and rhymes are spoken by on-device TTS. Animal "sounds" are the spoken words (e.g. "Moo"), not real recordings. Hindi voice availability varies by device.
- No video or animation clips and no music activities; rhymes/stories are text + TTS with emoji pictures.
- Persistence uses AsyncStorage (not SQLite).
- The mobile app has **no client for the optional content update**; the backend endpoint `GET /api/public/content?since=` exists and is tested with mocks only.
- "Downloaded vs online-only" is only a static note in the parent screen: everything is built in.
- Letter/number tracing is free drawing over a faint guide; it does not check stroke order or accuracy.
- Saved drawings are stored as vector strokes inside the app (shown as thumbnails), not exported as image files.
- Reduced-motion is a manual parent setting; the OS reduce-motion setting is not read.
- Math module gives addition/subtraction only; "Basic GK" and pattern games are not included.
- Hindi/English number words, vowel/consonant example words (ङ, ञ, ण have none) need native-speaker review.
- No Hindi/English audio is guaranteed to exist on a given phone.
- Admin panel has no user management beyond the first admin.

**Not verified** — see TESTING_REPORT.md (nothing was run on a phone/emulator; MongoDB was not available).

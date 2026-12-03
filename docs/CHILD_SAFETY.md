# Child Safety & Data Disclosure

## Built-in safeguards (verified by code review)
- No ads, subscriptions, purchases, social features, chat, or external links in the child interface.
- Blocked Android permissions: microphone, camera, location, contacts (`app.json`). Only notification permission is requested, and only when a parent turns on the reminder.
- Parent area is behind a parental gate (multiplication question that changes after a wrong answer).
- No timers; wrong answers show "Try again!" and never reduce stars. No streaks, no countdowns, no loss-based rewards.
- Sound plays only after a tap. Haptics only on correct answers. A "calm animations" switch disables shake feedback.
- Backend: admin-only write access, JWT (8 h), bcrypt, rate-limited login, schema validation, upload type/size limits, helmet.

## Before release you must still do
1. Read the current **Google Play Families Policy** and **Apple Kids Category guidelines** and complete each store's questionnaire.
2. Get legal review of India's **Digital Personal Data Protection Act, 2023** and rules (children's data / verifiable parental consent duties) and any other law that applies where you publish (e.g. COPPA, GDPR-K).
3. Have a native Hindi speaker review all Hindi text and pronunciation.
4. Test with real children and parents.

This project makes **no claim** of regulatory compliance.

# Checking the Catalan (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Both the Catalan and
the Spanish are new: there is no course for English speakers behind this one.

## What to look for

1. **Would a Catalan speaker actually say it this way?** The course teaches everyday Catalan, as spoken in and around Barcelona and Girona.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (bona tarda: BÒ-na TAR-da).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and false friends in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `how-are-you`, `how-goes` | *Com estàs?* and *Què tal?*: natural first greetings? |
| `excuse-me`, `recommend`, `can-you-help` | The course mixes *tu* with a few *vostè* forms (*perdoni*, *em pot ajudar?*). Is each one natural where it is used? |
| `half-past-three`, `quarter-past` | The traditional clock (*dos quarts de quatre*, *un quart de nou*) is taught, with *les vuit i quart* mentioned. Good balance? |
| `first-time` | *És el primer cop que vinc a Catalunya*: *cop* or *vegada*? |
| `have-to-go`, `have-to-work` | *Haig de* is taught, with *he de* mentioned. |
| `slept-well`, `did-you-like`, `i-ate-today` | *He dormit*, *t'ha agradat*, *he menjat* for today; *vaig* + infinitive for yesterday |
| `caga-tio` | Is the note fair and kind? |
| the guide | The open vowels, marked È and Ò (*PÒR-ta*, *DÒ-na*, *DÈU*): only the ones we were sure of are marked. Add or correct them in the guide of each phrase. |
| Tricky sounds | *dona / dóna*, *os / ós*, *mòlt / molt* use older spellings with the accent so the voices say them right. Clear pairs? |
| `noi-de-la-mare`, `els-segadors` (songs) | The words as most people sing them? |
| `salm-23` (song) | *No em manca res*: the usual wording in church? |
| false friends | *cama*, *vaga*, *rentar*, *acostar*, *pujar*: are the Spanish meanings right? |

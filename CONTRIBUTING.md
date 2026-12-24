# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday Catalan, as spoken in and around Barcelona and Girona.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Catalan, pronunciation guide, note in Spanish, parts)`.
  In a note, Catalan goes in square brackets with its guide, `[word|guide]`, so the Catalan voice says it.
- **Gender:** `{m|f}` changes with the learner, `{>m|f}` with the person they talk to. The text, its guide and
  its meaning use the same marks.
- **Pronunciation guide:** one per word, in Spanish spelling, stressed syllable in capitals (bona tarda: BÒ-na TAR-da).
- **Check your work:** `node tools/check_course.js` catches duplicates, words without a guide, and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.

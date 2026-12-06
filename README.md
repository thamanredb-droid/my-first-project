# StudyMate AI v4 prototype

## What's included
- Separate **AI** general chat and **AI Tutor** structured learning.
- Tutor selectors for country, curriculum, grade, subject, chapter, topic and learning approach.
- Grade-aware practice selection that refuses to show unrelated questions when a verified question set is unavailable.
- My Library stores AI and AI Tutor conversation history in browser local storage.
- Flashcard center selects a previous chat and asks the AI backend to generate revision cards.
- Focus timer accepts 1–1440 minutes (up to 24 hours).
- Learner profile and dark theme.

## Important limitations
This is a working prototype, not a globally complete curriculum database. The chapter catalogue in `index.html` is deliberately a small demonstration sample for selected CBSE/ICSE grades. It is NOT a complete official syllabus and must be checked against current official board documents before use in teaching or assessment.

A billion training inputs are not a sensible requirement for an app database. StudyMate should use a capable AI model plus a curated, searchable, source-cited knowledge library (retrieval-augmented generation), with regular updates for current affairs. Accuracy cannot be guaranteed at 100%; the product should show sources and uncertainty.

File upload has been removed from the tutor flow as requested. Conversation history and profile are currently stored only in the same browser/device. Production needs authentication and a secure database.

## Run locally
1. Install Node.js.
2. In this folder run `npm install`.
3. Set `OPENAI_API_KEY` as an environment variable (never paste it into frontend code).
4. Optionally set `OPENAI_MODEL` to a model available to your account.
5. Run `npm start`.
6. Open `http://localhost:3000`.

The static frontend can be hosted on GitHub Pages, but GitHub Pages cannot run `server.js`. For live AI, deploy the backend to a server host and update the frontend fetch URL from `/api/chat` to your backend URL, with CORS and rate limits configured. Do not publish API keys.

## Next engineering milestones
1. Import and version official curricula per board, country, grade, subject and academic year.
2. Add a document ingestion pipeline for licensed/public official documents, chunking, embeddings, source metadata and retrieval.
3. Add verified question banks and chapter/topic mapping; never generate grade/board-specific questions without a verified syllabus context.
4. Add database-backed accounts, chat history, flashcards and privacy controls.
5. Add a dated news/current-affairs source pipeline and cite publication dates and publishers.

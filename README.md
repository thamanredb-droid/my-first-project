# StudyMate AI v4

This is a starter prototype, not a finished all-curriculum product.

## Files
- `index.html`: frontend interface
- `server.js`: Node/Express backend
- `package.json`: backend dependency and start script
- `README.md`: setup notes

## Run locally
1. Install Node.js.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Set `OPENAI_API_KEY` as a server environment variable.
5. Run `npm start` and open `http://localhost:3000`.

Never put an API key in `index.html` or commit it to GitHub.

## Hosting
GitHub Pages hosts static files only. It cannot run `server.js`. Deploy the backend to a Node-compatible host and configure the frontend API URL for that deployment before using live AI chat.

## Current limitations
The curriculum selectors are starter controls, not a verified complete chapter catalogue. Practice does not yet include a vetted question bank. Flashcards are a basic prototype. Library history is saved in the current browser only, not synced across devices or accounts.
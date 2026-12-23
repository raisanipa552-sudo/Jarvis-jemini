# JARVIS Gemini Backend (Render-ready)

## Important security note
The API key previously pasted into chat should be treated as exposed. Revoke it and create a new key. Never put the new key in HTML or commit it to GitHub.

## Deploy from a phone
1. Extract this ZIP.
2. Create a private GitHub repository (with help from a trusted adult if account/payment details are requested).
3. Upload all files and folders from this package to the repository root. Keep `server.js`, `package.json`, `render.yaml`, and `public/index.html` at the shown paths. Do not upload a `.env` file.
4. In Render, choose **New → Blueprint** and connect that repository. Render reads `render.yaml`.
5. In the Render service's Environment/Variables page, add `GEMINI_API_KEY` with your NEW key. Do not send the key in chat or put it in a screenshot.
6. Deploy. Wait until the service is Live.
7. Open the Render URL. The JARVIS page and `/api/chat` use the same domain, so the relative API route works.
8. Test `https://YOUR-SERVICE.onrender.com/health`; it should return JSON with `"ok": true`.

## Notes
- The free service may sleep after inactivity and take time to wake up. See Render's current free-plan limits.
- If Render asks for billing information or a paid plan, stop and ask a trusted adult before proceeding.
- `GEMINI_MODEL` defaults to `gemini-2.5-flash`; update it in Render variables if your Google AI Studio account uses a different supported model.
- The included HTML still uses browser speech recognition/speech synthesis support. Microphone access depends on browser permissions and secure-context support.

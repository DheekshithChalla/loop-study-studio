# Loop — make learning click

Loop is a phone-first study studio for the moments when a lesson feels fuzzy. It turns a learner's question into a short, friendly explanation, a familiar analogy and a next step. A quick check, a small session timer and saved topics help make practice feel manageable.

## Try it

Open the deployed site and choose a suggested topic or write a question. The study cards, three example topics, save-to-device action and focus timer work without an account. When the AI endpoint is not configured, the prototype uses short built-in demo lessons for its featured topics and a guided fallback for other questions.

## AI API

`POST /api/coach` accepts `{ "topic": "...", "mode": "explain" }` (or `mode: "quiz"`) and returns a lesson. The serverless function calls the OpenAI Chat Completions API; the key stays on the server and is never sent to the browser.

To enable live AI, add `OPENAI_API_KEY` to the project's Vercel environment variables and redeploy. Optionally set `OPENAI_MODEL`. Never put a provider key in frontend code or commit it to Git.

## Run locally

Install the Vercel CLI, add the environment variable with `vercel env add OPENAI_API_KEY`, then run `vercel dev`. The static interface can also be opened directly, but the serverless AI endpoint requires a platform that supports `/api/coach`.

## Stack

Vanilla HTML, CSS and JavaScript; a Node serverless API; local storage for saved topics; a small service worker for repeat visits. No framework bundle or sign-in required.

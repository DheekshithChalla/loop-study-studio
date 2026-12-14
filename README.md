# Loop — one idea at a time

Loop is a phone-first study studio for a specific moment: a learner is stuck on one idea and needs a clear way in. A short lesson pairs a plain explanation with an everyday analogy and four small steps. Then the learner can practise recall, flip through flashcards or follow a ten-minute plan.

## LIVE DEMO LINK
https://dheekshithchalla.github.io/loop-study-studio/index.html?fresh=20261214-1950

## Team

**Dheekshith Challa** and **Shravan Kumar S** are first-year B.Tech Information Science and Engineering students at NMIT, Bengaluru.

## What works in the public demo

- A searchable 48-topic starter shelf spanning Grades 1–5, 6–8, 9–12 and engineering.
- Search for topics beyond the shelf and open a source-linked Wikipedia overview.
- Level-aware AI explanations, question scanning, quiz creation, revision notes and doubt answers through the server API.
- A scored quick check, tap-to-reveal flashcards, editable notes, an animated visual walkthrough and a checkable study plan.
- Voice commands for lessons and study actions where browser speech recognition is available.
- A pause/resume/reset focus timer, saved lesson and note library, streaks, accuracy and spark-point ranks.
- Responsive layouts, offline caching and device-local saved topics; no account is needed.

Featured lessons are authored demo content. Search beyond the starter shelf can retrieve an article overview as a reference guide. The public GitHub Pages demo cannot run the AI server endpoint, so it does not claim guided or reference content came from a language model. Scanning a photo and asking an AI doubt solver require the API deployment.

## AI API

`POST /api/coach` accepts a topic, level and mode (`explain`, `quiz`, `doubt`, `notes` or `scan`) and calls OpenAI from a serverless function. Scan mode sends a resized photo to that endpoint only after the learner selects a camera image. The API key stays on the server. The browser checks for the endpoint and uses the local lesson or reference guide when generated answers are unavailable.

GitHub Pages serves static files and does not execute `/api/coach`. To enable generated answers, deploy this repository to Vercel (or another Node serverless host), add `OPENAI_API_KEY` as a server-side environment variable, then share that deployment URL. Never put a provider key in frontend code or commit it to Git.

## Run locally

Use Node.js 20+ and the Vercel CLI, then configure `OPENAI_API_KEY` in the local environment and run `vercel dev`. The static interface can also be served with any local web server, but it will use guided lessons until a serverless API is available.

## Stack

Vanilla HTML, CSS and JavaScript; a serverless Node API; local storage; and a small service worker. No framework bundle or sign-in required.

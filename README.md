# Loop — one idea at a time

Loop is a phone-first study studio for a specific moment: a learner is stuck on one idea and needs a clear way in. A short lesson pairs a plain explanation with an everyday analogy and four small steps. Then the learner can practise recall, flip through flashcards or follow a ten-minute plan.

## Live demo

[Open Loop on GitHub Pages](https://dheekshithchalla.github.io/loop-study-studio/)

## Install Loop on Android

Loop can be installed from the live site as a Progressive Web App (PWA), so it opens in its own app window and gets a home-screen icon. In Chrome on Android, open the live demo, tap the menu, then choose **Install app** or **Add to Home screen**. This browser install is free and does not require a Play Store listing; it uses the hosted website and updates when the site updates.

## iQOO Builders Cup

Loop is a student-built learning concept prepared for the **iQOO Builders Cup – India Edition**, a mobile-first AI hackathon presented by iQOO and organised by Reskilll. The event calls for mobile experiences built for and presented on the iQOO 16, with the phone central to the solution. See the [official challenge page](https://iqoobuilderscup.reskilll.com/) and [participant terms](https://iqoobuilderscup.reskilll.com/terms/) for current details and requirements.

The India Edition is organised by Reskilll (Newdev Technologies Private Limited) and presented by iQOO, a vivo Mobile India brand. The published 2026 schedule lists idea submissions through December 15, the Round 1 shortlist on December 16, an online prototype round from December 16–20, finalist announcements on December 22, and a 30-hour Bengaluru finale on December 26–27. Teams may have one to three members. Check the official pages for changes.

### The idea

Make a phone a pocket-sized, welcoming tutor. A learner can look up a concept from primary school through engineering, ask a question by voice or text, scan a problem, and get a short explanation they can act on. Loop then turns that lesson into practice and a simple way to keep learning over time.

### Why it fits a mobile-first challenge

- **Built around everyday phone input:** a learner can type, speak, or use the camera to start from the question in front of them.
- **AI-supported tutoring:** a server API can create level-aware explanations, notes, quizzes and doubt answers; the API key stays on the server.
- **Learning that continues after the answer:** flashcards, quizzes, saved notes, a focus timer and streaks encourage active recall and regular practice.
- **A broad education use case:** the searchable concept shelf spans early school learning through engineering topics.

The current public prototype is a responsive web app. Its camera and voice features use browser capabilities, and generated AI answers require a separately deployed server API. It does not currently claim iQOO-specific device integration or on-device AI. Any hackathon submission should be built and presented in line with the event's current rules, including its requirements for original work and the iQOO 16 experience.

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

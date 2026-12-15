# Loop — one idea at a time

Loop is a phone-first learning studio for the moment a student gets stuck. It turns one question into a small, repeatable learning loop: choose a level, find an idea, learn it in plain language, practise recall, and keep useful notes for later. The same flow is designed to serve school learners through engineering students without assuming they all need the same explanation.

## Live demo

[Open Loop on GitHub Pages (Web Version) ](https://dheekshithchalla.github.io/loop-study-studio/)

[Watch the short demo](https://www.youtube.com/shorts/J19-Dt_j5fg)

 [APK Download Link](https://github.com/DheekshithChalla/loop-study-studio/releases/download/v0.1.0-demo/loop-android-demo-v0.1.0.apk)

 **Don't worry, Loop's APK is not Harmfull, Just Launch it and Download it in your Phone.**

## Install Loop on Android

Loop can be installed from the live site as a Progressive Web App (PWA), so it opens in its own app window and gets a home-screen icon. In Chrome on Android, open the live demo, tap the menu, then choose **Install app** or **Add to Home screen**. This browser install is free and does not require a Play Store listing; it uses the hosted website and updates when the site updates, Or better unpack the APK Link above and Download it directly.

## iQOO Builders Cup

Loop is a student-built learning concept prepared for the **iQOO Builders Cup – India Edition**, a mobile-first AI hackathon presented by iQOO and organised by Reskilll. The event calls for mobile experiences built for and presented on the iQOO 16, with the phone central to the solution. See the [official challenge page](https://iqoobuilderscup.reskilll.com/) and [participant terms](https://iqoobuilderscup.reskilll.com/terms/) for current details and requirements.

The India Edition is organised by Reskilll (Newdev Technologies Private Limited) and presented by iQOO, a vivo Mobile India brand. The published 2026 schedule lists idea submissions through December 15, the Round 1 shortlist on December 16, an online prototype round from December 16–20, finalist announcements on December 22, and a 30-hour Bengaluru finale on December 26–27. Teams may have one to three members. Check the official pages for changes.

### The idea

Students often have a question at the exact moment a teacher, classmate or tutor is unavailable. Loop makes a phone a pocket-sized study space: learners can search a concept across four stages, ask by text or voice, or start with a textbook photo when the AI service is enabled. Each lesson is followed by retrieval practice, flashcards, editable notes and a short study plan. The aim is not to collect answers; it is to help a learner explain the idea back and know what to revisit.

### The learning loop

1. **Find:** choose a learning stage and search the 48-topic starter shelf, or open a source-linked reference for another concept.
2. **Understand:** read a short explanation, a familiar analogy and a few ordered steps.
3. **Practise:** check recall with a scored quiz, flip through flashcards or follow a ten-minute plan.
4. **Keep going:** save the lesson or notes and see device-local progress, streaks and quiz accuracy.

This end-to-end loop is the core product decision: the answer is connected to practice and a next step in the same mobile experience.

### Why it fits a mobile-first challenge

- **Built around everyday phone input:** a learner can type, speak, or use the camera to start from the question in front of them.
- **AI-supported tutoring:** a server API can create level-aware explanations, notes, quizzes and doubt answers; the API key stays on the server.
- **Learning that continues after the answer:** flashcards, quizzes, saved notes, a focus timer and streaks encourage active recall and regular practice.
- **A broad education use case:** the searchable concept shelf spans early school learning through engineering topics.

The current public prototype is a responsive web app. Voice input and photo selection use browser capabilities. Generated AI answers and photo understanding need a separately deployed server API and a private provider key; they are not active on the static GitHub Pages demo. Loop does not claim iQOO-specific device integration or on-device AI yet. A prototype-round build should validate the complete interaction on the iQOO 16 and follow the event's current rules.

### Round 1 criteria, answered directly

| Criterion | What Loop brings | Evidence and current limit |
| --- | --- | --- |
| **Innovation** | Connects a level-aware explanation to recall practice, revision and a next study step in one learning loop. | The guided lesson, quiz, flashcards, notes and plan can be explored in the public demo. The starter shelf and reference fallback are not generated AI. |
| **Mobile relevance** | Starts from the way a student naturally asks for help on a phone: type, supported voice input or a textbook photo; keeps personal study progress on the device. | The responsive PWA and browser input flows are available. Photo understanding needs the private API, and the current prototype has no iQOO-only device integration. |
| **Feasibility** | Uses a small web app, device-local storage and one serverless coaching endpoint. | Core study activities work without a sign-in. Generated AI features still need a deployed endpoint and a private API key. |
| **Real-world impact** | Targets the gap between getting an answer and being able to explain the idea back. | Improvement has not been measured. The proposed volunteer pilot and measures are described below; they are evaluation plans, not claimed results. |

### Real-world impact and how we will measure it

The intended outcome is that a learner can explain one concept more clearly after a short Loop session and can identify what to practise next. The prototype now offers an optional four-step confidence check before a lesson and after its quiz, alongside quiz accuracy. It shows the average self-reported change and number of paired check-ins, and can download an aggregate JSON snapshot with no name, account, topic or photo. These are local prototype measures, not results from a learner study or proof of academic improvement. A next step is a small, consent-based student pilot that reports sample size, completion and return-to-review rates alongside these limits.

## Team

**Dheekshith Challa** and **Shravan Kumar S** are first-year B.Tech Information Science and Engineering students at NMIT, Bengaluru.

## What works in the public demo

- A searchable 48-topic starter shelf spanning Grades 1–5, 6–8, 9–12 and engineering.
- Search for topics beyond the shelf and open a source-linked Wikipedia overview.
- A serverless AI API for level-aware explanations, question scanning, revision notes and doubt answers; generated answers require a deployment and private API key.
- A scored quick check, tap-to-reveal flashcards, editable notes, an animated visual walkthrough and a checkable study plan.
- Voice commands for lessons and study actions where browser speech recognition is available.
- A pause/resume/reset focus timer, saved lesson and note library, streaks, accuracy and spark-point ranks.
- Responsive layouts, offline caching and device-local saved topics; no account is needed.

Featured lessons are authored demo content. Search beyond the starter shelf can retrieve an article overview as a reference guide. The public GitHub Pages demo cannot run the AI server endpoint, so generated answers, AI doubt solving and photo understanding are unavailable there. The demo labels its local lesson and reference fallbacks honestly.

## AI API

`POST /api/coach` accepts a topic, level and mode (`explain`, `quiz`, `doubt`, `notes` or `scan`) and calls OpenAI from a serverless function. Scan mode sends a resized photo to that endpoint only after the learner selects a camera image. The API key stays on the server. The browser checks for the endpoint and uses the local lesson or reference guide when generated answers are unavailable.

GitHub Pages serves static files and does not execute `/api/coach`. To enable generated answers, deploy this repository to Vercel (or another Node serverless host), add `OPENAI_API_KEY` as a server-side environment variable, then share that deployment URL. Never put a provider key in frontend code or commit it to Git.

## Run locally

Use Node.js 20+ and the Vercel CLI, then configure `OPENAI_API_KEY` in the local environment and run `vercel dev`. The static interface can also be served with any local web server, but it will use guided lessons until a serverless API is available.

## Stack

Vanilla HTML, CSS and JavaScript; a serverless Node API; local storage; and a small service worker. No framework bundle or sign-in required.

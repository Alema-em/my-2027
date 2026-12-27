# My 2027

**A phone planner that decides your day for you, then listens while you tell it how the day went.**

[**Try the live demo**](https://alema-em.github.io/my-2027/#demo) (sample data, nothing is saved)

![Four screens: today's plan, projects, a spoken diary entry turned into updates, and the look-back page](docs/cover.png)

## Why I built it

Most planners give you more to manage. I wanted one I could open in the morning and simply follow, and that I could talk to at night when I was too tired to type.

## What it does

- **Plans each day.** It picks one main thing, then fills the morning, midday, afternoon and evening from deadlines, project steps, job applications and exams. The plan gets lighter during travel, events and exam weeks.
- **Turns a spoken diary into updates.** "Walked thirty minutes, applied to Oakline, need to email my tutor on Friday" becomes a logged walk, an updated application and a dated task. You confirm before anything is saved.
- **Tracks projects by their next step**, so there is always one obvious thing to do.
- **Guides strength workouts** with sets, a rest timer and the weight you used last time.
- **Looks back.** Totals, a searchable diary and everything you finished, month by month.
- **Works offline** and installs on the home screen like an app.

## How it works

Plain HTML, CSS and JavaScript. No framework, build step or server.

| Part | How it's done |
| --- | --- |
| Daily plan | A rule engine that ranks deadlines, project steps and calendar events by date |
| Voice | The browser's Web Speech API, with keyboard dictation as the fallback |
| Understanding speech | A small parser on the device: number words, dates, negation ("didn't finish") and word overlap to match what you said to a project step |
| Storage | `localStorage`, with a second copy in IndexedDB that restores the first if it's lost |
| Offline | A service worker that loads the newest version online and the saved copy when offline or slow |
| Private data | The starting plan is encrypted with AES-GCM, using a key derived with PBKDF2 |

## Decisions worth explaining

**Rules instead of an AI model for speech.** Matching happens on the phone, so it's free, works without an account and gives the same answer every time. The trade-off is that it misses unusual phrasing, so the original words are always saved and every match can be unticked.

**A public site with private data.** The site is static and anyone can open it, so the plan is stored encrypted. The key sits in the part of the link after `#`, which browsers don't send to the server.

**No account and no sync.** Everything stays on the device, with a one-tap backup file. That keeps it private, but it only works on one phone at a time.

**Care on hard days.** A "Hard day?" button shrinks the plan to almost nothing. If a diary entry sounds like someone may be in trouble, the app shows helplines before anything else.

## Run it

```bash
git clone https://github.com/Alema-em/my-2027.git
cd my-2027
python3 -m http.server 8000
```

Then open `http://localhost:8000/#demo`.

## Files

```
index.html             screens, daily planner and speech parser
local.js               storage, encryption, backup and first launch
demo.js                made-up data for the demo
sw.js                  offline support
manifest.webmanifest   home screen install
plan.json              encrypted starting plan
```

## What I'd do next

- Optional encrypted sync between devices
- Automated tests for the speech parser
- Reading steps from the phone's health data

---

Designed and built by [Alema Emran](https://github.com/Alema-em), Computer Science student at BITS Pilani Dubai Campus.

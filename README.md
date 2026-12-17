# Runner starter

This is the starter template for the Handshake Learn mission **Hire an AI Teammate to Level Up Your Game**. In the mission, you act as the product lead: you write three features for this game as GitHub issues, assign them to Copilot cloud agent, review the pull requests it opens, ask for changes where it falls short, and merge what's ready so your live game updates.

To start, click **Use this template** › **Create a new repository**, and follow the mission's Build page.

[**Live demo of the starter**](https://murtazaali-ctr-hs.github.io/runner-starter/)

## What's in here

A bare-bones endless runner: one level, no score, no sound. It's plain HTML, CSS and JavaScript, so it has no build step and is ready to publish with GitHub Pages.

Each feature area has its own file, so features built at the same time rarely touch the same lines.

| File | What it handles |
|---|---|
| `game.js` | The main loop: starts a run, updates every part each frame, and ends the run on a hit |
| `player.js` | The runner: jumping and gravity |
| `world.js` | Ground, obstacles, speed and colors |
| `score.js` | Empty hooks the game already calls (reset, update, game over, draw) |
| `sound.js` | An empty `Sound.play(name)`, already called with `"jump"` and `"hit"` |
| `.github/ISSUE_TEMPLATE/feature.md` | The Feature template for new issues: user story, acceptance criteria, files to change, out of scope |

## Controls

Tap the game or press Space to jump. After a crash, tap or press Space to try again.

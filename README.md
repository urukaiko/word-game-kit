# word-game-kit

**Language:** [English](README.md) | [Русский](README.ru.md)

---

![CI/CD](https://github.com/urukaiko/word-game-kit/actions/workflows/ci.yml/badge.svg)

## ⚙️ Project Scope & Design Choices

This is a **starter kit and architectural prototype**, not an enterprise SaaS backend. It prioritizes simplicity, fast deployment, and clean code over heavy infrastructure. 

**Known trade-offs for the sake of simplicity:**
- **In-memory sessions:** Game states are stored in RAM. If the server restarts, active games are lost (users just start a new one). No Redis/Databases required.
- **No aggressive rate-limiting:** Built for personal use or small groups, not to withstand DDoS or targeted brute-force attacks.
- **Single-instance only:** Designed to run on one container/VM. No sticky sessions or distributed state.

*If you need Kubernetes-grade scaling, this kit is a great foundation to build it on top of — Pull Requests are welcome!*

A clone-ready, bilingual word-guessing game built with **SvelteKit** + **Bun** + **UnoCSS**. Ships with Docker support, server-side word validation, and anti-cheat session management.

## Features

- 🎮 **Session-based anti-cheat** — the client never sees the secret word
- 🌍 **Bilingual** — English & Russian (easily extensible)
- 🐳 **Docker-ready** — `docker compose up` for easy deployment
- 📊 **Share results** — emoji grid for social sharing
- 🎨 **Responsive UI** — dynamic board & font scaling
- ⚡ **Async dictionary loading** — non-blocking file I/O

## Quick Start

### Development (Recommended)

Docker is **not required** for development. Run the app natively on your machine:

```bash
bun install && bun run dev
```

Open `http://localhost:5173`. The dev server includes hot-reload for instant feedback.

To run tests:

```bash
bun install && bun run test
```

### Production (Docker)

Build and run a containerized version of the app:

```bash
docker compose up --build
```

Open `http://localhost:3000`.

> **Note:** The production container mounts only the `./data` directory for dictionaries. All application code is baked into the image.

## Configuration

All key settings live in `src/lib/config.ts`:

| Constant   | Description                        | Default      |
| ---------- | ---------------------------------- | ------------ |
| `APP_NAME` | Game name shown in UI & share text | `"WordGame"` |
| `DATA_DIR` | Path to dictionary JSON files      | `"./data"`   |

You can override `DATA_DIR` at runtime via the `DATA_DIR` environment variable (useful in Docker).

### Renaming the Game

Change `APP_NAME` in `src/lib/config.ts` and it propagates everywhere: header, `<title>`, and share results.

## Project Structure

```
src/
├── lib/
│   ├── components/    # Svelte UI components
│   ├── core/          # Game engine, types, dictionary client
│   ├── server/        # Dictionary service & game sessions (server-only)
│   ├── stores/        # Svelte store (client state)
│   └── config.ts      # Central configuration
└── routes/
    ├── api/game/      # Session-based game flow endpoints
    ├── api/validate/  # Word validation
    └── api/word/      # Random word (legacy)
```

## API Endpoints

| Method | Endpoint           | Description                              |
| ------ | ------------------ | ---------------------------------------- |
| GET    | `/api/game/new`    | Create a new game session (returns `gameId` + `wordLength`) |
| POST   | `/api/game/submit` | Submit a guess (returns tile results + game status) |
| POST   | `/api/validate`    | Check if a word is valid                 |
| GET    | `/api/word`        | Get a random word (legacy)               |

## Dictionary Data

The repository includes small sample files in `./data/` so the app works immediately after cloning.

These files define the four word lists the game uses:

| File                   | Description              | Format |
| ---------------------- | ------------------------ | ------ |
| `solutions-en.json`    | English solution words   | JSON array of strings |
| `solutions-ru.json`    | Russian solution words   | JSON array of strings |
| `dictionary-en.json`   | English valid words      | JSON array of strings |
| `dictionary-ru.json`   | Russian valid words      | JSON array of strings |

Each file is a JSON array of strings. Case doesn't matter — the service normalizes to uppercase automatically.

### Sample Data

The included samples are just 5 words each — enough to verify the app runs, but not enough for real gameplay. Replace them with comprehensive word lists for full gameplay.

See the **[Local Development](#local-development)** section below for instructions on how to keep your local dictionaries out of Git commits.

## Local Development

When you replace the sample files with your own dictionaries, you likely don't want Git to track those local changes. Run this command to tell Git to ignore modifications to the data files:

```bash
git update-index --skip-worktree data/solutions-en.json data/solutions-ru.json data/dictionary-en.json data/dictionary-ru.json
```

This keeps the files tracked by Git (so the repo still has samples) but ignores any local edits you make. To resume tracking changes later:

```bash
git update-index --no-skip-worktree data/solutions-en.json data/solutions-ru.json data/dictionary-en.json data/dictionary-ru.json
```

## License

[MIT](LICENSE)

## Acknowledgments

This project was architected and developed with the assistance of AI tools.

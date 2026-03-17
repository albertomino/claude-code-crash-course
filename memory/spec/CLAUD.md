# HookHub — Product Spec (MVP)

## Overview

HookHub is a directory for discovering open-source Claude Code hooks. Users can browse a curated collection of hooks, understand what each one does, and jump straight to its GitHub repository.

**Scope:** MVP — read-only display. No auth, no submissions, no search.

---

## What is a Claude Code Hook?

Claude Code hooks are user-defined shell scripts (or HTTP/prompt/agent handlers) that fire at specific points in Claude Code's lifecycle — e.g., before a tool runs, after a session ends, or when a notification fires. They give developers deterministic control over Claude's behavior.

Each hook lives in a GitHub repository and is described by:

| Field | Type | Description |
|---|---|---|
| `name` | string | Short, descriptive title (e.g., "Auto Linter") |
| `category` | enum | See categories below |
| `description` | string | What the hook does and why it's useful |
| `repoUrl` | string | Link to the GitHub repository |
| `event` | string | The lifecycle event it hooks into (e.g., `PostToolUse`, `SessionStart`) |
| `handlerType` | enum | `command` \| `http` \| `prompt` \| `agent` |
| `author` | string | GitHub username of the repo owner |

### Hook Categories

- **Security** — blocks dangerous operations, validates commands, enforces policies
- **Automation** — auto-runs linters, formatters, tests after edits
- **Notifications** — sends alerts to Slack, desktop, email on events
- **Code Quality** — reviews diffs, checks style, enforces standards
- **Logging & Observability** — records sessions, tracks tool use, audit trails
- **Workflow** — integrates with git, CI, task managers

---

## Pages

### `/` — Home (Hook Grid)

The main and only page for MVP.

**Layout:**
- Header with HookHub logo/name and tagline: *"Discover open-source Claude Code hooks"*
- Filter bar — filter chips by category (all selected by default)
- Hook grid — responsive, 3 columns on desktop, 2 on tablet, 1 on mobile
- Footer with link to Claude Code hooks docs

**Hook Card** (one per hook in the grid):
- Hook name (bold)
- Category badge (color-coded by category)
- Handler type badge (e.g., `command`, `agent`)
- Event trigger label (e.g., fires on `PostToolUse`)
- Description (2–3 lines, truncated with ellipsis)
- Author GitHub handle
- "View on GitHub" button — opens `repoUrl` in a new tab

**Interactions:**
- Clicking a category filter chip toggles that category on/off
- "All" chip resets all filters
- Cards are not clickable beyond the GitHub button (no detail page in MVP)

---

## Data

For MVP, hooks are stored as a **static JSON/TypeScript data file** at `lib/hooks.ts`. No database, no API calls.

```ts
export interface Hook {
  id: string;
  name: string;
  category: HookCategory;
  handlerType: "command" | "http" | "prompt" | "agent";
  event: string;
  description: string;
  repoUrl: string;
  author: string;
}

export type HookCategory =
  | "security"
  | "automation"
  | "notifications"
  | "code-quality"
  | "logging"
  | "workflow";
```

Seed with ~10 real hooks sourced from:
- `disler/claude-code-hooks-mastery`
- `karanb192/claude-code-hooks`
- `hesreallyhim/awesome-claude-code`
- `ChrisWiles/claude-code-showcase`

---

## Tech Stack

Inherits from the existing project setup:

- **Next.js 16** App Router (React Server Components)
- **React 19**
- **TypeScript 5** (strict)
- **Tailwind CSS v4**

No new dependencies needed for MVP.

---

## File Structure

```
hookhub/
  app/
    page.tsx          # Home page — renders the grid
    globals.css       # Existing global styles
    layout.tsx        # Existing root layout
  components/
    HookCard.tsx      # Individual hook card
    HookGrid.tsx      # Grid wrapper with filter logic
    CategoryFilter.tsx # Filter chip bar
  lib/
    hooks.ts          # Static data + Hook type definitions
```

---

## Out of Scope (post-MVP)

- Search / full-text filter
- Hook detail page
- User submissions / community contributions
- GitHub API integration (live star counts, last updated)
- Authentication
- Sorting (by stars, recency, etc.)
- Pagination
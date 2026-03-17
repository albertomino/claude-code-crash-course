export type HookCategory =
  | "security"
  | "automation"
  | "notifications"
  | "code-quality"
  | "logging"
  | "workflow";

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

export const CATEGORY_LABELS: Record<HookCategory, string> = {
  security: "Security",
  automation: "Automation",
  notifications: "Notifications",
  "code-quality": "Code Quality",
  logging: "Logging",
  workflow: "Workflow",
};

export const CATEGORY_COLORS: Record<HookCategory, string> = {
  security: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  automation: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  notifications: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  "code-quality": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  logging: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  workflow: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
};

export const hooks: Hook[] = [
  {
    id: "1",
    name: "Dangerous Command Blocker",
    category: "security",
    handlerType: "command",
    event: "PreToolUse",
    description:
      "Intercepts Bash tool calls and blocks destructive commands like rm -rf, git push --force, and DROP TABLE before they can execute.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "2",
    name: "Auto Linter",
    category: "automation",
    handlerType: "command",
    event: "PostToolUse",
    description:
      "Automatically runs ESLint and Prettier on any file edited by Claude. Ensures code style is always enforced without manual intervention.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "3",
    name: "Slack Notifier",
    category: "notifications",
    handlerType: "http",
    event: "Stop",
    description:
      "Sends a Slack message when Claude finishes a session, including a summary of tools used and files modified.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
  },
  {
    id: "4",
    name: "Desktop Notification",
    category: "notifications",
    handlerType: "command",
    event: "Notification",
    description:
      "Triggers a native OS desktop notification whenever Claude sends an alert, so you can stay aware without watching the terminal.",
    repoUrl: "https://github.com/hesreallyhim/awesome-claude-code",
    author: "hesreallyhim",
  },
  {
    id: "5",
    name: "Code Reviewer",
    category: "code-quality",
    handlerType: "prompt",
    event: "PostToolUse",
    description:
      "Uses a Claude Haiku prompt to review every file edit for code smells, missing error handling, and style violations. Posts findings as a comment.",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
  },
  {
    id: "6",
    name: "Session Logger",
    category: "logging",
    handlerType: "command",
    event: "SessionStart",
    description:
      "Creates a timestamped log file at the start of every Claude session, recording all tool invocations and their outputs for audit purposes.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "7",
    name: "Git Auto-Commit",
    category: "workflow",
    handlerType: "command",
    event: "Stop",
    description:
      "Stages and commits all changes made during a Claude session with an auto-generated commit message summarising what was changed.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
  },
  {
    id: "8",
    name: "Test Runner",
    category: "automation",
    handlerType: "command",
    event: "PostToolUse",
    description:
      "Detects when a test file is edited and immediately runs the relevant test suite, surfacing failures back to Claude so it can self-correct.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "9",
    name: "Secrets Scanner",
    category: "security",
    handlerType: "agent",
    event: "PostToolUse",
    description:
      "Spawns an agent that scans every written file for accidental inclusion of API keys, tokens, or passwords, and blocks the write if any are found.",
    repoUrl: "https://github.com/hesreallyhim/awesome-claude-code",
    author: "hesreallyhim",
  },
  {
    id: "10",
    name: "Tool Usage Tracker",
    category: "logging",
    handlerType: "command",
    event: "PostToolUse",
    description:
      "Appends a JSON record of every tool call — name, input, duration, and exit code — to a local JSONL file for later analysis and debugging.",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
  },
];
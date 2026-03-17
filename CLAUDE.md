# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Claude Code crash course repo. The main demo application is **HookHub**, a Next.js app located in the `hookhub/` directory.

## Commands

All commands must be run from inside the `hookhub/` directory:

```bash
npm run dev      # Start development server
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** with App Router and React Server Components
- **React 19**
- **TypeScript 5** (strict mode)
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- **ESLint 9** with flat config format (`eslint.config.mjs`)

## Architecture

The app follows Next.js App Router conventions:

- `app/layout.tsx` — Root layout; sets up Geist fonts and global metadata
- `app/page.tsx` — Home page
- `app/globals.css` — Global styles using Tailwind v4 (`@import "tailwindcss"`) and CSS custom properties for theme colors (`--background`, `--foreground`) with dark mode support via `prefers-color-scheme`

Path alias `@/*` resolves to the `hookhub/` root directory.

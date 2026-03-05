# OSINT Tools Database

A Next.js + TypeScript app for browsing and searching publicly accessible OSINT resources by category.

## Features

- Shows a curated list of OSINT tools grouped by category (identity, social, breach, corporate, geolocation, etc.).
- Lets users switch categories and inspect tool descriptions.
- Supports global search across all tools by name and description.
- Displays access tier labels (for example: `Free`, `Freemium`, `Paid`, `Free / CLI`).
- Includes access-tier filtering for category and search views.
- Uses reusable typed UI components for tabs, filters, and tool cards.

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4 (base setup present)

## Project Structure

- `app/page.tsx`: Main client page (search, filtering, category selection, rendering results)
- `components/AccessFilter.tsx`: Access-tier filter controls
- `components/CategoryTab.tsx`: Category tab button
- `components/ToolCard.tsx`: Individual tool card/link UI
- `data/categories.ts`: OSINT categories and tool dataset
- `lib/style.ts`: Shared style helpers/constants (`TOTAL_TOOLS`, access badge styles)
- `app/layout.tsx`: Root layout and page metadata
- `app/globals.css`: Global styles/theme variables

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Build for production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

### Type Check

```bash
npx tsc --noEmit
```

## Editing the Dataset

To add, remove, or update tools, edit `data/categories.ts`.

Each tool entry follows this shape:

```ts
{
  name: string;
  url: string;
  desc: string;
  access: string;
}
```

Each category includes:

```ts
{
  id: string;
  icon: string;
  title: string;
  color: string;
  description: string;
  tools: Tool[];
}
```

## Notes

- This repository is a reference UI and data list; it does not perform automated collection or scanning.
- Use all resources responsibly and in compliance with local laws, platform terms, and ethical OSINT practices.

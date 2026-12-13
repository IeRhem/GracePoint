### Overview

GracePoint is a church media productivity tool created by a member of a church media team. Its purpose is to reduce the time required to turn sermon notes into screen-ready content and presentation slides.

### The Problem

Preparing sermon notes for display or projection was slow and repetitive. Media team members had to manually arrange the message topic, Scripture references, sermon points, and prayer sections before the notes were ready for presentation.

This manual process consumed unnecessary time and left less time for other important media tasks before or during a service.

### My Role

- Designed the user workflow
- Built the Next.js and React interface
- Implemented the rich-text sermon editor
- Defined a practical sermon note format
- Developed the sermon parser
- Added plain-text clipboard output
- Built 16:9 PowerPoint generation

### The Goal

Create a faster and more consistent way to prepare sermon content for on-screen display while allowing media team members to focus more of their time on other responsibilities.

### The Solution

GracePoint lets team members paste or write sermon notes in a structured editor. The application recognizes key sections through simple Markdown-style headings:

- Sermon topic
- Subtitle
- Scripture reference
- Main content points
- Prayer points

With one action, GracePoint converts those notes into:

- Formatted plain text copied to the clipboard
- A downloadable 16:9 PowerPoint presentation

The workflow replaces the need to manually copy, format, and arrange each section across a slide deck.

### Key Design Decisions

- **Simple content structure:** Markdown-style headings are familiar, lightweight, and easy to add to existing sermon notes.
- **Browser-based workflow:** No separate desktop application or setup is required beyond opening the web app.
- **Immediate output:** Pasting, formatting, copying, and generating slides happen from a single interface.
- **Consistent presentation layout:** PptxGenJS provides a repeatable 16:9 slide format with clear text placement.
- **Editor-first experience:** A rich-text editor allows media team members to review and adjust notes before generating output.

### Technical Implementation

The TipTap editor captures sermon notes as Markdown. The parser in `lib/parser.ts` separates the note into a structured sermon object containing the date, title, subtitle, Scripture, content sections, and prayer sections.

The functions in `lib/actions.ts` use that structure to:

- Produce organized plain text
- Copy the formatted text to the clipboard
- Create a 16:9 PowerPoint presentation
- Generate presentation slides for sermon points

### Outcome

GracePoint provides a faster path from sermon notes to usable media content. It reduces manual formatting work, creates a consistent content structure, and gives church media team members more time to focus on other tasks rather than repeatedly arranging sermon information.

Specific time and productivity savings will vary based on sermon length, note format, and team workflow.

## Features

- Rich-text editing with TipTap
- Paste sermon notes directly from the system clipboard
- Parse sermon structure from Markdown-style headings
- Generate formatted sermon text and copy it to the clipboard
- Generate and download a PowerPoint (`.pptx`) presentation
- Format content for topic, subtitle, Scripture, sermon points, and prayer sections
- Dark and system-aware theme support
- Responsive desktop and mobile interface

## Technology

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TipTap 3](https://tiptap.dev/)
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/) for PowerPoint generation
- [Radix UI](https://www.radix-ui.com/) and [Tailwind CSS 4](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Sass](https://sass-lang.com/) for TipTap and component styles

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- pnpm

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The main sermon tool is available at `/`, and a general-purpose TipTap editor demo is available at `/simple`.

Clipboard access normally requires a secure context (`localhost` is supported) and may require browser permission.

### Production

```bash
pnpm build
pnpm start
```

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Sermon Note Format

Enter or paste Markdown-style headings in the editor:

```markdown
# The Main Message
## Living with Purpose

### John 3:16
For God so loved the world...

#### Introduction
- God loves every person.
- His love provides a purpose.

#### Main Point
Love changes the way we live.

##### Prayer
- Thank God for His love.
- Pray for guidance.
```

The parser recognizes these headings:

| Markdown heading | Parsed value |
| --- | --- |
| `#` | Sermon title |
| `##` | Sermon subtitle |
| `###` | Scripture reference |
| `####` | Sermon content section |
| `#####` | Prayer section |

Numbered lines or lines beginning with `-` become points inside a content or prayer section. Other lines are stored as section body text.

## How It Works

1. `Paste` reads text from the system clipboard and inserts it into the TipTap editor.
2. `Download and Copy` reads the editor content as Markdown.
3. [`lib/parser.ts`](lib/parser.ts) converts the Markdown-like text into a structured sermon object.
4. [`lib/actions.ts`](lib/actions.ts) creates plain-text sermon notes and generates a PowerPoint file.
5. The plain-text notes are copied to the clipboard, and the presentation is offered as a `<title>.pptx` download.

The generated presentation uses a 16:9 layout. It includes a title slide and a slide for each numbered or bulleted sermon point. The application also defines a green, yellow, white, and brown visual style for its slides.

## Project Structure

```text
app/
  layout.tsx       Root layout, theme provider, and notifications
  page.tsx         Main sermon preparation interface
  simple/page.tsx  Standalone rich-text editor demo
components/
  tiptap-ui/       TipTap toolbar controls
  tiptap-node/     Custom TipTap node styles and extensions
  ui/              Shared Radix-based UI components
  web/             Theme and setup components
hooks/             TipTap and responsive UI hooks
lib/
  actions.ts       Plain-text formatting and PPTX generation
  parser.ts        Sermon note parsing
public/            Static assets
styles/            Shared Sass variables and animations
```

## Development Notes

- The main interface lives in [`app/page.tsx`](app/page.tsx).
- Sermon parsing data structures and rules live in [`lib/parser.ts`](lib/parser.ts).
- PowerPoint and clipboard text generation live in [`lib/actions.ts`](lib/actions.ts).
- PptxGenJS writes the presentation from the browser, so the generated filename is based on the sermon title.

# Oneliner

Oneliner is an AI-assisted journaling web app.  
The idea is simple: capture your day in a short line, then let an AI help you reflect, expand, or rephrase it into something more meaningful.

> Live app: https://oneliner-freikugel.vercel.app  

---

## Overview

Oneliner is built as a full-stack Next.js application with authentication, a database-backed journal, and AI integration via the OpenAI API.

The goals of the project are:

- Make journaling feel light and low-friction (one line is enough).
- Use AI to help you reflect, not replace your own words.
- Explore a modern TypeScript stack (Next.js 15, Prisma, NextAuth, Tailwind CSS 4, TanStack Query/Router).

You can use this project as:

- A personal journaling tool.
- A reference for integrating OpenAI into a Next.js app.
- A portfolio project showing full-stack TypeScript skills.

---

## Features

Core features:

- Create short journal entries (one-liners or slightly longer).
- View your past entries in a simple, focused interface.
- Per-user journal data stored in a relational database via Prisma.
- Authentication handled with NextAuth (configurable providers).

AI-related features (conceptual):

- Send your entry to an AI assistant and receive suggestions or reflections.
- Expand or rephrase a short line into a more detailed journal note.
- Optional AI-generated prompts to help you write when you feel stuck.

You can refine this list to match the exact behaviour of your current UI.

---

## Tech Stack

- Framework: Next.js 15 (with Turbopack) and React 19  
- Language: TypeScript  
- Styling: Tailwind CSS 4, Radix UI, custom CSS  
- State / data fetching: TanStack Query, TanStack Router  
- Auth: NextAuth v5 with Prisma adapter  
- Database: Prisma ORM (see `prisma/schema.prisma`)  
- AI: OpenAI Node SDK  
- Tooling: Biome for linting/formatting

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- pnpm (recommended), npm, or yarn
- A database supported by Prisma (for example PostgreSQL)
- An API key from your AI provider (for example OpenAI)

### Installation

Clone the repository:

```bash
git clone https://github.com/freikugel0/oneliner.git
cd oneliner
```

### Environment Variables

Create a .env file in the project root.
The exact variables depend on how you configure auth, database, and AI, but a typical setup looks like:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/oneliner"

# Auth / NextAuth
AUTH_SECRET="your-generated-secret"
AUTH_GOOGLE_ID="your-auth-google-id"
AUTH_GOOGLE_SECRET="your-auth-google-secret"

# AI / OpenAI
OPENAI_API_KEY="your-openai-api-key"

# Next base API URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Adjust the variable names to match your actual implementation.

### Database and Prisma

Run migrations and generate the Prisma client:

```bash
# apply migrations
pnpm prisma migrate dev
# or
npx prisma migrate dev

# generate client (if needed)
pnpm prisma generate
# or
npx prisma generate
```

You can inspect or modify the schema in prisma/schema.prisma.

### Development

Start the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

By default the app will be available at:

```bash
http://localhost:3000
```

Changes under app/ or src/ are hot-reloaded.

### Production

Build the app:

```bash
pnpm build
# or
npm run build
# or
yarn build
```

Start the production server:

```bash
pnpm start
# or
npm start
# or
yarn start
```

Make sure your production environment has the correct .env values and a reachable database.

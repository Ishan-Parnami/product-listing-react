# Product Listing Application

A responsive product listing app built with React, TypeScript, and Tailwind CSS. It fetches products from FreeAPI, maps the API payload to a UI-friendly format, and supports page-based navigation with Previous and Next controls.

## Features

- Paginated product fetching with default page size 12
- Previous and Next navigation controls
- Product cards with image, category badge, rating, and price
- Loading skeleton state
- Error state with retry button
- Empty state handling
- Sticky header with refresh action
- Responsive product grid (mobile to desktop)
- Type-safe API and UI models

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Lucide React

## Project Structure

```text
product-listing/
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── api/
│   │   └── apis.ts
│   ├── components/
│   │   └── productsCard.tsx
│   └── types/
│       └── products.types.ts
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, bun, or yarn

### Install and Run

```bash
npm install
npm run dev
```

Or with bun:

```bash
bun install
bun run dev
```

Open http://localhost:5173

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

Equivalent bun commands:

```bash
bun run dev
bun run build
bun run preview
bun run lint
```

## API

- Endpoint: `https://api.freeapi.app/api/v1/public/randomproducts`
- Method: `GET`
- Query params used:
  - `page`
  - `limit` (default 12)

Response data is normalized in `src/api/apis.ts` before rendering so UI components receive a stable `Product` shape.

## Pagination Behavior

- Initial load requests page 1 with limit 12
- Previous button is disabled on first page
- Next button is disabled on last page
- Refresh keeps you on the current page

## Deployment

For static hosting (Render, Vercel, Netlify):

- Build command: `npm run build` (or `bun run build`)
- Publish directory: `dist`

Render example:

```text
Build Command: bun run build
Publish Directory: dist
```

## Author

**Ishan Parnami**
- GitHub: [@ishanparnami](https://github.com/Ishan-Parnami)
- LinkedIn: [Ishan Parnami](https://www.linkedin.com/in/ishan-parnami/)
- Blog: [Hashnode](https://hashnode.com/@ishanparnami)

## Acknowledgments

- API by [FreeAPI](https://freeapi.app)
- Icons by [Lucide](https://lucide.dev)
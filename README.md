# 📝 BlogPlatform

A modern, full-stack blog platform built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Prisma**, and **SQLite**.

![BlogPlatform Hero](https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=600&fit=crop)

## ✨ Features

- 🔐 **Authentication** — Email/password + GitHub OAuth via NextAuth.js
- 📝 **Markdown Editor** — Write posts in Markdown with live preview
- 💬 **Comments** — Authenticated users can comment on posts
- 🏷️ **Categories & Tags** — Organize content by topic
- 🔍 **Search** — Find posts by title or content
- 👤 **Author Profiles** — View posts by author
- 🌙 **Dark Mode** — Beautiful dark theme (default) with toggle
- 📱 **Responsive** — Mobile-first design
- 🎨 **Animations** — Smooth transitions with Framer Motion
- 🗄️ **SQLite** — No external database needed

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework (App Router) |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Prisma](https://www.prisma.io/) | ORM + SQLite |
| [NextAuth.js](https://next-auth.js.org/) | Authentication |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [React Markdown](https://github.com/remarkjs/react-markdown) | Markdown rendering |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/blog-platform.git
cd blog-platform

# Install dependencies
npm install

# Set up the database
npx prisma db push

# Seed with demo data
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Optional: GitHub OAuth
GITHUB_ID="your-github-client-id"
GITHUB_SECRET="your-github-client-secret"
```

## 📸 Screenshots

### Home Page
> *Clean, modern hero section with latest posts*

### Blog Post
> *Full markdown rendering with syntax highlighting*

### Dashboard
> *Manage your posts with stats overview*

### Markdown Editor
> *Write in markdown with live preview*

### Dark Mode
> *Beautiful dark theme as default*

## 🔑 Demo Accounts

After seeding, you can log in with:

| Email | Password |
|---|---|
| alice@example.com | password123 |
| bob@example.com | password123 |
| charlie@example.com | password123 |

## 📁 Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # NextAuth + registration
│   │   ├── posts/        # CRUD + comments
│   │   └── categories/   # Category listing
│   ├── auth/             # Sign in & register pages
│   ├── blog/             # Blog listing & post pages
│   ├── categories/       # Category pages
│   ├── dashboard/        # User dashboard & post editor
│   ├── search/           # Search page
│   ├── author/           # Author profile pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Footer.tsx
│   ├── MarkdownEditor.tsx
│   ├── MarkdownRenderer.tsx
│   ├── Navbar.tsx
│   ├── PostCard.tsx
│   ├── Providers.tsx
│   └── ThemeProvider.tsx
├── lib/
│   ├── auth.ts           # NextAuth config
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Utility functions
└── types/
    └── next-auth.d.ts    # Type augmentations
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set environment variables
4. Deploy!

> **Note:** For production, consider using a hosted database (PostgreSQL on Supabase, Neon, etc.) instead of SQLite.

## 📄 License

MIT — feel free to use this for your own projects!

---

Built with ❤️ by [Wir](https://github.com/fekzsya)

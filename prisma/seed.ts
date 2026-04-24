import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.category.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 12);

  const alice = await prisma.user.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: hashedPassword,
      bio: 'Full-stack developer passionate about React and TypeScript. Writing about web development, design patterns, and developer experience.',
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: hashedPassword,
      bio: 'DevOps engineer and cloud architect. I write about infrastructure, CI/CD, and scaling applications.',
    },
  });

  const charlie = await prisma.user.create({
    data: {
      name: 'Charlie Dev',
      email: 'charlie@example.com',
      password: hashedPassword,
      bio: 'Open source enthusiast and Rust advocate. Exploring systems programming and performance optimization.',
    },
  });

  console.log('✅ Users created');

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Web Development', slug: 'web-development' } }),
    prisma.category.create({ data: { name: 'DevOps', slug: 'devops' } }),
    prisma.category.create({ data: { name: 'Design', slug: 'design' } }),
    prisma.category.create({ data: { name: 'Tutorial', slug: 'tutorial' } }),
    prisma.category.create({ data: { name: 'Career', slug: 'career' } }),
    prisma.category.create({ data: { name: 'Open Source', slug: 'open-source' } }),
  ]);

  console.log('✅ Categories created');

  // Create tags
  const tags = await Promise.all([
    prisma.tag.create({ data: { name: 'Next.js', slug: 'nextjs' } }),
    prisma.tag.create({ data: { name: 'React', slug: 'react' } }),
    prisma.tag.create({ data: { name: 'TypeScript', slug: 'typescript' } }),
    prisma.tag.create({ data: { name: 'Tailwind CSS', slug: 'tailwind-css' } }),
    prisma.tag.create({ data: { name: 'Docker', slug: 'docker' } }),
    prisma.tag.create({ data: { name: 'Prisma', slug: 'prisma' } }),
    prisma.tag.create({ data: { name: 'Node.js', slug: 'nodejs' } }),
    prisma.tag.create({ data: { name: 'Performance', slug: 'performance' } }),
    prisma.tag.create({ data: { name: 'Testing', slug: 'testing' } }),
    prisma.tag.create({ data: { name: 'AI', slug: 'ai' } }),
  ]);

  console.log('✅ Tags created');

  // Create posts
  const posts = [
    {
      title: 'Building a Modern Blog with Next.js 14 and App Router',
      slug: 'building-modern-blog-nextjs-14',
      content: `# Building a Modern Blog with Next.js 14

Next.js 14 introduces several exciting features that make building a blog platform a breeze. In this post, we'll explore how to leverage the App Router, Server Components, and other modern patterns.

## Why Next.js 14?

The App Router in Next.js 14 provides:

- **Server Components** by default — better performance
- **Streaming** — progressive rendering
- **Nested Layouts** — shared UI between routes
- **Server Actions** — form handling without API routes

## Getting Started

\`\`\`bash
npx create-next-app@latest my-blog --typescript --tailwind --app
\`\`\`

## Project Structure

\`\`\`
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   └── api/
│       └── posts/
│           └── route.ts
├── components/
│   ├── Navbar.tsx
│   └── PostCard.tsx
└── lib/
    ├── prisma.ts
    └── utils.ts
\`\`\`

## Database with Prisma

Prisma makes it incredibly easy to work with databases in TypeScript:

\`\`\`typescript
const posts = await prisma.post.findMany({
  where: { published: true },
  include: {
    author: true,
    tags: true,
  },
  orderBy: { createdAt: 'desc' },
});
\`\`\`

## Styling with Tailwind CSS

Tailwind CSS provides utility-first styling that's perfect for rapid development:

\`\`\`tsx
<article className="bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-all">
  <h2 className="text-xl font-bold">{post.title}</h2>
  <p className="text-gray-500 mt-2">{post.excerpt}</p>
</article>
\`\`\`

## Conclusion

Next.js 14 with the App Router is an excellent choice for building modern blog platforms. The combination of Server Components, Prisma, and Tailwind CSS creates a powerful and developer-friendly stack.

Happy coding! 🚀`,
      excerpt: 'Learn how to build a modern, full-stack blog platform using Next.js 14 App Router, Prisma, and Tailwind CSS.',
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      published: true,
      authorId: alice.id,
      categoryId: categories[0].id,
      tagIds: [tags[0].id, tags[1].id, tags[2].id, tags[3].id],
    },
    {
      title: 'TypeScript Best Practices in 2024',
      slug: 'typescript-best-practices-2024',
      content: `# TypeScript Best Practices in 2024

TypeScript continues to evolve, and with it, the best practices for writing clean, maintainable code. Here are the patterns I recommend in 2024.

## 1. Use \`satisfies\` Operator

The \`satisfies\` operator ensures type safety while preserving the narrowest type:

\`\`\`typescript
const config = {
  port: 3000,
  host: 'localhost',
  debug: true,
} satisfies Record<string, string | number | boolean>;
\`\`\`

## 2. Prefer \`unknown\` over \`any\`

\`\`\`typescript
// ❌ Bad
function parse(input: any) {
  return input.data;
}

// ✅ Good
function parse(input: unknown) {
  if (typeof input === 'object' && input !== null && 'data' in input) {
    return (input as { data: unknown }).data;
  }
  throw new Error('Invalid input');
}
\`\`\`

## 3. Use Discriminated Unions

\`\`\`typescript
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function handleResult<T>(result: Result<T>) {
  if (result.success) {
    console.log(result.data); // TypeScript knows data exists
  } else {
    console.error(result.error); // TypeScript knows error exists
  }
}
\`\`\`

## 4. Template Literal Types

\`\`\`typescript
type EventName = \`on\${Capitalize<string>}\`;
type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Endpoint = \`/api/\${string}\`;
\`\`\`

## 5. Const Assertions

\`\`\`typescript
const ROUTES = {
  home: '/',
  blog: '/blog',
  about: '/about',
} as const;

type Route = typeof ROUTES[keyof typeof ROUTES];
// Type: '/' | '/blog' | '/about'
\`\`\`

## Conclusion

TypeScript is more powerful than ever. Embrace these patterns to write safer, more expressive code.`,
      excerpt: 'Discover the latest TypeScript patterns and best practices for writing clean, type-safe code in 2024.',
      coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
      published: true,
      authorId: alice.id,
      categoryId: categories[0].id,
      tagIds: [tags[2].id, tags[6].id],
    },
    {
      title: 'Docker for Developers: A Practical Guide',
      slug: 'docker-for-developers-practical-guide',
      content: `# Docker for Developers: A Practical Guide

Docker has become an essential tool in every developer's toolkit. Let's explore how to use it effectively.

## Why Docker?

- **Consistency** — Same environment everywhere
- **Isolation** — No dependency conflicts
- **Portability** — Works on any machine
- **Scalability** — Easy to scale services

## Basic Dockerfile

\`\`\`dockerfile
FROM node:20-alpine AS base

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

FROM base AS production
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
\`\`\`

## Docker Compose for Development

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/mydb

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: mydb
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
\`\`\`

## Multi-Stage Builds

Multi-stage builds keep your images small and secure. Only include what's needed for production.

## Best Practices

1. Use specific base image tags
2. Leverage build cache with layer ordering
3. Use \`.dockerignore\` to exclude unnecessary files
4. Run as non-root user
5. Use health checks

Docker simplifies development workflows and ensures consistency across environments. Start containerizing your apps today!`,
      excerpt: 'A hands-on guide to Docker for developers. Learn Dockerfiles, Docker Compose, multi-stage builds, and best practices.',
      coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=400&fit=crop',
      published: true,
      authorId: bob.id,
      categoryId: categories[1].id,
      tagIds: [tags[4].id, tags[6].id],
    },
    {
      title: 'Designing Beautiful Dark Mode Interfaces',
      slug: 'designing-beautiful-dark-mode',
      content: `# Designing Beautiful Dark Mode Interfaces

Dark mode isn't just inverting colors. It's an art that requires careful consideration of contrast, hierarchy, and user comfort.

## Principles of Dark Mode Design

### 1. Don't Use Pure Black

Pure black (#000000) creates too much contrast with white text, causing eye strain. Instead, use dark grays:

- Background: \`#0f172a\` or \`#1e293b\`
- Surface: \`#1e293b\` or \`#334155\`
- Text: \`#e2e8f0\` (not pure white)

### 2. Reduce White Point

Lower the brightness of white elements. Use \`#e2e8f0\` instead of \`#ffffff\` for body text.

### 3. Use Elevation with Lighter Surfaces

In dark mode, higher elevation = lighter surface (opposite of light mode shadows):

\`\`\`css
.card {
  background: #1e293b; /* base */
}
.card-elevated {
  background: #334155; /* elevated */
}
.modal {
  background: #475569; /* highest elevation */
}
\`\`\`

### 4. Desaturate Colors

Bright, saturated colors can be harsh on dark backgrounds. Reduce saturation slightly:

\`\`\`css
/* Light mode */
--primary: hsl(210, 100%, 50%);

/* Dark mode */
--primary: hsl(210, 80%, 60%);
\`\`\`

## Implementation with Tailwind CSS

\`\`\`tsx
<div className="bg-white dark:bg-slate-900">
  <h1 className="text-gray-900 dark:text-gray-100">
    Hello Dark Mode
  </h1>
  <p className="text-gray-600 dark:text-gray-400">
    Comfortable reading experience
  </p>
</div>
\`\`\`

## Conclusion

Great dark mode design enhances user experience and reduces eye strain. Follow these principles to create interfaces that look stunning in both light and dark themes.`,
      excerpt: 'Learn the principles of designing beautiful dark mode interfaces that are easy on the eyes and visually stunning.',
      coverImage: 'https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&h=400&fit=crop',
      published: true,
      authorId: charlie.id,
      categoryId: categories[2].id,
      tagIds: [tags[3].id],
    },
    {
      title: 'Getting Started with Prisma ORM',
      slug: 'getting-started-prisma-orm',
      content: `# Getting Started with Prisma ORM

Prisma is a next-generation ORM that makes database access easy and type-safe. Let's dive in!

## Installation

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

## Define Your Schema

\`\`\`prisma
model User {
  id    String @id @default(cuid())
  name  String
  email String @unique
  posts Post[]
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  createdAt DateTime @default(now())
}
\`\`\`

## CRUD Operations

### Create

\`\`\`typescript
const user = await prisma.user.create({
  data: {
    name: 'Alice',
    email: 'alice@example.com',
    posts: {
      create: {
        title: 'My First Post',
        content: 'Hello World!',
      },
    },
  },
  include: { posts: true },
});
\`\`\`

### Read

\`\`\`typescript
const posts = await prisma.post.findMany({
  where: { published: true },
  include: { author: true },
  orderBy: { createdAt: 'desc' },
});
\`\`\`

### Update

\`\`\`typescript
const post = await prisma.post.update({
  where: { id: 'some-id' },
  data: { published: true },
});
\`\`\`

### Delete

\`\`\`typescript
await prisma.post.delete({
  where: { id: 'some-id' },
});
\`\`\`

## Why Prisma?

- **Type Safety** — Auto-generated types from your schema
- **Migrations** — Version-controlled database changes
- **Studio** — Visual database browser
- **Performance** — Optimized queries

Prisma makes database work enjoyable. Give it a try!`,
      excerpt: 'A beginner-friendly guide to Prisma ORM. Learn schema design, CRUD operations, and why Prisma is the best choice for TypeScript projects.',
      coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop',
      published: true,
      authorId: alice.id,
      categoryId: categories[3].id,
      tagIds: [tags[5].id, tags[2].id, tags[6].id],
    },
    {
      title: 'The Rise of AI in Software Development',
      slug: 'rise-of-ai-software-development',
      content: `# The Rise of AI in Software Development

AI is transforming how we write, review, and maintain code. Let's explore the current landscape and what's ahead.

## AI-Powered Tools

### Code Generation
- **GitHub Copilot** — AI pair programmer
- **Cursor** — AI-first code editor
- **Claude** — Advanced reasoning for complex tasks

### Code Review
AI can now review pull requests, suggest improvements, and catch bugs before they reach production.

### Testing
AI generates test cases, identifies edge cases, and even writes integration tests.

## The Developer's Role is Evolving

Rather than replacing developers, AI is augmenting our capabilities:

1. **Faster prototyping** — Go from idea to MVP in hours
2. **Better code quality** — AI catches patterns humans miss
3. **More time for architecture** — Less time on boilerplate
4. **Continuous learning** — AI explains unfamiliar codebases

## Best Practices for AI-Assisted Development

1. **Review AI output carefully** — Don't blindly accept suggestions
2. **Understand the code** — AI is a tool, not a replacement for knowledge
3. **Use AI for exploration** — Great for learning new frameworks
4. **Maintain code ownership** — You're responsible for what ships

## What's Next?

- Autonomous agents that can handle entire features
- AI-powered debugging and performance optimization
- Natural language to production code pipelines
- Self-healing systems that fix bugs automatically

The future of software development is a collaboration between human creativity and AI capability. Embrace it!`,
      excerpt: 'Exploring how AI is transforming software development — from code generation to testing and beyond.',
      coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
      published: true,
      authorId: bob.id,
      categoryId: categories[4].id,
      tagIds: [tags[9].id],
    },
  ];

  for (const postData of posts) {
    const { tagIds, ...data } = postData;
    await prisma.post.create({
      data: {
        ...data,
        tags: { connect: tagIds.map((id) => ({ id })) },
      },
    });
  }

  console.log('✅ Posts created');

  // Create some comments
  const allPosts = await prisma.post.findMany();

  const commentData = [
    { content: 'Great article! The App Router really changed how I think about Next.js projects.', userId: bob.id },
    { content: 'Thanks for the clear examples. The Prisma integration section was especially helpful.', userId: charlie.id },
    { content: 'I\'ve been using this exact stack for my projects. Highly recommended!', userId: alice.id },
    { content: 'The TypeScript tips are gold. The satisfies operator is a game changer.', userId: bob.id },
    { content: 'Dark mode design is so important. These principles should be standard practice.', userId: alice.id },
    { content: 'Docker Compose makes local development so much easier. Great guide!', userId: charlie.id },
  ];

  for (let i = 0; i < commentData.length; i++) {
    await prisma.comment.create({
      data: {
        ...commentData[i],
        postId: allPosts[i % allPosts.length].id,
      },
    });
  }

  console.log('✅ Comments created');
  console.log('🎉 Seeding complete!');
  console.log('');
  console.log('Demo accounts:');
  console.log('  alice@example.com / password123');
  console.log('  bob@example.com / password123');
  console.log('  charlie@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

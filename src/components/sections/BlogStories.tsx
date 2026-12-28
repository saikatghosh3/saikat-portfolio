import { ArrowUpRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const stories = [
  {
    title: '30 Node.js Interview Questions That Actually Matter in Real Backend Interviews',
    description:
      'A Node.js interview question about I/O-heavy and CPU-intensive work made me realize that memorizing definitions is not the same as understanding how the runtime behaves.',
    href: 'https://learning-english-and-web-development.blogspot.com/2026/03/30-nodejs-interview-questions-and.html',
    label: 'A lesson from a backend interview',
  },
  {
    title: '25 Next.js Interview Questions I Wish I Practiced Before My Frontend Interviews',
    description:
      'I went into a Next.js interview confident in React, then a question about server rendering versus static generation changed how I prepared for frontend roles.',
    href: 'https://learning-english-and-web-development.blogspot.com/2026/03/25-nextjs-interview-questions-and.html',
    label: 'A lesson from a frontend interview',
  },
  {
    title: '10 Next.js Projects That Actually Help You Get Hired in 2026',
    description:
      'When interviews showed me that tutorial clones were not enough, I shifted toward projects with real product flows, API handling, architecture choices, and performance work.',
    href: 'https://learning-english-and-web-development.blogspot.com/2026/03/top-10-nextjs-projects-that-will-get.html',
    label: 'A change in how I build projects',
  },
  {
    title: 'Why I Stopped Using Plain React for Client Projects and Switched to Next.js',
    description:
      'Client work made me confront slow first loads, SEO limitations, and growing app structure. Learning Next.js helped me think through those production trade-offs.',
    href: 'https://learning-english-and-web-development.blogspot.com/2026/03/nextjs-in-2026-complete-guide-to.html',
    label: 'A lesson from client work',
  },
];

export const BlogStories = () => (
  <section id="blog" className="relative scroll-mt-20 overflow-hidden py-16 sm:py-20">
    <div className="absolute inset-0 section-bg" />
    <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <header className="mb-10 text-center sm:mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1">
          <BookOpen className="h-3 w-3 text-indigo-400" aria-hidden="true" />
          <span className="text-xs font-medium text-indigo-400">NOTES FROM THE JOURNEY</span>
        </div>
        <div className="mx-auto w-fit max-w-full">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Stories from my work
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="mt-2 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
          Real lessons from interviews and projects, shared on my development and learning blog.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {stories.map((story, index) => (
          <motion.article
            key={story.href}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              {story.label}
            </p>
            <h3 className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl">
              {story.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-gray-300">{story.description}</p>
            <a
              href={story.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium text-indigo-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Read the story
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

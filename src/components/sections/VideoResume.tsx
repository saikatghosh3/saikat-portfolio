import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import portrait from '../../assets/Saikat.jpg';

const videoResumeUrl = '';

export const VideoResume = () => (
  <section className="relative overflow-hidden py-12 sm:py-16">
    <div className="absolute inset-0 section-bg" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />

    <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <header className="mb-8 text-center sm:mb-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
          My professional story
        </p>
        <div className="mx-auto mb-5 w-fit max-w-full">
          <h2 className="mb-2 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Video Resume
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>
        <p className="mx-auto max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
          A concise introduction to my growth from frontend development into full-stack web development.
        </p>
      </header>

      <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-xl shadow-indigo-950/25 divide-y divide-white/10 lg:grid-cols-[0.9fr_1.1fr] lg:divide-x lg:divide-y-0">
        <div className="relative aspect-video overflow-hidden bg-slate-950 lg:aspect-auto lg:min-h-[260px]">
          {videoResumeUrl ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={portrait}
            >
              <source src={videoResumeUrl} type="video/mp4" />
              Your browser does not support embedded videos.
            </video>
          ) : (
            <>
              <img
                src={portrait}
                alt="Saikat Ghosh, full-stack developer"
                className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-slate-950/10" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-200">Saikat Ghosh</p>
                  <p className="mt-1 text-lg font-semibold text-white sm:text-xl">Full-Stack Developer</p>
                </div>
                <span className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur sm:text-xs">
                  VIDEO RESUME · 02:00
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
            Full-stack web development
          </p>
          <h3 className="mt-2 text-xl font-semibold leading-tight text-white sm:text-2xl">
            From frontend to full-stack.
          </h3>
          <div className="mt-4 text-sm leading-6 text-gray-300">
            <p>
              Starting in frontend development and growing into full-stack work, I’ve built
              with React.js, Next.js, TypeScript, Node.js, Express.js, Laravel, and databases.
              Across projects and teams, I turn ideas into scalable applications with clean
              code and a thoughtful user experience.
            </p>
          </div>
          <div className="mt-5">
            <Link
              to="/contact"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Let&apos;s talk
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

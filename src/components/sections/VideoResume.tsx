import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import videoResumePoster from '../../assets/video-image.jpeg';

const videoResumeUrl = 'https://drive.google.com/file/d/1Mb2qwRSTAUiTo_ZqGPK5yLhfVC3ta72I/preview';
const videoResumeFileUrl = 'https://drive.google.com/file/d/1Mb2qwRSTAUiTo_ZqGPK5yLhfVC3ta72I/view';

export const VideoResume = () => {
  const [isVideoReady, setIsVideoReady] = useState(false);

  return (
    <section id="video-resume" className="relative scroll-mt-20 overflow-hidden py-12 sm:py-16">
      <div className="absolute inset-0 section-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center sm:mb-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            My professional story · Full-Stack Developer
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
            A 1:29 introduction to my development journey, what I have learned, and what I want to learn next.
          </p>
        </header>

        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-xl shadow-indigo-950/25 divide-y divide-white/10 lg:grid-cols-[0.9fr_1.1fr] lg:divide-x lg:divide-y-0">
          <div className="relative aspect-video overflow-hidden bg-slate-950 lg:aspect-auto lg:min-h-[260px]">
            {isVideoReady ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={videoResumeUrl}
                title="Saikat Ghosh video resume"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                aria-label="Play Saikat Ghosh's 1 minute 29 second video resume"
                onClick={() => setIsVideoReady(true)}
                className="group absolute inset-0 h-full w-full text-left"
              >
                <img
                  src={videoResumePoster}
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-slate-950/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-950/40 transition group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-200">Saikat Ghosh</p>
                    <p className="mt-1 text-lg font-semibold text-white sm:text-xl">Full-Stack Developer</p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur sm:text-xs">
                    1:29 · WATCH VIDEO RESUME
                  </span>
                </div>
              </button>
            )}
          </div>

          <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Designation · Full-Stack Developer
            </p>
            <h3 className="mt-2 text-xl font-semibold leading-tight text-white sm:text-2xl">
              My professional journey in brief.
            </h3>
            <p className="mt-4 text-sm leading-6 text-gray-300">
              I started in web development, moved into frontend roles, and gradually grew into
              full-stack development with React, Next.js, TypeScript, Node.js, Express.js, Laravel,
              and databases.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-sm font-semibold text-white">What I have learned so far</h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Building responsive interfaces, integrating APIs, and shaping maintainable
                  applications around real user needs.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-sm font-semibold text-white">What I plan to learn next</h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Deeper system design, automated testing, accessibility, and performance
                  engineering.
                </p>
              </div>
            </div>
            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                Let&apos;s talk
              </Link>
            </div>
            <a
              href={videoResumeFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-2 self-start text-sm font-medium text-indigo-200 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Player not loading? Open video in Google Drive
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

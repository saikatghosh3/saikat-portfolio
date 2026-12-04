import { motion } from 'framer-motion';
import { ArrowRight, Compass, Home, Layers, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <main className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(99,102,241,0.12),transparent_58%)]" />
      <div className="absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            404 <span className="text-indigo-300/50">•</span> PAGE NOT FOUND
          </div>

          <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Oops! You seem to be
            <span className="block bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              off the map.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg lg:mx-0">
            The page you’re looking for doesn’t exist, may have moved, or the link
            may be incorrect. Let’s get you back on track.
          </p>

          <div className="mx-auto mt-6 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-400 sm:text-sm lg:mx-0">
            <span className="shrink-0 text-indigo-300">URL</span>
            <span className="truncate">{pathname}</span>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:shadow-indigo-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to home
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-400/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              Explore projects
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto flex aspect-square w-full max-w-[22rem] items-center justify-center sm:max-w-[26rem]"
          aria-hidden="true"
        >
          <div className="absolute inset-4 rounded-full border border-dashed border-indigo-300/20 animate-[spin_48s_linear_infinite]" />
          <div className="absolute inset-12 rounded-full border border-white/[0.08]" />
          <div className="absolute left-[13%] top-[25%] h-2 w-2 rounded-full bg-indigo-300 shadow-[0_0_16px_4px_rgba(129,140,248,0.5)]" />
          <div className="absolute bottom-[18%] right-[21%] h-1.5 w-1.5 rounded-full bg-purple-300 shadow-[0_0_14px_4px_rgba(192,132,252,0.4)]" />
          <div className="absolute right-[15%] top-[30%] text-indigo-200/50">
            <Sparkles className="h-5 w-5" />
          </div>

          <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-full border border-white/10 bg-slate-900/70 shadow-[0_0_90px_rgba(99,102,241,0.14)] backdrop-blur-xl sm:h-64 sm:w-64">
            <div className="absolute inset-3 rounded-full border border-indigo-300/10" />
            <Compass className="mb-2 h-8 w-8 text-indigo-300" strokeWidth={1.5} />
            <span className="bg-gradient-to-b from-white to-indigo-200 bg-clip-text text-7xl font-black tracking-[-0.08em] text-transparent sm:text-8xl">
              404
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] text-slate-400 sm:text-xs">
              LOST IN THE PORTFOLIO
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

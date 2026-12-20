import { ArrowLeft, ArrowUpRight, FlaskConical, Lightbulb, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { designProjects } from '../data/designProjects';
import { projectCaseStudies } from '../data/projectCaseStudies';
import { NotFoundPage } from './NotFoundPage';

const allProjects = [...projects, ...designProjects];

export const ProjectDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = allProjects.find((item) => item.slug === slug);

  if (!project || !slug || !projectCaseStudies[slug]) {
    return <NotFoundPage />;
  }

  const caseStudy = projectCaseStudies[slug];

  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.12),transparent_58%)]" />
      <div className="absolute -left-40 top-1/3 -z-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <Link
          to="/portfolio"
          className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-indigo-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-indigo-300 uppercase">
              Project case study
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Visit live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <img
              src={project.imageUrl}
              alt={`${project.title} project preview`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-white">The problem</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{caseStudy.problem}</p>
            <h3 className="mt-6 text-sm font-semibold text-indigo-200">Who it is for</h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">{caseStudy.audience}</p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-white">What the experience focuses on</h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-300" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-white">Technical choices and rationale</h2>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caseStudy.decisions.map(({ choice, rationale }) => (
              <article key={choice} className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
                <h3 className="text-sm font-semibold text-indigo-200">{choice}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{rationale}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
          <h2 className="text-lg font-semibold text-white">Other approaches and trade-offs</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {caseStudy.alternatives.map(({ option, tradeoff }) => (
              <article key={option} className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
                <h3 className="text-sm font-semibold text-slate-200">{option}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{tradeoff}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-indigo-400/20 bg-indigo-400/[0.05] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Project challenge
            </p>
            <h2 className="mt-3 text-lg font-semibold text-white">What needed careful thought</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{caseStudy.challenge}</p>
          </article>
          <article className="rounded-2xl border border-purple-400/20 bg-purple-400/[0.05] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-purple-300">
              Future direction
            </p>
            <h2 className="mt-3 text-lg font-semibold text-white">Where it could go next</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{caseStudy.nextSteps}</p>
          </article>
        </section>

        <section className="mt-5 rounded-2xl border border-indigo-400/20 bg-indigo-400/[0.05] p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-indigo-300" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-white">Testing, validation, and security</h2>
          </div>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-400">
            These notes distinguish what can be seen in the live demo from what needs source-code evidence.
            No test, security, or bug-fix claims are made without a linked repository or change history.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
              <h3 className="text-sm font-semibold text-white">Tests to verify</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{caseStudy.quality.testing}</p>
            </article>
            <article className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
              <h3 className="text-sm font-semibold text-white">Input validation and errors</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{caseStudy.quality.validation}</p>
            </article>
            <article className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-white">Passwords and API keys</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{caseStudy.quality.security}</p>
            </article>
            <article className="rounded-xl border border-white/[0.08] bg-slate-950/40 p-5">
              <h3 className="text-sm font-semibold text-white">Verified bug fixes</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{caseStudy.quality.bugFixes}</p>
            </article>
          </div>
        </section>

        <div className="mt-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Explore more projects
          </Link>
        </div>
      </div>
    </main>
  );
};

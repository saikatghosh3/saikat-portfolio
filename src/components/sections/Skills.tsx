import { Code2, Palette, Wrench, TestTube2, Sparkles, Server } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Circle } from '../ui/animated-beam';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiMui,
  SiSass,
  SiAntdesign,
  SiGit,
  SiVite,
  SiWebpack,
  SiJest,
  SiCypress,
  SiTestinglibrary,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
} from 'react-icons/si';
import type { IconType } from 'react-icons';

type Brand = { name: string; Icon: IconType; color: string };

const brandLogos: Brand[] = [
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Next.js', Icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Framer', Icon: SiFramer, color: '#0055FF' },
  { name: 'Vite', Icon: SiVite, color: '#646CFF' },
  { name: 'MUI', Icon: SiMui, color: '#007FFF' },
  { name: 'Sass', Icon: SiSass, color: '#CC6699' },
  { name: 'Ant Design', Icon: SiAntdesign, color: '#0170FE' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'Webpack', Icon: SiWebpack, color: '#8DD6F9' },
  { name: 'Jest', Icon: SiJest, color: '#C21325' },
  { name: 'Cypress', Icon: SiCypress, color: '#17202C' },
  { name: 'Testing Library', Icon: SiTestinglibrary, color: '#E33332' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
  { name: 'Express.js', Icon: SiExpress, color: '#FFFFFF' },
  { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
  { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'Redis', Icon: SiRedis, color: '#DC382D' },
];

const beamLogos = [
  brandLogos.find((b) => b.name === 'React')!,
  brandLogos.find((b) => b.name === 'TypeScript')!,
  brandLogos.find((b) => b.name === 'Next.js')!,
  brandLogos.find((b) => b.name === 'Laravel')!,
  brandLogos.find((b) => b.name === 'Node.js')!,
  brandLogos.find((b) => b.name === 'MongoDB')!,
  brandLogos.find((b) => b.name === 'Tailwind CSS')!,
  brandLogos.find((b) => b.name === 'MUI')!,
];

const RING_SLOTS = beamLogos.length;
const RING_RADIUS = 37;
const ringPositions = Array.from({ length: RING_SLOTS }, (_, i) => {
  const angle = (-90 + (360 / RING_SLOTS) * i) * (Math.PI / 180);
  return {
    x: 50 + RING_RADIUS * Math.cos(angle),
    y: 50 + RING_RADIUS * Math.sin(angle),
  };
});

const timeline: Brand[] = [
  brandLogos.find((b) => b.name === 'React')!,
  brandLogos.find((b) => b.name === 'TypeScript')!,
  brandLogos.find((b) => b.name === 'JavaScript')!,
  brandLogos.find((b) => b.name === 'Next.js')!,
  brandLogos.find((b) => b.name === 'Node.js')!,
  brandLogos.find((b) => b.name === 'Express.js')!,
  brandLogos.find((b) => b.name === 'PHP')!,
  brandLogos.find((b) => b.name === 'Laravel')!,
  brandLogos.find((b) => b.name === 'MongoDB')!,
  brandLogos.find((b) => b.name === 'MySQL')!,
  brandLogos.find((b) => b.name === 'PostgreSQL')!,
  brandLogos.find((b) => b.name === 'Redis')!,
  brandLogos.find((b) => b.name === 'Tailwind CSS')!,
  brandLogos.find((b) => b.name === 'Framer')!,
  brandLogos.find((b) => b.name === 'Vite')!,
  brandLogos.find((b) => b.name === 'MUI')!,
  brandLogos.find((b) => b.name === 'Sass')!,
  brandLogos.find((b) => b.name === 'Git')!,
];

const skills = [
  {
    category: 'Frontend',
    icon: Code2,
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js'],
    description: 'Building modern, reactive user interfaces',
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
    description: 'Scalable APIs, databases and server logic',
  },
  {
    category: 'Styling',
    icon: Palette,
    items: ['Tailwind CSS', 'MUI', 'Sass', 'Ant Design'],
    description: 'Creating beautiful, responsive designs',
  },
  {
    category: 'Tools',
    icon: Wrench,
    items: ['Git', 'VS Code', 'Webpack', 'Vite'],
    description: 'Streamlining development workflow',
  },
  {
    category: 'Testing',
    icon: TestTube2,
    items: ['Jest', 'React Testing Library', 'Cypress'],
    description: 'Ensuring code reliability and quality',
  },
];

const categoryColors: Record<string, string> = {
  Frontend: 'from-cyan-500 to-blue-500',
  Backend: 'from-green-500 to-emerald-500',
  Styling: 'from-purple-500 to-pink-500',
  Tools: 'from-orange-500 to-red-500',
  Testing: 'from-emerald-500 to-teal-500',
};

const logoFor = (name: string) =>
  brandLogos.find((b) => b.name.toLowerCase() === name.toLowerCase());

export const Skills = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [tickerDuration, setTickerDuration] = useState(12);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const updateTicker = () => {
      if (marqueeRef.current) {
        const singleWidth = marqueeRef.current.scrollWidth / 2;
        setTickerDuration(Math.max(6, singleWidth / 110));
      }
    };
    updateTicker();
    window.addEventListener("resize", updateTicker);
    return () => window.removeEventListener("resize", updateTicker);
  }, []);

  return (
    <section id="skills" className="relative py-16 sm:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent" />

      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 orb-indigo rounded-full blur-2xl animate-pulse motion-reduce:animate-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 orb-purple rounded-full blur-2xl animate-pulse delay-1000 motion-reduce:animate-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium">MY EXPERTISE</span>
          </div>
          <div className="w-fit mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 text-center">
              Technical Skills
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeOut' }}
              className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
            />
          </div>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Over 2+ years of experience mastering these technologies and tools
          </p>
        </div>

        {/* Animated Skills Network */}
        <div
          className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-full border border-white/10 bg-white/[0.035] backdrop-blur-sm"
          role="img"
          aria-label="A network of frontend and backend technologies connected to the skills hub"
        >
          <motion.div
            className="absolute inset-0 z-0"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={reducedMotion ? undefined : { duration: 42, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[12%] rounded-full border border-dashed border-indigo-300/15" />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(148, 163, 184, 0.12)"
                strokeDasharray="0.5 2"
                strokeWidth="0.25"
              />
              {beamLogos.map((brand, i) => {
                const { x, y } = ringPositions[i];
                const path = `M ${x} ${y} L 50 50`;

                return (
                  <g key={brand.name}>
                    <path
                      d={path}
                      fill="none"
                      stroke={brand.color}
                      strokeOpacity="0.18"
                      strokeWidth="0.35"
                    />
                    <motion.path
                      d={path}
                      fill="none"
                      stroke={brand.color}
                      strokeLinecap="round"
                      strokeWidth="0.8"
                      initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={
                        reducedMotion
                          ? { pathLength: 0, opacity: 0 }
                          : { pathLength: [0, 0.72, 0], opacity: [0, 0.85, 0] }
                      }
                      transition={
                        reducedMotion
                          ? undefined
                          : {
                              duration: 4.8,
                              delay: i * 0.3,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                      }
                    />
                  </g>
                );
              })}
            </svg>

            {/* Technology nodes */}
            {beamLogos.map((brand, i) => (
              <div
                key={brand.name}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${ringPositions[i].x}%`, top: `${ringPositions[i].y}%` }}
              >
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : i * 0.08 }}
                >
                  <Circle
                    className="h-11 w-11 border-white/15 bg-slate-900/95 p-2 transition-transform duration-300 hover:scale-110 hover:border-white/45 sm:h-12 sm:w-12"
                    style={{ boxShadow: `0 0 22px -8px ${brand.color}88` }}
                  >
                    <brand.Icon className="h-full w-full" style={{ color: brand.color }} />
                  </Circle>
                </motion.div>
              </div>
            ))}
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-xl sm:h-36 sm:w-36"
            animate={
              reducedMotion
                ? undefined
                : { opacity: [0.45, 0.8, 0.45], scale: [0.94, 1.08, 0.94] }
            }
            transition={reducedMotion ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-300/30 bg-slate-900/95 shadow-[0_0_45px_-12px_rgba(129,140,248,0.65)] sm:h-28 sm:w-28">
            <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-base font-extrabold tracking-wide text-transparent sm:text-lg">
              Skills
            </span>
          </div>
        </div>

        {/* Scrolling Logo Marquee */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] py-5 backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-900 via-slate-900/80 to-transparent z-10" />
          <motion.div
            ref={marqueeRef}
            className="flex w-max items-center gap-10 sm:gap-12"
            animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: tickerDuration, repeat: Infinity, ease: 'linear' }
            }
          >
            {(reducedMotion ? [timeline] : [timeline, timeline]).map((track, trackIndex) => (
              <div
                key={trackIndex}
                aria-hidden={trackIndex === 1}
                className="flex shrink-0 gap-10 pr-10 sm:gap-12 sm:pr-12"
              >
                {track.map((brand) => (
                  <div
                    key={`${trackIndex}-${brand.name}`}
                    className="group/ticker flex shrink-0 flex-col items-center gap-2.5"
                  >
                    <div
                      className="rounded-xl border border-white/10 bg-white/5 p-3 transition-all duration-300 group-hover/ticker:scale-110 group-hover/ticker:border-white/30"
                      style={{ boxShadow: `0 0 12px -4px ${brand.color}66` }}
                    >
                      <brand.Icon className="h-8 w-8" style={{ color: brand.color }} />
                    </div>
                    <span className="text-xs font-medium text-gray-400 transition-colors duration-300 group-hover/ticker:text-white">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Skills Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {skills.map((skillGroup, index) => {
            const Icon = skillGroup.icon;
            const gradient = categoryColors[skillGroup.category] || 'from-cyan-500 to-blue-500';

            return (
              <motion.div
                key={skillGroup.category}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : index * 0.08, ease: 'easeOut' }}
                className="group relative backdrop-blur-sm bg-white/5 rounded-2xl border border-white/10 hover:border-white/25 transition-all duration-500 hover:transform hover:-translate-y-2"
              >
                {/* Card Gradient Border Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md -z-10`}
                />

                {/* Card Content */}
                <div className="relative p-6 sm:p-8">
                  {/* Header with Icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-10 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
                        <p className="text-gray-400 text-sm mt-1">{skillGroup.description}</p>
                      </div>
                    </div>

                    {/* Skill Count Badge */}
                    <div className="px-2 py-1 rounded-lg bg-white/10 border border-white/10">
                      <span className="text-xs font-medium text-gray-300">
                        {skillGroup.items.length} skills
                      </span>
                    </div>
                  </div>

                  {/* Skills Tags with Brand Logos */}
                  <div className="flex flex-wrap gap-2.5">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                        whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : skillIndex * 0.045 }}
                        className="group/tag relative flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:border-white/30 hover:text-white transition-all duration-300 hover:scale-105 cursor-default"
                      >
                        {(() => {
                          const brand = logoFor(skill);
                          return brand ? (
                            <brand.Icon
                              className="w-4 h-4"
                              style={{ color: brand.color }}
                            />
                          ) : null;
                        })()}
                        <span className="relative z-10">{skill}</span>
                        <span className={`absolute inset-0 rounded-full bg-gradient-to-r ${gradient} opacity-0 group-hover/tag:opacity-15 transition-opacity duration-300`} />
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

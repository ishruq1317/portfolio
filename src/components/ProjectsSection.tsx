'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard, { ProjectItem } from './ProjectCard';
import { projects as allProjects } from '@/data/projects';

type Filter = 'all' | ProjectItem['category'];

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All Works' },
  { key: 'ai', label: 'Medical AI & ML' },
  { key: 'fullstack', label: 'Full-Stack & Data' },
  { key: 'frontend', label: 'Web & UI' },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>('all');

  const filteredProjects =
    filter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-6 py-20 z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-xs font-mono text-pink-400 uppercase tracking-[0.25em] mb-2 block">
            03. Engineering Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Selected Works
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mt-3">
            Medical AI research, full-stack platforms and production web builds, each with a live demo, straight from my GitHub profile.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 self-start md:self-end">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === key
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {label} ({key === 'all' ? allProjects.length : allProjects.filter((p) => p.category === key).length})
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid (dense flow fills gaps left by full-width featured cards) */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 grid-flow-row-dense gap-7">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

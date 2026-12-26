import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LAB_PROJECTS } from '../../data/mainframeData';
import type { LabCategory } from '../../types';

const CATEGORIES: LabCategory[] = ['All', 'Interfaces', 'Systems', 'Audio'];

interface LabsPanelProps {
  onStartPitch: (topic: string) => void;
}

export function LabsPanel({ onStartPitch }: LabsPanelProps) {
  const [category, setCategory] = useState<LabCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(LAB_PROJECTS[0].id);

  const visibleProjects =
    category === 'All'
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((item) => item.category === category);

  return (
    <div className="flex flex-col gap-8">
      <div
        className="flex flex-wrap items-center gap-1 rounded-lg bg-neutral-100 p-1 w-fit"
        role="tablist"
        aria-label="Filter lab experiments"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3.5 py-1.5 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-black ${
                active
                  ? 'bg-white text-black font-medium shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-black/10 border-t border-b border-black/10">
        {visibleProjects.map((project) => {
          const isOpen = expandedId === project.id;
          return (
            <article key={project.id} className="py-5">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : project.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4 rounded-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-neutral-500 tabular-nums">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.stage}</span>
                  </div>
                  <h3 className="mt-1 font-heading text-[20px] leading-snug tracking-[-0.01em] text-black group-hover:opacity-70 transition-opacity duration-200">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700 max-w-[58ch]">
                    {project.summary}
                  </p>
                </div>
                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-black' : ''
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="mt-4 space-y-4 pt-4 border-t border-black/5">
                  <p className="text-[15px] leading-relaxed text-neutral-800 max-w-[60ch]">
                    {project.details}
                  </p>
                  <p className="text-[14px] text-neutral-600">{project.outcome}</p>
                  <button
                    type="button"
                    onClick={() => onStartPitch(project.title)}
                    className="inline-flex items-center justify-center rounded-full border border-black bg-white px-4 py-1.5 text-[14px] text-black whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
                  >
                    License or collaborate
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

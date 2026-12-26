import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { OPEN_ROLES } from '../../data/mainframeData';
import type { RoleDepartment } from '../../types';

const DEPARTMENTS: RoleDepartment[] = ['All', 'Design', 'Engineering', 'Operations'];

interface OpeningsPanelProps {
  onApplyRole: (roleTitle: string) => void;
}

export function OpeningsPanel({ onApplyRole }: OpeningsPanelProps) {
  const [department, setDepartment] = useState<RoleDepartment>('All');
  const [expandedId, setExpandedId] = useState<string | null>(OPEN_ROLES[0].id);

  const visibleRoles =
    department === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === department);

  return (
    <div className="flex flex-col gap-8">
      <div
        className="flex flex-wrap items-center gap-1 rounded-lg bg-neutral-100 p-1 w-fit"
        role="tablist"
        aria-label="Filter open positions"
      >
        {DEPARTMENTS.map((dept) => {
          const active = department === dept;
          return (
            <button
              key={dept}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDepartment(dept)}
              className={`rounded-md px-3.5 py-1.5 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-black ${
                active
                  ? 'bg-white text-black font-medium shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-black/10 border-t border-b border-black/10">
        {visibleRoles.map((role) => {
          const isOpen = expandedId === role.id;
          return (
            <article key={role.id} className="py-5">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : role.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4 rounded-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-neutral-500">
                    <span>{role.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.format}</span>
                  </div>
                  <h3 className="mt-1 font-heading text-[20px] leading-snug tracking-[-0.01em] text-black group-hover:opacity-70 transition-opacity duration-200">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-neutral-600 tabular-nums">
                    {role.compensation}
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
                    {role.summary}
                  </p>
                  <ul className="space-y-2 text-[14px] leading-relaxed text-neutral-700 list-disc pl-5">
                    {role.responsibilities.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onApplyRole(role.title)}
                    className="inline-flex items-center justify-center rounded-full bg-black px-5 py-2 text-[14px] text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
                  >
                    Apply for this role
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="text-[14px] leading-relaxed text-neutral-600">
        Don&apos;t see an exact fit?{' '}
        <button
          type="button"
          onClick={() => onApplyRole('General Application')}
          className="text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition-opacity duration-200"
        >
          Send us your portfolio anyway
        </button>
        . We always read thoughtful notes.
      </div>
    </div>
  );
}

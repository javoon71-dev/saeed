import { OPERATING_PHASES, SELECTED_WORK, STUDIO_CAPABILITIES } from '../../data/mainframeData';

interface StudioPanelProps {
  onStartPitch: (topic?: string) => void;
}

export function StudioPanel({ onStartPitch }: StudioPanelProps) {
  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="studio-overview-heading">
        <h3
          id="studio-overview-heading"
          className="font-heading text-[22px] leading-snug tracking-[-0.01em] text-black [text-wrap:balance]"
        >
          Small, senior teams designing and shipping digital products without agency drag.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-700 max-w-[62ch]">
          Mainframe operates from New York and London as an independent design and engineering
          practice. Every engagement pairs visual direction directly with production code so nothing
          is lost between prototype and launch.
        </p>
      </section>

      <section aria-labelledby="how-we-operate-heading">
        <h3
          id="how-we-operate-heading"
          className="text-[14px] font-medium text-neutral-500 mb-4"
        >
          How we operate
        </h3>
        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {OPERATING_PHASES.map((phase) => (
            <div key={phase.index} className="py-4 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-4">
              <div>
                <h4 className="font-heading text-[18px] text-black">
                  <span className="mr-2 tabular-nums text-neutral-400">{phase.index}</span>
                  {phase.title}
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700 max-w-[54ch]">
                  {phase.description}
                </p>
              </div>
              <span className="text-[13px] text-neutral-500 tabular-nums sm:text-right sm:pt-1 whitespace-nowrap">
                {phase.duration}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="capabilities-heading">
        <h3
          id="capabilities-heading"
          className="text-[14px] font-medium text-neutral-500 mb-4"
        >
          Capabilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {STUDIO_CAPABILITIES.map((cap) => (
            <div key={cap.index} className="border-t border-black/10 pt-3.5">
              <h4 className="font-heading text-[17px] text-black">
                <span className="mr-1.5 tabular-nums text-neutral-400">{cap.index}</span>
                {cap.title}
              </h4>
              <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-700">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="selected-work-heading">
        <h3
          id="selected-work-heading"
          className="text-[14px] font-medium text-neutral-500 mb-4"
        >
          Selected outcomes
        </h3>
        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {SELECTED_WORK.map((item) => (
            <div key={item.client} className="py-4">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-neutral-500 tabular-nums">
                <span>{item.discipline}</span>
                <span aria-hidden="true">·</span>
                <span>{item.year}</span>
              </div>
              <h4 className="mt-1 font-heading text-[18px] text-black">{item.client}</h4>
              <p className="mt-1 text-[14px] leading-relaxed text-neutral-700 max-w-[58ch]">
                {item.summary}
              </p>
              <p className="mt-2 text-[14px] font-medium text-black tabular-nums">
                {item.metric}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => onStartPitch()}
          className="inline-flex items-center justify-center rounded-full bg-black px-6 py-2.5 text-[15px] text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
        >
          Pitch us a project
        </button>
      </div>
    </div>
  );
}

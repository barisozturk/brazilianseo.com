import { useState, useRef } from 'react';

const phases = [
  {
    id: 'research',
    title: 'Research',
    description: 'Market analysis, competitor audit, and Brazilian search landscape mapping.',
  },
  {
    id: 'keywords',
    title: 'Keyword Discovery',
    description: 'Portuguese keyword research with regional dialect variations across Brazil.',
  },
  {
    id: 'content',
    title: 'Content Creation',
    description: 'Culturally adapted content written for Brazilian audiences and search intent.',
  },
  {
    id: 'localization',
    title: 'Localization',
    description: 'Technical hreflang, .br domain strategy, and Google Brazil geo-targeting.',
  },
  {
    id: 'links',
    title: 'Link Building',
    description: 'High-authority .br backlinks from Brazilian media and industry publications.',
  },
  {
    id: 'results',
    title: 'Results',
    description: 'Rankings achieved, traffic growth measured, conversions tracked and optimized.',
  },
];

export default function CaseStudyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const diff = startX.current - e.clientX;
    if (Math.abs(diff) > 40) {
      setActiveIndex((prev) =>
        diff > 0 ? Math.min(prev + 1, phases.length - 1) : Math.max(prev - 1, 0)
      );
    }
    isDragging.current = false;
  };

  return (
    <div className="my-12">
      <div className="relative mb-8">
        <div className="h-2 bg-brazil-green/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brazil-green to-brazil-yellow transition-all duration-500 rounded-full"
            style={{ width: `${((activeIndex + 1) / phases.length) * 100}%` }}
          />
        </div>
        <div
          ref={trackRef}
          className="flex justify-between mt-4 cursor-grab active:cursor-grabbing select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {phases.map((phase, i) => (
            <button
              key={phase.id}
              onClick={() => setActiveIndex(i)}
              className={`flex flex-col items-center gap-2 transition-all ${
                i <= activeIndex ? 'opacity-100' : 'opacity-40'
              }`}
              aria-label={`Phase: ${phase.title}`}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  i === activeIndex
                    ? 'bg-brazil-green border-brazil-green scale-125'
                    : i < activeIndex
                    ? 'bg-brazil-green border-brazil-green'
                    : 'bg-white border-brazil-green/30'
                }`}
              />
              <span className="font-sans text-xs font-medium text-text-dark hidden sm:block max-w-[80px] text-center">
                {phase.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-brazil-green/10 p-8 glow-green">
        <h3 className="font-serif text-2xl font-bold text-text-dark mb-3">
          {phases[activeIndex].title}
        </h3>
        <p className="font-sans text-muted leading-relaxed">{phases[activeIndex].description}</p>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setActiveIndex((p) => Math.max(p - 1, 0))}
            disabled={activeIndex === 0}
            className="px-4 py-2 rounded-lg border border-brazil-green/20 font-sans text-sm disabled:opacity-30 hover:bg-brazil-green hover:text-white transition-colors"
          >
            Previous
          </button>
          <button
            onClick={() => setActiveIndex((p) => Math.min(p + 1, phases.length - 1))}
            disabled={activeIndex === phases.length - 1}
            className="px-4 py-2 rounded-lg bg-brazil-green text-white font-sans text-sm disabled:opacity-30 hover:bg-brazil-green/90 transition-colors"
          >
            Next Phase
          </button>
        </div>
      </div>
    </div>
  );
}

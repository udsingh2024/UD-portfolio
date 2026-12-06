import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { skillCategories, type SkillNode } from '../data/skills';

interface DraggableChip {
  id: string;
  node: SkillNode;
  category: string;
  accent: string;
  xPercent: number;
  yPercent: number;
  rotate: number;
}

const INITIAL_LAYOUT: Array<{ x: number; y: number; r: number }> = [
  { x: 11, y: 20, r: -4 },
  { x: 25, y: 15, r: 3 },
  { x: 40, y: 21, r: -2 },
  { x: 55, y: 14, r: 4 },
  { x: 71, y: 20, r: -3 },
  { x: 86, y: 17, r: 2 },
  { x: 14, y: 40, r: 3 },
  { x: 29, y: 36, r: -5 },
  { x: 44, y: 42, r: 2 },
  { x: 59, y: 35, r: -3 },
  { x: 74, y: 41, r: 4 },
  { x: 88, y: 37, r: -2 },
  { x: 10, y: 60, r: -3 },
  { x: 24, y: 58, r: 4 },
  { x: 38, y: 62, r: -2 },
  { x: 53, y: 56, r: 3 },
  { x: 68, y: 61, r: -4 },
  { x: 83, y: 57, r: 2 },
  { x: 16, y: 80, r: 2 },
  { x: 31, y: 78, r: -3 },
  { x: 46, y: 82, r: 3 },
  { x: 61, y: 77, r: -2 },
  { x: 76, y: 81, r: 4 },
  { x: 89, y: 77, r: -3 },
  { x: 22, y: 28, r: 2 },
  { x: 50, y: 29, r: -2 },
  { x: 66, y: 49, r: 3 },
  { x: 35, y: 49, r: -4 },
];

export function Skills() {
  const initialChips = useMemo<DraggableChip[]>(() => {
    const all: DraggableChip[] = [];
    let idx = 0;
    for (const cat of skillCategories) {
      for (const node of cat.skills) {
        const slot = INITIAL_LAYOUT[idx % INITIAL_LAYOUT.length];
        all.push({
          id: `${cat.id}-${node.name}`,
          node,
          category: cat.label,
          accent: cat.accent,
          xPercent: slot.x,
          yPercent: slot.y,
          rotate: slot.r,
        });
        idx++;
      }
    }
    return all;
  }, []);

  const [groupedMode, setGroupedMode] = useState(false);
  const [chips, setChips] = useState<DraggableChip[]>(initialChips);
  const [selected, setSelected] = useState<{
    category: string;
    accent: string;
    node: SkillNode;
  }>({
    category: skillCategories[0].label,
    accent: skillCategories[0].accent,
    node: skillCategories[0].skills[0],
  });

  const canvasRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    chip: DraggableChip
  ) => {
    setSelected({
      category: chip.category,
      accent: chip.accent,
      node: chip.node,
    });
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      id: chip.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: chip.xPercent,
      origY: chip.yPercent,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStateRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const dxPercent = ((e.clientX - dragStateRef.current.startX) / rect.width) * 100;
    const dyPercent = ((e.clientY - dragStateRef.current.startY) / rect.height) * 100;

    const nextX = Math.max(7, Math.min(93, dragStateRef.current.origX + dxPercent));
    const nextY = Math.max(10, Math.min(90, dragStateRef.current.origY + dyPercent));
    const activeId = dragStateRef.current.id;

    setChips((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, xPercent: nextX, yPercent: nextY } : c
      )
    );
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#F8F8FA] border-t border-[#111111]/8"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-10">
        {/* Centered Header (DeckerJ Frame 00:10) */}
        <div className="text-center space-y-4">
          <span className="dj-pill inline-block rounded-full px-4 py-1 font-mono text-xs font-semibold text-[#111111]">
            Tools of my trade
          </span>
          <h2 className="font-display text-[clamp(2.1rem,4.6vw,3.8rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#111111]">
            Everything in its place.{' '}
            <span className="text-[#8E8E93]">Mostly.</span>
          </h2>
          <p className="mx-auto max-w-lg text-sm sm:text-base text-[#6E6E73]">
            Technologies I build with across languages, frontend, backend, databases &amp; tools. Drag pills around, click to inspect, or toggle Grouped View.
          </p>
        </div>

        {/* Playground Canvas Container */}
        <div className="rounded-[32px] bg-white border border-[#111111]/10 shadow-[0_20px_60px_rgba(17,17,17,0.05)] p-5 sm:p-7 space-y-6">
          {/* Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] border border-[#111111]/10 p-1">
              <button
                type="button"
                onClick={() => setGroupedMode(false)}
                className={`hidden md:inline-block rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  !groupedMode
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6E6E73] hover:text-[#111111]'
                }`}
              >
                Playground
              </button>
              <button
                type="button"
                onClick={() => setGroupedMode(true)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  groupedMode
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6E6E73] hover:text-[#111111]'
                }`}
              >
                Grouped Stack
              </button>
            </div>

            <div className="flex items-center gap-3">
              {!groupedMode && (
                <button
                  type="button"
                  onClick={() => setChips(initialChips)}
                  className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#111111]/12 px-3.5 py-1.5 font-mono text-[11px] text-[#6E6E73] hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset positions</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setGroupedMode((prev) => !prev)}
                className="hidden md:inline-flex items-center gap-2.5 dj-pill rounded-full px-4 py-1.5 text-xs font-semibold text-[#111111] cursor-pointer"
              >
                <span>Auto layout</span>
                <span
                  className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                    groupedMode ? 'bg-[#2557FF]' : 'bg-[#D4D4D8]'
                  }`}
                >
                  <span
                    className={`h-3 w-3 rounded-full bg-white transition-transform ${
                      groupedMode ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Interactive Draggable Canvas (Desktop when not grouped) */}
          {!groupedMode && (
            <div
              ref={canvasRef}
              className="hidden md:block relative h-[410px] w-full rounded-[24px] bg-[#FAFAFB] border border-[#111111]/8 overflow-hidden select-none"
            >
              {chips.map((chip) => {
                const isSelected = selected.node.name === chip.node.name;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onPointerDown={(e) => handlePointerDown(e, chip)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onMouseEnter={() =>
                      setSelected({
                        category: chip.category,
                        accent: chip.accent,
                        node: chip.node,
                      })
                    }
                    style={{
                      left: `${chip.xPercent}%`,
                      top: `${chip.yPercent}%`,
                      transform: `translate(-50%, -50%) rotate(${chip.rotate}deg)`,
                    }}
                    className={`absolute inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold touch-none cursor-grab active:cursor-grabbing transition-shadow ${
                      isSelected
                        ? 'bg-[#111111] text-white border-2 border-[#111111] shadow-[0_4px_0_#2557FF] z-20'
                        : 'dj-pill text-[#111111] z-10'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: chip.accent }}
                      className="h-2 w-2 rounded-full shrink-0"
                    />
                    <span>{chip.node.name}</span>
                    {chip.node.badge && (
                      <span className="font-mono text-[10px] opacity-70">
                        {chip.node.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Structured Category View (Always shown on mobile, or when Auto Layout / Grouped is active) */}
          <div
            className={`${
              groupedMode ? 'grid' : 'grid md:hidden'
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`}
          >
            {skillCategories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-[#F7F7F4] border border-[#111111]/8 p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      backgroundColor: cat.accent,
                      color: cat.accentInk ?? '#FFFFFF',
                    }}
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                  >
                    {cat.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#76767a]">
                    {cat.skills.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isFocused = selected.node.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setSelected({
                            category: cat.label,
                            accent: cat.accent,
                            node: skill,
                          })
                        }
                        onMouseEnter={() =>
                          setSelected({
                            category: cat.label,
                            accent: cat.accent,
                            node: skill,
                          })
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                          isFocused
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'bg-white border-[#111111]/12 text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        {skill.name}
                        {skill.badge ? ` (${skill.badge})` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Live Technology Description Strip */}
          <div className="rounded-2xl bg-[#F7F7F4] border border-[#111111]/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: selected.accent }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E73]">
                  {selected.category}
                </span>
                <span className="font-display text-base font-extrabold text-[#111111]">
                  · {selected.node.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#52524E]">
                {selected.node.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 shrink-0">
              {[
                'System Design Thinking',
                'Leadership',
                'Agile Collaboration',
                'Technical Communication',
              ].map((soft) => (
                <span
                  key={soft}
                  className="rounded-full bg-white border border-[#111111]/10 px-3 py-1 font-mono text-[10px] text-[#6E6E73]"
                >
                  {soft}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

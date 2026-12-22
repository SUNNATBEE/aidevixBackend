'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './terminal.module.css';

// lib/common.sh banner_full dagi logolar (keng va tor terminal uchun).
const LOGO_WIDE = [
  '   █████╗ ██╗██████╗ ███████╗██╗   ██╗██╗██╗  ██╗',
  '  ██╔══██╗██║██╔══██╗██╔════╝██║   ██║██║╚██╗██╔╝',
  '  ███████║██║██║  ██║█████╗  ██║   ██║██║ ╚███╔╝ ',
  '  ██╔══██║██║██║  ██║██╔══╝  ╚██╗ ██╔╝██║ ██╔██╗ ',
  '  ██║  ██║██║██████╔╝███████╗ ╚████╔╝ ██║██╔╝ ██╗',
  '  ╚═╝  ╚═╝╚═╝╚═════╝ ╚══════╝  ╚═══╝  ╚═╝╚═╝  ╚═╝',
];
const LOGO_NARROW = [
  '   █████╗ ██████╗ ',
  '  ██╔══██╗██╔══██╗',
  '  ███████║██║  ██║',
  '  ██╔══██║██║  ██║',
  '  ██║  ██║██████╔╝',
  '  ╚═╝  ╚═╝╚═════╝ ',
];
// lib/ui.sh UI_GRAD (256 rang: 51 45 39 75 111 147 183 201 165 129 93 57 33), so'z bo'ylab bir marta.
const GRADIENT = ['#00ffff', '#00d7ff', '#00afff', '#5fafff', '#87afff', '#afafff', '#d7afff', '#ff00ff', '#d700ff', '#af00ff', '#8700ff', '#5f00ff', '#0087ff'];
// Odam yozgandek notekis ritm (soniya).
const TYPED: [string, number][] = [['a', 0.5], ['i', 0.68], ['d', 0.77], ['e', 1.02], ['v', 1.16], ['i', 1.22], ['x', 1.47]];
const LOGO_START = 2.05;
const ROW_TIME = 0.37;

const at = (seconds: number) => ({ '--d': `${seconds.toFixed(3)}s` }) as CSSProperties;

function Logo({ rows, className }: { rows: string[]; className: string }) {
  const step = ROW_TIME / rows[0].length;
  return (
    <div className={`${styles.logo} ${className}`}>
      {rows.map((row, r) => (
        <div key={r}>
          {Array.from(row).map((c, k) =>
            c === ' ' ? ' ' : (
              <span
                key={k}
                className={c === '█' ? `${styles.ch} ${styles.block}` : styles.ch}
                // Soya chiziqlari xiraroq — harflar aniq o'qiladi.
                style={{ ...at(LOGO_START + r * ROW_TIME + k * step), color: GRADIENT[Math.floor((k * GRADIENT.length) / row.length)] + (c === '█' ? '' : '66') }}
              >
                {c}
              </span>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

export default function TerminalHero({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] text-[#c9d1d9] shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#161b22] px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 text-xs text-[#8b949e]">Aidevix CLI</span>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="ml-auto rounded-md px-2 py-1 text-xs text-[#8b949e] hover:text-[#f0f6fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:hidden"
        >
          Qayta ko&apos;rish
        </button>
      </div>

      <p className="sr-only">
        Terminalda aidevix buyrug&apos;i yoziladi, Aidevix logosi chiqadi va {count} ta AI CLI agentdan iborat menyu ochiladi.
      </p>

      <div key={run} aria-hidden="true" className={`${styles.screen} ${visible ? '' : styles.paused} px-3.5 py-4 sm:px-6`}>
        <div>
          <span className="text-[#ff5fd2]">❯ </span>
          {TYPED.map(([c, t], i) => (
            <span key={i} className={`${styles.ch} text-[#58e6ff]`} style={at(t)}>{c}</span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 sm:justify-start sm:gap-12">
          <Logo rows={LOGO_WIDE} className="hidden sm:block" />
          <Logo rows={LOGO_NARROW} className="sm:hidden" />
          <div className={`${styles.mark} w-24 shrink-0 sm:w-36 lg:w-48`} style={at(4.35)} />
        </div>

        <div className={`${styles.line} mt-3`} style={at(4.55)}>
          <b className="text-[#f0f6fc]">Aidevix</b>   <span className="text-[#8b949e]">barcha AI agentlar — bitta pultda</span>
        </div>
        <div className={`${styles.line} mt-2 overflow-hidden text-[#484f58]`} style={at(4.7)}>{'─'.repeat(44)}</div>
        <div className={`${styles.line} text-[#8b949e]`} style={at(4.8)}>› qidirish   1/{count}</div>
        <div className={styles.line} style={at(4.95)}><span className="text-[#af87ff]">▸ ○ </span><b className="text-[#f0f6fc]">Claude Code</b></div>
        <div className={styles.line} style={at(5.1)}>  ○ OpenAI Codex</div>
        <div className={styles.line} style={at(5.25)}>  ○ Gemini CLI</div>
        <div className={styles.line} style={at(5.4)}>  ○ GitHub Copilot</div>
        <div className={`${styles.line} mt-2 text-[#8b949e]`} style={at(5.55)}>↑↓ harakat   ⏎ ishga tushirish   <span className={styles.cursor} style={at(5.6)} /></div>
      </div>
    </div>
  );
}

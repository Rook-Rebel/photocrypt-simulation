import React from 'react';

export function GlowDot({ color = 'cyan', pulse = false }) {
  const bg = color === 'cyan' ? 'bg-cyan-400' : color === 'violet' ? 'bg-violet-400' : 'bg-green-400';
  const shadow = color === 'cyan'
    ? '0 0 6px #22d3ee, 0 0 12px #22d3ee88'
    : color === 'violet'
    ? '0 0 6px #a78bfa, 0 0 12px #a78bfa88'
    : '0 0 6px #4ade80, 0 0 12px #4ade8088';
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${bg} ${pulse ? 'animate-pulse' : ''}`}
      style={{ boxShadow: shadow }}
    />
  );
}

export function StageBadge({ n, label, active, done }) {
  const base = 'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border';
  const cls = active
    ? `${base} bg-cyan-400/20 text-cyan-300 border-cyan-400/40`
    : done
    ? `${base} bg-green-400/10 text-green-400 border-green-400/20`
    : `${base} bg-slate-800/50 text-slate-500 border-slate-700/40`;
  const dotCls = done
    ? 'bg-green-400 text-black'
    : active
    ? 'bg-cyan-400 text-black'
    : 'bg-slate-700 text-slate-400';
  return (
    <div className={cls}>
      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] ${dotCls}`}>
        {done ? '✓' : n}
      </span>
      {label}
    </div>
  );
}

export function DeviceCard({ label, side, active, receiving }) {
  return (
    <div
      className={`relative rounded-2xl p-5 card-glass transition-all duration-700 ${active ? 'device-active border-cyan-400/40' : 'border-slate-700/40'}`}
      style={{ minWidth: 140, minHeight: 200 }}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="text-xs font-mono text-cyan-400/60 tracking-widest uppercase">{label}</div>
        <div className="relative w-14 h-20 rounded-xl border border-cyan-400/30 bg-slate-900/80 flex flex-col items-center justify-center gap-2 overflow-hidden scan-effect">
          <div className={`w-3 h-3 rounded-full transition-all duration-300 ${active ? 'led-on' : 'led-off'}`} />
          <div className="w-8 border-t border-cyan-400/20" />
          <div
            className={`w-2 h-2 rounded-full transition-all duration-500 ${receiving ? 'bg-violet-400' : 'bg-slate-700'}`}
            style={receiving ? { boxShadow: '0 0 8px #a78bfa, 0 0 16px #a78bfa' } : {}}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/5 to-transparent pointer-events-none" />
        </div>
        <div className="flex gap-1 items-center">
          <span className="text-[10px] font-mono text-slate-500">{side === 'left' ? 'გადაცემა' : 'მიღება'}</span>
          <GlowDot color={active ? 'cyan' : 'violet'} pulse={active} />
          <span className="text-[10px] font-mono text-slate-500">{side === 'left' ? 'მიღება' : 'გადაცემა'}</span>
        </div>
        <div className="text-[10px] text-slate-500 font-mono text-center">
          {side === 'left' ? 'LED / ინფრაწითელი LED' : 'ფოტოდეტექტორი'}
        </div>
      </div>
    </div>
  );
}

export function LightBeam({ active, bits }) {
  const colors = ['#22d3ee', '#a78bfa', '#67e8f9', '#818cf8'];
  const particles = (active && bits)
    ? bits.slice(0, 16).split('').map((b, i) => ({
        id: i,
        on: b === '1',
        color: colors[i % colors.length],
        delay: i * 0.07,
        duration: 1.1 + (i % 3) * 0.15,
        size: b === '1' ? 8 + (i % 3) * 4 : 0,
        y: 50 + (i % 3 - 1) * 20,
      }))
    : [];

  return (
    <div className="flex-1 relative flex flex-col items-center justify-center min-w-0 px-2" style={{ minHeight: 80 }}>
      <div className="w-full h-0.5 rounded-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      <div className="w-full relative h-8 mt-1 overflow-hidden light-beam-container" style={{ minWidth: 40 }}>
        {particles.filter(p => p.on).map(p => (
          <div
            key={p.id}
            className="beam-particle-anim absolute rounded-full"
            style={{
              '--delay': `${p.delay}s`,
              '--duration': `${p.duration}s`,
              width: p.size,
              height: p.size,
              top: `${p.y}%`,
              transform: 'translateY(-50%)',
              background: p.color,
              boxShadow: `0 0 ${p.size}px ${p.color}, 0 0 ${p.size * 2}px ${p.color}88`,
            }}
          />
        ))}
      </div>
      {active && bits && (
        <div className="flex gap-0 flex-wrap justify-center mt-1 max-w-full">
          {bits.slice(0, 16).split('').map((b, i) => (
            <span key={i} className={`font-mono text-[8px] ${b === '1' ? 'text-cyan-400' : 'text-slate-600'}`}>{b}</span>
          ))}
        </div>
      )}
      <div className="text-[9px] text-slate-500 font-mono mt-1">სინათლის არხი</div>
    </div>
  );
}

export function SignalMeter({ quality, errorRate, status }) {
  const statusColor = status === 'სტაბილური' ? '#4ade80' : status === 'ხმაურიანი' ? '#facc15' : '#f87171';
  const barColor = quality > 70 ? '#4ade80' : quality > 40 ? '#facc15' : '#f87171';
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 font-mono">სიგნალის ხარისხი</span>
        <span className="text-sm font-mono font-bold" style={{ color: barColor }}>{quality}%</span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${quality}%`, background: `linear-gradient(90deg, ${barColor}88, ${barColor})`, boxShadow: `0 0 8px ${barColor}` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 font-mono">შეცდომის მაჩვენებელი</span>
        <span className="text-sm font-mono font-bold text-red-400">{errorRate}%</span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-red-500 transition-all duration-700"
          style={{ width: `${errorRate}%`, boxShadow: '0 0 6px #f87171' }}
        />
      </div>
      <div className="flex items-center gap-2 mt-1">
        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: statusColor, boxShadow: `0 0 6px ${statusColor}` }} />
        <span className="text-xs font-mono font-semibold" style={{ color: statusColor }}>{status}</span>
      </div>
    </div>
  );
}

export function SliderControl({ label, value, min, max, onChange, unit, options, optionLabels }) {
  if (options) {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-xs font-mono text-slate-400">
          <span>{label}</span>
          <span className="text-cyan-400">
            {optionLabels ? optionLabels[options.indexOf(value)] : value}
          </span>
        </div>
        <div className="flex gap-1">
          {options.map((o, idx) => (
            <button
              key={o}
              onClick={() => onChange(o)}
              className={`flex-1 py-1 rounded text-[10px] font-mono transition-all border ${
                value === o
                  ? 'bg-cyan-400/30 text-cyan-300 border-cyan-400/50'
                  : 'bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-500'
              }`}
            >
              {optionLabels ? optionLabels[idx] : o}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-xs font-mono text-slate-400">
        <span>{label}</span>
        <span className="text-cyan-400">{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-cyan-400 h-1.5 rounded"
      />
      <div className="flex justify-between text-[9px] text-slate-600 font-mono">
        <span>{min}{unit}</span><span>{max}{unit}</span>
      </div>
    </div>
  );
}

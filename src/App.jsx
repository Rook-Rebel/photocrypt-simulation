import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GlowDot, DeviceCard, LightBeam, StageBadge } from './components.jsx';
import SimulationStages from './SimulationStages.jsx';
import ResearchPanel from './ResearchPanel.jsx';
import { toBinary, xorEncrypt, STAGE_LABELS } from './utils.js';

export default function App() {
  const [message, setMessage] = useState('HELLO');
  const [stage, setStage] = useState(-1);
  const [running, setRunning] = useState(false);
  const [binaryData, setBinaryData] = useState([]);
  const [encryptedData, setEncryptedData] = useState([]);
  const [encBits, setEncBits] = useState('');
  const [lightActive, setLightActive] = useState(false);
  const [receiverActive, setReceiverActive] = useState(false);
  const [frequency, setFrequency] = useState('medium');
  const [distance, setDistance] = useState(30);
  const [angle, setAngle] = useState(0);
  const [lighting, setLighting] = useState(20);
  const timerRef = useRef(null);

  const clearTimers = useCallback(() => { if (timerRef.current) clearTimeout(timerRef.current); }, []);
  useEffect(() => () => clearTimers(), [clearTimers]);
  const delay = ms => new Promise(res => { timerRef.current = setTimeout(res, ms); });

  async function runSimulation() {
    if (running || !message.trim()) return;
    setRunning(true);
    setLightActive(false);
    setReceiverActive(false);
    setEncBits('');
    setBinaryData([]);
    setEncryptedData([]);

    setStage(0);
    const msg = message.trim().toUpperCase();
    const binRows = toBinary(msg);
    setBinaryData(binRows);
    await delay(1800);

    setStage(1);
    const encRows = xorEncrypt(binRows);
    setEncryptedData(encRows);
    setEncBits(encRows.map(r => r.encrypted).join(''));
    await delay(2000);

    setStage(2);
    setLightActive(true);
    await delay(3000);

    setStage(3);
    setReceiverActive(true);
    await delay(2000);

    setStage(4);
    await delay(2000);

    setStage(5);
    setLightActive(false);
    setRunning(false);
  }

  function reset() {
    clearTimers();
    setStage(-1);
    setRunning(false);
    setLightActive(false);
    setReceiverActive(false);
    setBinaryData([]);
    setEncryptedData([]);
    setEncBits('');
  }

  return (
    <div className="min-h-screen grid-bg text-slate-100 font-sans">

      {/* HERO */}
      <section className="relative overflow-hidden px-4 pt-16 pb-12 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #22d3ee 0%, #6366f1 50%, transparent 70%)' }}
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1 text-xs font-mono text-cyan-400 mb-6">
            <GlowDot color="cyan" pulse /> STEM კვლევითი პროექტი — 2026
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-2 leading-tight">
            <span className="text-cyan-300 text-glow-cyan">Photo</span>
            <span className="text-white">crypt</span>
          </h1>
          <p className="text-xl sm:text-2xl font-mono text-slate-400 mb-1 tracking-widest">ფოტოკრიფტი</p>
          <p className="text-base sm:text-lg text-cyan-100/80 font-medium mb-2">
            დაშიფრული ოფლაინ კომუნიკაცია სინათლის საშუალებით
          </p>
          <p className="text-sm text-slate-400 mb-6">
            Encrypted offline communication through light
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            ფოტოკრიფტი არის ორმხრივი საკომუნიკაციო მოდული, რომელიც ორ სისტემას საშუალებას
            აძლევს გაცვალონ მოკლე დაშიფრული მონაცემები ხილული ან ინფრაწითელი სინათლის
            საშუალებით, ქსელთან დაკავშირების გარეშე. Wi-Fi-ის გარეშე. Bluetooth-ის გარეშე.
            რადიოკავშირის გარეშე. ინტერნეტის გარეშე.
          </p>
        </div>
      </section>

      {/* SIMULATION */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-1">ცოცხალი სიმულაცია</h2>
          <p className="text-slate-400 text-sm">შეიყვანე შეტყობინება და ნახე, როგორ გადადის დაშიფრული მონაცემი სინათლის საშუალებით</p>
        </div>

        {/* Stage progress pills */}
        {stage >= 0 && (
          <div className="flex flex-wrap gap-2 justify-center mb-8 stage-enter">
            {STAGE_LABELS.map((l, i) => (
              <StageBadge key={i} n={i + 1} label={l} active={stage === i} done={stage > i} />
            ))}
          </div>
        )}

        {/* Device row */}
        <div className="card-glass rounded-2xl p-4 sm:p-6 mb-6">
          <div className="flex items-center gap-2 sm:gap-4">
            <DeviceCard label="მოწყობილობა A" side="left" active={stage >= 0 && stage < 3} receiving={false} />
            <LightBeam active={lightActive} bits={encBits} />
            <DeviceCard label="მოწყობილობა B" side="right" active={false} receiving={receiverActive} />
          </div>
        </div>

        {/* Input */}
        <div className="card-glass rounded-2xl p-5 sm:p-6 mb-6">
          <label className="block text-xs font-mono text-cyan-400/70 mb-2 uppercase tracking-widest">
            შეტყობინების შეყვანა
          </label>
          <div className="flex gap-3 flex-wrap">
            <input
              value={message}
              onChange={e => setMessage(e.target.value.slice(0, 20))}
              disabled={running}
              maxLength={20}
              placeholder="შეიყვანე მოკლე შეტყობინება..."
              className="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 font-mono text-white text-sm focus:outline-none focus:border-cyan-400/60 transition-all placeholder-slate-600"
            />
            {stage >= 0 && !running && (
              <button
                onClick={reset}
                className="px-4 py-3 rounded-xl border border-slate-600 text-slate-400 text-sm font-mono hover:border-slate-400 transition-all"
              >
                გასუფთავება
              </button>
            )}
            <button
              onClick={runSimulation}
              disabled={running || !message.trim()}
              className={`px-6 py-3 rounded-xl text-sm font-mono font-semibold transition-all ${
                running || !message.trim()
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-black'
              }`}
              style={!running && message.trim() ? { boxShadow: '0 0 20px #22d3ee44' } : {}}
            >
              {running ? (
                <span className="flex items-center gap-2">
                  <span className="spinner-ring w-4 h-4 inline-block" />
                  გადაცემა მიმდინარეობს...
                </span>
              ) : 'გაგზავნა სინათლით →'}
            </button>
          </div>
        </div>

        <SimulationStages
          stage={stage}
          binaryData={binaryData}
          encryptedData={encryptedData}
          encBits={encBits}
          message={message}
          onReset={reset}
        />
      </section>

      {/* RESEARCH VARIABLES */}
      <ResearchPanel
        frequency={frequency} distance={distance} angle={angle} lighting={lighting}
        setFrequency={setFrequency} setDistance={setDistance} setAngle={setAngle} setLighting={setLighting}
      />

      {/* SCIENTIFIC PRINCIPLES */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-glass rounded-2xl p-6 box-glow-cyan">
            <div className="flex items-center gap-2 mb-4">
              <GlowDot color="cyan" pulse />
              <h3 className="text-base font-semibold text-cyan-300">მეცნიერული პრინციპი</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              ციფრული მონაცემები შედგება 0-ებისა და 1-ებისგან. ფოტოკრიფტი ამ ბიტებს სწრაფი
              სინათლის იმპულსებით გამოსახავს. ფოტოდეტექტორი კითხულობს სინათლის ინტენსივობის
              ცვლილებებს და მათ ისევ ელექტრულ სიგნალებად გარდაქმნის. რადგან სინათლე
              რადიოტალღების მსგავსად კედლებს არ გადის, იქმნება{' '}
              <span className="text-cyan-300 font-medium">ფიზიკურად კონტროლირებადი კომუნიკაციის არხი</span> — 
              ოთახის გარეთ მყოფი პირი სიგნალს მარტივად ვერ მიიღებს.
            </p>
          </div>
          <div className="card-glass rounded-2xl p-6 box-glow-violet">
            <div className="flex items-center gap-2 mb-4">
              <GlowDot color="violet" pulse />
              <h3 className="text-base font-semibold text-violet-300">ორმხრივი დიზაინი</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              ფოტოკრიფტის თითოეულ მოდულს აქვს როგორც{' '}
              <span className="text-cyan-300">სინათლის გადამცემი ნაწილი (LED/ინფრაწითელი LED)</span>,
              ისე{' '}
              <span className="text-violet-300">სინათლის მიმღები ნაწილი (ფოტოდეტექტორი)</span>.
              ეს შესაძლებელს ხდის სრულ ორმხრივ კომუნიკაციას ერთი და იმავე ოპტიკური არხით.
            </p>
            <div className="flex items-center gap-1 flex-wrap text-[10px] font-mono mt-2">
              {['მოწყობილობა A', '↔', 'სინათლე', '↔', 'მოწყობილობა B'].map((l, i) => (
                <span key={i} className={i % 2 === 0 ? 'bg-slate-800 px-2 py-1 rounded text-cyan-300' : 'text-slate-500'}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM DIAGRAM */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-1">სისტემის სქემა</h2>
        </div>
        <div className="card-glass rounded-2xl p-6 overflow-x-auto">
          <div className="flex items-center gap-1.5 justify-start w-fit mx-auto">
            {[
              { label: 'კომპიუტერი /\nსენსორი', sub: 'დახურული სისტემა', color: '#94a3b8' },
              { arrow: true },
              { label: 'ფოტოკრიფტი\nმოწყობილობა A', sub: 'დაშიფვრა', color: '#22d3ee' },
              { arrow: true },
              { label: 'LED /\nინფრ. LED', sub: 'გადამცემი', color: '#facc15' },
              { arrow: true, light: true },
              { label: 'ფოტო-\nდეტექტორი', sub: 'მიმღები', color: '#a78bfa' },
              { arrow: true },
              { label: 'ფოტოკრიფტი\nმოწყობილობა B', sub: 'გაშიფვრა', color: '#22d3ee' },
              { arrow: true },
              { label: 'მიღებული\nმონაცემი', sub: 'გამოსავალი', color: '#4ade80' },
            ].map((item, i) => {
              if (item.arrow) {
                return (
                  <div key={i} className="flex flex-col items-center gap-0.5 shrink-0">
                    <div
                      className={`h-0.5 w-6 ${item.light ? '' : 'bg-slate-600'}`}
                      style={item.light
                        ? { background: 'linear-gradient(90deg, #facc15, #22d3ee, #a78bfa)', boxShadow: '0 0 6px #22d3ee' }
                        : {}}
                    />
                    {item.light && <span className="text-[7px] font-mono text-cyan-400">≋</span>}
                  </div>
                );
              }
              return (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1 bg-slate-900/80 rounded-xl border px-2.5 py-2 shrink-0"
                  style={{ borderColor: `${item.color}44`, minWidth: 70 }}
                >
                  <div className="text-[9px] font-mono text-center leading-tight" style={{ color: item.color }}>
                    {item.label.split('\n').map((l, j) => <span key={j} className="block">{l}</span>)}
                  </div>
                  <div className="text-[7px] text-slate-500 font-mono text-center">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="card-glass rounded-2xl p-8 border border-cyan-400/10">
          <div className="flex justify-center gap-3 mb-6">
            <GlowDot color="cyan" pulse />
            <GlowDot color="violet" pulse />
            <GlowDot color="cyan" pulse />
          </div>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
            ფოტოკრიფტი არ არის შექმნილი ინტერნეტის ჩასანაცვლებლად. მისი მიზანია იყოს{' '}
            <span className="text-cyan-300 font-medium">უსაფრთხო დამხმარე კომუნიკაციის არხი</span>{' '}
            იმ შემთხვევებისთვის, როდესაც სისტემებს სჭირდებათ მოკლე, კონტროლირებადი და
            ოფლაინ მონაცემთა მიმოცვლა — ისეთ გარემოში, სადაც საჭიროა ელექტრომაგნიტური
            ემისიების შემცირება ან ფიზიკურად დაცული კომუნიკაციის არხი.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            <span className="text-xl font-bold text-cyan-300 font-mono text-glow-cyan">Photocrypt</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400 font-mono text-sm">ფოტოკრიფტი</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-500 font-mono text-xs">STEM 2026</span>
          </div>
        </div>
      </section>

    </div>
  );
}

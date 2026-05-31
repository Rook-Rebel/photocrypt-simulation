import React from 'react';
import { StageBadge } from './components.jsx';
import { ENCRYPTION_KEY } from './utils.js';

function BinaryTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-mono border-collapse">
        <thead>
          <tr className="border-b border-cyan-400/20">
            <th className="text-left py-1.5 px-2 text-cyan-400/60">სიმბოლო</th>
            <th className="text-left py-1.5 px-2 text-cyan-400/60">ASCII კოდი</th>
            <th className="text-left py-1.5 px-2 text-cyan-400/60">ბინარული კოდი (8 ბიტი)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-800/60 stage-enter" style={{ animationDelay: `${i * 0.05}s` }}>
              <td className="py-1.5 px-2 text-white font-bold">{r.char}</td>
              <td className="py-1.5 px-2 text-violet-300">{r.char.charCodeAt(0)}</td>
              <td className="py-1.5 px-2">
                {r.bits.split('').map((b, j) => (
                  <span key={j} className={b === '1' ? 'text-cyan-400' : 'text-slate-500'}>{b}</span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EncryptTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <div className="text-[10px] text-slate-400 font-mono mb-2">
        XOR გასაღები: <span className="text-yellow-400">{ENCRYPTION_KEY}</span>
        <span className="ml-2 text-slate-500">— სასწავლო სიმულაცია</span>
      </div>
      <table className="w-full text-xs font-mono border-collapse">
        <thead>
          <tr className="border-b border-violet-400/20">
            <th className="text-left py-1.5 px-2 text-violet-400/60">სიმბოლო</th>
            <th className="text-left py-1.5 px-2 text-violet-400/60">საწყისი მონაცემი</th>
            <th className="text-left py-1.5 px-2 text-yellow-400/60">XOR გასაღები</th>
            <th className="text-left py-1.5 px-2 text-cyan-400/60">დაშიფრული მონაცემი</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-800/60 stage-enter" style={{ animationDelay: `${i * 0.06}s` }}>
              <td className="py-1.5 px-2 text-white font-bold">{r.char}</td>
              <td className="py-1.5 px-2 text-slate-400">{r.bits}</td>
              <td className="py-1.5 px-2 text-yellow-400">{ENCRYPTION_KEY}</td>
              <td className="py-1.5 px-2">
                {r.encrypted.split('').map((b, j) => (
                  <span key={j} className={b === '1' ? 'text-cyan-400 font-bold' : 'text-slate-500'}>{b}</span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LedRow({ bits }) {
  return (
    <div className="flex flex-wrap gap-1 items-center">
      <span className="text-[10px] text-slate-400 font-mono w-16 shrink-0">LED იმპულსები</span>
      {bits.slice(0, 24).split('').map((b, i) => (
        <div
          key={i}
          className={`w-4 h-4 rounded-sm transition-all duration-100 ${b === '1' ? 'led-on' : 'led-off'}`}
          title={b === '1' ? 'LED ანთებულია' : 'LED გამორთულია'}
        />
      ))}
    </div>
  );
}

function DecryptTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <div className="text-[10px] text-slate-400 font-mono mb-2">
        XOR გასაღების ხელახლა გამოყენება <span className="text-yellow-400">{ENCRYPTION_KEY}</span> აბრუნებს დაშიფრულ მონაცემს საწყის ფორმაში
      </div>
      <table className="w-full text-xs font-mono border-collapse">
        <thead>
          <tr className="border-b border-green-400/20">
            <th className="text-left py-1.5 px-2 text-green-400/60">სიმბოლო</th>
            <th className="text-left py-1.5 px-2 text-cyan-400/60">დაშიფრული მონაცემი</th>
            <th className="text-left py-1.5 px-2 text-yellow-400/60">XOR გასაღები</th>
            <th className="text-left py-1.5 px-2 text-green-400/60">გაშიფრული მონაცემი</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-800/60 stage-enter" style={{ animationDelay: `${i * 0.06}s` }}>
              <td className="py-1.5 px-2 text-white font-bold">{r.char}</td>
              <td className="py-1.5 px-2 text-slate-400">{r.encrypted}</td>
              <td className="py-1.5 px-2 text-yellow-400">{ENCRYPTION_KEY}</td>
              <td className="py-1.5 px-2 text-green-400">{r.bits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SimulationStages({ stage, binaryData, encryptedData, encBits, message, onReset }) {
  if (stage < 0) return null;

  return (
    <div className="flex flex-col gap-4 stage-enter">

      {/* Stage 1 */}
      <div className="card-glass rounded-2xl overflow-hidden">
        <div className={`px-5 py-3 border-b flex items-center gap-3 ${stage === 0 ? 'border-cyan-400/30 bg-cyan-400/5' : 'border-slate-700/50'}`}>
          <StageBadge n={1} label="ბინარულ კოდად გარდაქმნა" active={stage === 0} done={stage > 0} />
          {stage === 0 && <span className="text-[10px] font-mono text-slate-500 ml-auto hidden sm:block">სიმბოლოების 8-ბიტიან ASCII კოდად გარდაქმნა</span>}
        </div>
        {binaryData.length > 0 && (
          <div className="p-5"><BinaryTable rows={binaryData} /></div>
        )}
      </div>

      {/* Stage 2 */}
      {stage >= 1 && (
        <div className="card-glass rounded-2xl overflow-hidden border border-violet-400/10 stage-enter">
          <div className={`px-5 py-3 border-b flex items-center gap-3 ${stage === 1 ? 'border-violet-400/30 bg-violet-400/5' : 'border-slate-700/50'}`}>
            <StageBadge n={2} label="დაშიფვრა" active={stage === 1} done={stage > 1} />
            <span className="text-[10px] font-mono text-yellow-400/60 ml-auto hidden sm:block">⚠ სასწავლო სიმულაცია</span>
          </div>
          {encryptedData.length > 0 && (
            <div className="p-5"><EncryptTable rows={encryptedData} /></div>
          )}
        </div>
      )}

      {/* Stage 3 */}
      {stage >= 2 && (
        <div className="card-glass rounded-2xl overflow-hidden border border-cyan-400/10 stage-enter">
          <div className={`px-5 py-3 border-b flex items-center gap-3 ${stage === 2 ? 'border-cyan-400/30 bg-cyan-400/5' : 'border-slate-700/50'}`}>
            <StageBadge n={3} label="სინათლის იმპულსებით გადაცემა" active={stage === 2} done={stage > 2} />
          </div>
          <div className="p-5 flex flex-col gap-3">
            {encBits && <LedRow bits={encBits} />}
            <div className="flex gap-4 flex-wrap mt-1 text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-sm led-on" /> ბიტი 1 → LED ანთებულია
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-sm led-off border border-slate-700" /> ბიტი 0 → LED გამორთულია
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Stage 4 */}
      {stage >= 3 && (
        <div className="card-glass rounded-2xl overflow-hidden border border-violet-400/10 stage-enter">
          <div className={`px-5 py-3 border-b flex items-center gap-3 ${stage === 3 ? 'border-violet-400/30 bg-violet-400/5' : 'border-slate-700/50'}`}>
            <StageBadge n={4} label="მიმღების მიერ სიგნალის აღქმა" active={stage === 3} done={stage > 3} />
          </div>
          <div className="p-5 flex items-center gap-4">
            <div
              className="w-10 h-10 rounded-full border-2 border-violet-400/60 flex items-center justify-center animate-pulse shrink-0"
              style={{ boxShadow: '0 0 16px #a78bfa, 0 0 32px #a78bfa44' }}
            >
              <div className="w-4 h-4 rounded-full bg-violet-400" />
            </div>
            <div>
              <div className="text-sm font-mono text-violet-300 font-semibold">ფოტოდეტექტორი აქტიურია</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">
                კითხულობს სინათლის ინტენსივობის ცვლილებებს და გარდაქმნის მათ ელექტრულ სიგნალებად
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 5 */}
      {stage >= 4 && (
        <div className="card-glass rounded-2xl overflow-hidden border border-green-400/10 stage-enter">
          <div className={`px-5 py-3 border-b flex items-center gap-3 ${stage === 4 ? 'border-green-400/30 bg-green-400/5' : 'border-slate-700/50'}`}>
            <StageBadge n={5} label="გაშიფვრა" active={stage === 4} done={stage > 4} />
          </div>
          {encryptedData.length > 0 && (
            <div className="p-5"><DecryptTable rows={encryptedData} /></div>
          )}
        </div>
      )}

      {/* Stage 6 */}
      {stage >= 5 && (
        <div
          className="card-glass rounded-2xl overflow-hidden border border-green-400/30 stage-enter"
          style={{ boxShadow: '0 0 30px #4ade8022, 0 0 60px #4ade8011' }}
        >
          <div className="px-5 py-3 border-b border-green-400/30 bg-green-400/5 flex items-center gap-3">
            <StageBadge n={6} label="შეტყობინება მიღებულია" active={false} done />
          </div>
          <div className="p-8 text-center">
            <div className="text-xs font-mono text-green-400/60 uppercase tracking-widest mb-3">მოწყობილობა B-მ მიიღო</div>
            <div
              className="text-4xl sm:text-5xl font-bold font-mono text-green-300 tracking-widest"
              style={{ textShadow: '0 0 20px #4ade80, 0 0 40px #4ade8066' }}
            >
              {message.trim().toUpperCase()}
            </div>
            <div className="mt-4 text-xs text-slate-400 font-mono">
              გადაცემა დასრულდა — {message.trim().length} სიმბოლო · {message.trim().length * 8} ბიტი გადაიცა
            </div>
            <button
              onClick={onReset}
              className="mt-4 px-4 py-2 rounded-lg border border-green-400/30 text-green-400 text-xs font-mono hover:bg-green-400/10 transition-all"
            >
              ხელახლა გაშვება
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

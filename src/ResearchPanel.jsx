import React from 'react';
import { GlowDot, SignalMeter, SliderControl } from './components.jsx';
import { calcSignalQuality } from './utils.js';

export default function ResearchPanel({ frequency, distance, angle, lighting, setFrequency, setDistance, setAngle, setLighting }) {
  const signal = calcSignalQuality({ frequency, distance, angle, lighting });
  const lightLabel = frequency === 'low' ? 'ხილული LED' : frequency === 'medium' ? 'ინფრაწითელი LED' : 'მაღალი სიხშირის IR';

  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">კვლევის ცვლადები</h2>
        <p className="text-slate-400 text-sm">შეცვალე პარამეტრები და ნახე, როგორ მოქმედებს ისინი სიგნალის ხარისხსა და შეცდომის ალბათობაზე</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="card-glass rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2 mb-1">
            <GlowDot color="cyan" pulse />
            <span className="text-xs font-mono text-cyan-400/70 uppercase tracking-widest">დამოუკიდებელი ცვლადები</span>
          </div>
          <SliderControl label="სინათლის ტიპი / სიხშირე" value={frequency} onChange={setFrequency} options={['low', 'medium', 'high']} optionLabels={['დაბალი', 'საშუალო', 'მაღალი']} />
          <SliderControl label="მანძილი" value={distance} min={1} max={200} onChange={setDistance} unit=" სმ" />
          <SliderControl label="კუთხე ღერძიდან გადახრის მიხედვით" value={angle} min={0} max={90} onChange={setAngle} unit="°" />
          <SliderControl label="გარემოს განათება" value={lighting} min={0} max={100} onChange={setLighting} unit="%" />
          <p className="text-[10px] font-mono text-slate-600 leading-relaxed">
            რეალურ ექსპერიმენტში ეს მონაცემები იზომება ფოტოდიოდის საშუალებით და მუშავდება შეცდომების შემოწმების ალგორითმით. დიდი მანძილი, არასწორი კუთხე და ძლიერი განათება ზრდის სიგნალის ხმაურს.
          </p>
        </div>

        <div className="card-glass rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <GlowDot color="violet" pulse />
            <span className="text-xs font-mono text-violet-400/70 uppercase tracking-widest">სიგნალის ანალიზი</span>
          </div>
          <SignalMeter quality={signal.quality} errorRate={signal.errorRate} status={signal.status} />
          <div className="grid grid-cols-2 gap-2 mt-1">
            {[
              { k: 'სინათლის ტიპი', v: lightLabel },
              { k: 'მანძილი', v: `${distance} სმ` },
              { k: 'ღერძის კუთხე', v: `${angle}°` },
              { k: 'გარემოს განათება', v: `${lighting}%` },
            ].map(({ k, v }) => (
              <div key={k} className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-800">
                <div className="text-[9px] text-slate-500 font-mono uppercase">{k}</div>
                <div className="text-xs text-cyan-300 font-mono mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

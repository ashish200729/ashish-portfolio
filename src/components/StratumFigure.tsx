import { useState } from 'react';
import type { ResearchTableFigure } from '../data/research';

type Props = { figure: ResearchTableFigure };

function Choices({ labels, value, change, name }: {
  labels: string[];
  value: number;
  change: (index: number) => void;
  name: string;
}) {
  return (
    <div className="flex gap-1 rounded-full border border-edge bg-canvas p-1" role="group" aria-label={name}>
      {labels.map((label, i) => (
        <button key={label} type="button" aria-pressed={i === value} onClick={() => change(i)}
          className="min-h-9 flex-1 rounded-full px-1 text-xs font-medium tabular-nums text-ink-2 hover:bg-accent-bg aria-pressed:bg-ink aria-pressed:text-canvas motion-safe:transition-colors">
          {label}
        </button>
      ))}
    </div>
  );
}

function Probes({ figure }: Props) {
  const [index, setIndex] = useState(1);
  const [count, hits, recall, latency] = figure.rows[index];
  const total = Number(figure.rows[figure.rows.length - 1][0]);
  return (
    <>
      <div className="my-5 grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(32,minmax(0,1fr))]" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`aspect-square rounded-[2px] motion-safe:transition-colors ${i < Number(count) ? 'bg-accent' : 'bg-edge'}`} />
        ))}
      </div>
      <Choices name="Number of lists probed" labels={figure.rows.map(row => row[0])} value={index} change={setIndex} />
      <div role="status" className="mt-5 grid grid-cols-2 gap-4 text-xs text-ink-2">
        <p>Recall@10<strong className="mt-1 block text-2xl font-medium tracking-tight text-accent tabular-nums">{recall}</strong></p>
        <p>p95 latency<strong className="mt-1 block text-2xl font-medium tracking-tight text-ink tabular-nums">{latency} µs</strong></p>
        <p className="col-span-2">{count} of {total} lists probed. {hits} of 11,160 eligible neighbors found.</p>
      </div>
    </>
  );
}

function Workloads({ figure }: Props) {
  const [index, setIndex] = useState(1);
  const [shape, original, balanced, latency, exact] = figure.rows[index];
  return (
    <>
      <div className="mt-5">
        <Choices name="Select workload size" labels={figure.rows.map(row => row[0].split(' / ')[0] + ' rows')} value={index} change={setIndex} />
      </div>
      <div role="status" className="mt-4 space-y-4 text-xs text-ink-2">
        <p>{shape.split(' / ')[1]} dimensions · K = {shape.split(' / ')[2]} · 1,080 searches per strategy</p>
        {[original, balanced].map((value, i) => (
          <div key={i}>
            <p className="mb-1.5 flex justify-between gap-3"><span>{i ? 'Balanced' : 'Original'} recall</span><span className="tabular-nums text-ink">{value}</span></p>
            <div className="h-2 overflow-hidden rounded-full bg-edge-subtle" aria-hidden="true">
              <div className={`h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300 ${i ? 'bg-accent' : 'bg-ink-3'}`} style={{ width: value }} />
            </div>
          </div>
        ))}
        <p>At p95, balanced took {latency} µs and exact took {exact} µs.</p>
      </div>
    </>
  );
}

function Engines({ figure }: Props) {
  const [index, setIndex] = useState(0);
  const units = ['ms', 'MB', '%'];
  const values = figure.rows.map(row => parseFloat(row[[2, 3, 1][index]]));
  const max = index === 2 ? 100 : Math.max(...values);
  return (
    <>
      <div className="mt-5">
        <Choices name="Comparison metric" labels={['p95 latency', 'Peak RSS', 'Recall@10']} value={index} change={setIndex} />
      </div>
      <div className="mt-5 space-y-3 text-xs" role="status">
        {figure.rows.map((row, i) => (
          <div key={row[0]} className="grid grid-cols-[6.1rem_1fr_4.75rem] items-center gap-2">
            <span className={i ? 'text-ink-2' : 'font-medium text-accent'}>{row[0]}</span>
            <div className="h-2 rounded-full bg-edge-subtle" aria-hidden="true">
              <div className={`h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300 ${i ? 'bg-ink-3' : 'bg-accent'}`} style={{ width: `${values[i] * 100 / max}%` }} />
            </div>
            <span className="text-right tabular-nums">{values[i].toFixed(index === 0 ? 3 : 2)} {units[index]}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default function StratumFigure({ figure }: Props) {
  return (
    <figure className="mt-7 border-y border-edge py-5">
      <figcaption className="font-medium text-sm">{figure.title}</figcaption>
      <p className="mt-2 text-xs leading-5 text-ink-2">{figure.description}</p>
      {figure.interaction === 'probes' ? <Probes figure={figure} /> : figure.interaction === 'workloads' ? <Workloads figure={figure} /> : <Engines figure={figure} />}
      <p className="mt-5 text-xs leading-5 text-ink-2">{figure.note}</p>
      <details className="mt-2 text-xs">
        <summary className="w-fit cursor-pointer py-2 font-medium text-accent">View data table</summary>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={figure.title}>
          <table className="w-full border-collapse text-left tabular-nums">
            <thead><tr>{figure.columns.map(c => <th key={c} className="py-2 pr-3 font-medium" scope="col">{c}</th>)}</tr></thead>
            <tbody>{figure.rows.map(row => <tr key={row[0]} className="border-t border-edge-subtle">
              <th className="py-2 pr-3 font-normal" scope="row">{row[0]}</th>
              {row.slice(1).map((v,i) => <td key={i} className="py-2 pr-3 text-ink-2">{v}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

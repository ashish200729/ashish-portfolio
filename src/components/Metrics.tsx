/** Up to three headline numbers in one hairline row. Stacks on narrow screens so labels stay readable. */
export default function Metrics({ items, className = '' }: { items: ReadonlyArray<{ value: string; label: string }>; className?: string }) {
  return (
    <dl className={`grid divide-y divide-edge-subtle border-y border-edge-subtle sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0 ${className}`}>
      {items.map(item => (
        <div key={item.label} className="flex items-baseline gap-4 py-3 sm:flex-col-reverse sm:justify-end sm:gap-1 sm:px-5 sm:py-4 sm:first:pl-0 sm:last:pr-0">
          <dt className="order-2 text-xs leading-5 text-ink-2 sm:order-none">{item.label}</dt>
          <dd className="w-24 shrink-0 text-xl font-medium leading-7 tracking-[-0.03em] text-ink tabular-nums sm:w-auto sm:text-2xl sm:leading-8">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

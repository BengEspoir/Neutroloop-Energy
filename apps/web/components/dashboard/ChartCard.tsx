export function ChartCard() {
  return (
    <article className="card-surface p-6">
      <h3 className="font-bold text-forest">Analytics preview</h3>
      <div className="mt-4 flex h-24 items-end gap-1">
        {[40, 68, 52, 88, 73].map((height) => (
          <div key={height} className="flex-1 rounded-t-sm bg-eco" style={{ height: `${height}%` }} />
        ))}
      </div>
    </article>
  );
}

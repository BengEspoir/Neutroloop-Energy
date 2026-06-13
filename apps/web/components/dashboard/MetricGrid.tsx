export function MetricGrid() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {['Users', 'Orders', 'Waste', 'Revenue'].map((metric) => (
        <article key={metric} className="dashboard-kpi-card p-4">
          <p className="text-sm font-bold text-charcoal/60">{metric}</p>
          <strong className="mt-2 block text-2xl text-forest">0</strong>
        </article>
      ))}
    </section>
  );
}

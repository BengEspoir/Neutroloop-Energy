export function ActivityTimeline() {
  return (
    <section className="dashboard-kpi-card space-y-3 p-4">
      {['Pickup queued', 'Gas order paid', 'Inventory synced'].map((item) => (
        <p key={item} className="text-sm font-semibold text-charcoal/70">
          {item}
        </p>
      ))}
    </section>
  );
}

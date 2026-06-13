export function QuickActions() {
  return (
    <section className="space-y-3">
      {['Review orders', 'Assign drivers', 'Export report'].map((action) => (
        <button key={action} type="button" className="btn-secondary w-full">
          {action}
        </button>
      ))}
    </section>
  );
}

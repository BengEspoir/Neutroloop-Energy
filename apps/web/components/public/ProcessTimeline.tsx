export function ProcessTimeline() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {['Collect', 'Refine', 'Deliver', 'Measure'].map((step, index) => (
        <article key={step} className="public-card p-4">
          <span className="status-badge">{index + 1}</span>
          <h3 className="mt-3 font-bold text-forest">{step}</h3>
        </article>
      ))}
    </section>
  );
}

type EmptyStateProps = {
  title: string;
  description?: string;
};

export function EmptyState({ title, description = 'TODO: Add real data state.' }: EmptyStateProps) {
  return (
    <section className="card-surface p-6">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

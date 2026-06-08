type StatCardProps = {
  label: string;
  value?: string;
};

export function StatCard({ label, value = 'Pending' }: StatCardProps) {
  return (
    <article className="card-surface p-6">
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

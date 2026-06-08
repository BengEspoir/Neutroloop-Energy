type DashboardCardProps = {
  title: string;
};

export function DashboardCard({ title }: DashboardCardProps) {
  return (
    <main className="dashboard-main">
      <section className="card-surface p-6">
        <p className="status-badge">Scaffold placeholder</p>
        <h1>{title}</h1>
        <p>TODO: Auth/Dashboard/Backend Developer will implement this dashboard.</p>
      </section>
    </main>
  );
}

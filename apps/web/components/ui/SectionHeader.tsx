type SectionHeaderProps = {
  title: string;
  description?: string;
};

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <main className="container-page section-padding">
      <p className="status-badge">Scaffold placeholder</p>
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </main>
  );
}

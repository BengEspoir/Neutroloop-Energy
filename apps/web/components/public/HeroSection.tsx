type HeroSectionProps = {
  title: string;
  eyebrow?: string;
};

export function HeroSection({ title, eyebrow }: HeroSectionProps) {
  return (
    <section className="container-page section-padding">
      {eyebrow ? <p className="status-badge">{eyebrow}</p> : null}
      <h1 className="text-gradient-eco">{title}</h1>
      <p>Waste collection, gas refining, and delivery in one circular energy loop.</p>
    </section>
  );
}

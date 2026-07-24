type StrategyCardProps = {
  label: string;
  title: string;
  description: string;
  data: string;
  note: string;
};

export function StrategyCard({ label, title, description, data, note }: StrategyCardProps) {
  return (
    <section className="card">
      <div className="label">{label}</div>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="data-block">
        <code>{data}</code>
      </div>
      <p className="note">{note}</p>
    </section>
  );
}
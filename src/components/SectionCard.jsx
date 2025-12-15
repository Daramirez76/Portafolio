export default function SectionCard({ title, children }) {
  return (
    <section className="card">
      <div className="cardTitle">{title}</div>
      <div className="cardBody">{children}</div>
    </section>
  );
}

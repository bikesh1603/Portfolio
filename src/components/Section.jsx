export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section reveal">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}

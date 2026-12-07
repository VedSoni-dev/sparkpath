/** A readable page of text: privacy, terms, about. */
export function Prose({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <main className="band">
      <article className="wrap prose">
        <h1>{title}</h1>
        {updated && <p className="sub">Last updated {updated}</p>}
        {children}
      </article>
    </main>
  );
}

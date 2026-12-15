export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <main className="screen placeholder" aria-label={title}>
      <h1>{title}</h1>
      <p>Coming soon.</p>
    </main>
  )
}

export function StorageErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <main className="screen storage-error" aria-label="Storage error">
      <div role="alert">
        <h1>Can't open your saved data</h1>
        <p>
          This browser didn't let the app read its storage. Private browsing or blocked site data can
          cause this, or the app may be updating in another tab: close other tabs and try again.
        </p>
      </div>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </main>
  )
}

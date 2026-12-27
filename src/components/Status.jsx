export function Loading() {
  return <p className="status">Loading...</p>
}

export function ErrorMessage({ message }) {
  return (
    <div className="status error">
      <p>{message}</p>
      <button onClick={() => window.location.reload()}>Try again</button>
    </div>
  )
}

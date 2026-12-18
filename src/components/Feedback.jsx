export function CardSkeleton({ count = 6 }) {
  return (
    <div className="row g-3">
      {Array.from({ length: count }).map((_, i) => (
        <div className="col-md-6 col-lg-4" key={i}>
          <div className="skeleton" style={{ height: 210 }} />
        </div>
      ))}
    </div>
  )
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-sm btn-outline-danger" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}

export function EmptyBox({ title, text, children }) {
  return (
    <div className="text-center py-5">
      <h2 className="h5">{title}</h2>
      <p className="text-body-secondary">{text}</p>
      {children}
    </div>
  )
}

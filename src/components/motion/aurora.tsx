/** Soft accent light that drifts slowly. Gradients only, so it stays cheap. */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora-blob -top-40 -right-32" />
      <div className="aurora-blob -bottom-52 -left-40 [animation-delay:-9s]" />
    </div>
  )
}

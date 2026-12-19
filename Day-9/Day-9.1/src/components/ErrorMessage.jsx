
function ErrorMessage({error, onRetry}) {
  return (
    <div>
      <div>{error}</div>
      <button onClick={onRetry}>try</button>
    </div>
  )
}

export default ErrorMessage
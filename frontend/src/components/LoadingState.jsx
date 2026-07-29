function LoadingState({ label = 'Working on it…' }) {
  return (
    <div className="state-block fade-in">
      <span className="spinner" role="status" aria-label="Loading" />
      <p>{label}</p>
    </div>
  );
}

export default LoadingState;

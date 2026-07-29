import { AlertTriangle } from 'lucide-react';

function ErrorState({ message }) {
  return (
    <div className="state-block error fade-in">
      <AlertTriangle size={28} strokeWidth={1.6} />
      <p>{message}</p>
    </div>
  );
}

export default ErrorState;

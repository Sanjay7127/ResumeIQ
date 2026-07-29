import { Inbox } from 'lucide-react';

function EmptyState({ title, description }) {
  return (
    <div className="state-block fade-in">
      <Inbox size={28} strokeWidth={1.6} />
      <div>
        <strong>{title}</strong>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

export default EmptyState;

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="card">
      <div className="feature-icon">
        <Icon size={22} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;

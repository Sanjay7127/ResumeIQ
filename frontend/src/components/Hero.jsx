import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

function Hero() {
  return (
    <section className="hero container">
      <span className="hero-badge">
        <Sparkles size={14} /> Powered by Google Gemini
      </span>
      <h1>Land Your Dream Job with AI</h1>
      <p>
        Upload your resume, compare it against any job description, receive ATS insights,
        identify missing skills, and generate personalized cover letters in seconds.
      </p>
      <div className="hero-actions">
        <Link to="/analyze" className="btn btn-primary">
          Analyze Resume
        </Link>
        <Link to="/analyze?mode=cover-letter" className="btn btn-secondary">
          Generate Cover Letter
        </Link>
      </div>
    </section>
  );
}

export default Hero;

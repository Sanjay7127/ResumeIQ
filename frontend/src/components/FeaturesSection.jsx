import { Gauge, ScanSearch, Target, Search, PenSquare, Activity, Users, Download } from 'lucide-react';
import FeatureCard from './FeatureCard.jsx';

const FEATURES = [
  {
    icon: Gauge,
    title: 'ATS Match Score',
    description: 'Get an instant compatibility score between your resume and any job description.',
  },
  {
    icon: ScanSearch,
    title: 'AI Resume Review',
    description: 'Google Gemini reviews your resume in depth and surfaces what needs improvement.',
  },
  {
    icon: Target,
    title: 'Skill Gap Detection',
    description: 'Spot the exact skills the role requires that your resume is currently missing.',
  },
  {
    icon: Search,
    title: 'Keyword Optimization',
    description: 'Align your resume language with the keywords recruiters and ATS bots look for.',
  },
  {
    icon: PenSquare,
    title: 'Cover Letter Generator',
    description: 'Generate a tailored, professional cover letter for the role in a single click.',
  },
  {
    icon: Activity,
    title: 'Resume Strength Analysis',
    description: 'Understand the overall strength of your resume with clear, actionable feedback.',
  },
  {
    icon: Users,
    title: 'Recruiter Insights',
    description: "See your resume the way a recruiter would, from first glance to shortlist.",
  },
  {
    icon: Download,
    title: 'PDF Export',
    description: 'Download your analysis report and cover letter as polished, ready-to-share PDFs.',
  },
];

function FeaturesSection() {
  return (
    <section className="section container">
      <div className="section-heading">
        <h2>Everything you need to get noticed</h2>
        <p>A complete toolkit to help your resume pass the bots and impress the humans.</p>
      </div>
      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;

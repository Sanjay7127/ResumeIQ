import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Gauge, PenSquare } from 'lucide-react';
import ResumeUploadForm from '../components/ResumeUploadForm.jsx';
import AnalysisResult from '../components/AnalysisResult.jsx';
import CoverLetterResult from '../components/CoverLetterResult.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { analyzeResume, generateCoverLetter, extractErrorMessage } from '../api/client.js';

function Analyze() {
  const [searchParams] = useSearchParams();
  const preferCoverLetter = searchParams.get('mode') === 'cover-letter';

  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [status, setStatus] = useState('idle'); // idle | analyzing | generating
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null); // { type: 'analysis' | 'cover-letter', text }

  const canSubmit = Boolean(resumeFile) && jobDesc.trim().length > 0;

  const runAction = async (type) => {
    if (!canSubmit) {
      setError('Please upload a resume and paste a job description first.');
      setResult(null);
      return;
    }

    setError(null);
    setStatus(type === 'analysis' ? 'analyzing' : 'generating');

    try {
      const text =
        type === 'analysis'
          ? await analyzeResume(resumeFile, jobDesc)
          : await generateCoverLetter(resumeFile, jobDesc);
      setResult({ type, text });
    } catch (err) {
      setError(extractErrorMessage(err));
      setResult(null);
    } finally {
      setStatus('idle');
    }
  };

  const isLoading = status !== 'idle';

  return (
    <section className="section container">
      <div className="section-heading">
        <h2>Analyze your resume</h2>
        <p>Upload your resume and the job description to get instant, AI-powered feedback.</p>
      </div>

      <div className="analyze-grid">
        <div>
          <ResumeUploadForm
            resumeFile={resumeFile}
            onResumeChange={setResumeFile}
            jobDesc={jobDesc}
            onJobDescChange={setJobDesc}
          />
          <div className="action-row">
            <button
              type="button"
              className={`btn ${preferCoverLetter ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => runAction('analysis')}
              disabled={isLoading}
            >
              <Gauge size={16} /> Analyze Resume
            </button>
            <button
              type="button"
              className={`btn ${preferCoverLetter ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => runAction('cover-letter')}
              disabled={isLoading}
            >
              <PenSquare size={16} /> Generate Cover Letter
            </button>
          </div>
        </div>

        <div className="results-stack">
          {isLoading && (
            <div className="panel">
              <LoadingState
                label={status === 'analyzing' ? 'Analyzing your resume…' : 'Generating your cover letter…'}
              />
            </div>
          )}

          {!isLoading && error && (
            <div className="panel">
              <ErrorState message={error} />
            </div>
          )}

          {!isLoading && !error && !result && (
            <div className="panel">
              <EmptyState
                title="No results yet"
                description="Upload a resume and job description, then run an analysis or generate a cover letter."
              />
            </div>
          )}

          {!isLoading && !error && result?.type === 'analysis' && <AnalysisResult text={result.text} />}
          {!isLoading && !error && result?.type === 'cover-letter' && <CoverLetterResult text={result.text} />}
        </div>
      </div>
    </section>
  );
}

export default Analyze;

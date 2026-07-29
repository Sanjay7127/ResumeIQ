import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

function ResumeUploadForm({ resumeFile, onResumeChange, jobDesc, onJobDescChange }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    const file = files?.[0];
    if (file && file.type === 'application/pdf') {
      onResumeChange(file);
    }
  };

  return (
    <div className="panel">
      <h2>Your Resume &amp; the Job</h2>

      <div className="field">
        <label htmlFor="resume-upload">Resume (PDF)</label>
        <div
          className={`dropzone${dragging ? ' dragging' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
        >
          <UploadCloud size={26} />
          <p>Drag &amp; drop your resume here, or click to browse</p>
          {resumeFile && <p className="file-name">{resumeFile.name}</p>}
          <input
            id="resume-upload"
            ref={inputRef}
            type="file"
            accept="application/pdf"
            onChange={(event) => handleFiles(event.target.files)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="job-desc">Job Description</label>
        <textarea
          id="job-desc"
          rows={10}
          placeholder="Paste the job description you're targeting…"
          value={jobDesc}
          onChange={(event) => onJobDescChange(event.target.value)}
        />
      </div>
    </div>
  );
}

export default ResumeUploadForm;

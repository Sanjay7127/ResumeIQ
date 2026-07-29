import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const client = axios.create({
  baseURL: API_BASE_URL,
});

function buildFormData(resumeFile, jobDesc) {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('jobDesc', jobDesc);
  return formData;
}

export async function analyzeResume(resumeFile, jobDesc) {
  const { data } = await client.post('/analyze', buildFormData(resumeFile, jobDesc), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.analysis;
}

export async function generateCoverLetter(resumeFile, jobDesc) {
  const { data } = await client.post('/generate-cover-letter', buildFormData(resumeFile, jobDesc), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.coverLetter;
}

export function extractErrorMessage(error) {
  return error?.response?.data?.error || 'Something went wrong. Please try again.';
}

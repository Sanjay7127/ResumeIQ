const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const pdfExtract = require('pdf-extraction'); 
const { GoogleGenerativeAI } = require('@google/generative-ai'); 
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Ensure API key has no hidden spaces
const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : "";
const genAI = new GoogleGenerativeAI(apiKey);

app.get('/', (req, res) => {
    res.send('ResumeIQ AI Backend is running perfectly!');
});

app.post('/analyze', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file || !req.body.jobDesc) {
            return res.status(400).json({ error: "Resume or Job Description is missing!" });
        }

        console.log("File received! Extracting text...");

        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdfExtract(dataBuffer); 
        const resumeText = data.text;

        fs.unlinkSync(req.file.path); // Cleanup temp file

        console.log("Text extracted! Sending to Gemini AI...");

        const prompt = `
        You are an expert HR ATS (Applicant Tracking System).
        Analyze the following Resume against the provided Job Description.
        
        Job Description:
        ${req.body.jobDesc}
        
        Resume:
        ${resumeText}
        
        Please provide a professional response including:
        1. An overall Match Percentage (e.g., 85%).
        2. Key Matching Skills found in the resume.
        3. Missing Skills that the job description requires but are not in the resume.
        `;

        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
        const result = await model.generateContent(prompt);
        const aiAnalysis = result.response.text();

        console.log("Gemini AI analysis complete!");

        res.json({ 
            message: "Success!", 
            analysis: aiAnalysis 
        });

    } catch (error) {
        console.error("Error during AI analysis:", error.message);
        res.status(500).json({ error: "Failed to analyze the resume." });
    }
});

// Generate a custom cover letter
app.post('/generate-cover-letter', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file || !req.body.jobDesc) {
            return res.status(400).json({ error: "Resume or Job Description is missing!" });
        }

        console.log("File received! Extracting text for Cover Letter...");

        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdfExtract(dataBuffer); 
        const resumeText = data.text;

        fs.unlinkSync(req.file.path); // Cleanup temp file

        console.log("Generating customized cover letter with Gemini AI...");

        const prompt = `
        You are an expert Career Coach. Write a highly professional and tailored cover letter.
        Use the candidate's resume and the job description below.
        Keep it concise, modern, and impactful (around 3 paragraphs).
        
        Job Description:
        ${req.body.jobDesc}
        
        Resume:
        ${resumeText}
        `;

        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
        const result = await model.generateContent(prompt);
        const coverLetterText = result.response.text();

        console.log("Cover letter generated successfully!");

        res.json({ coverLetter: coverLetterText });

    } catch (error) {
        console.error("Error generating cover letter:", error.message);
        res.status(500).json({ error: "Failed to generate cover letter." });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
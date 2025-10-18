const env = require('../config/env');
const { VertexAI } = require('@google-cloud/vertexai');

let vertex = null;

function getVertex() {
  if (vertex) return vertex;
  vertex = new VertexAI({
    project: env.gcp.projectId,
    location: env.gcp.location,
  });
  return vertex;
}

async function summarizeReport({ buffers = [], fileType = 'other', title = '' }) {
  if (env.geminiMock) {
    return {
      english: `Summary for ${title || 'report'} (mock): Key findings, next steps, follow-up.`,
      romanUrdu: `Is report ka asaan khulasa (mock): Ahem nuktay, aglay qadam, follow-up.`,
      model: 'mock',
      version: '1.0',
    };
  }

  const vertexClient = getVertex();
  const model = vertexClient.getGenerativeModel({ model: env.gcp.geminiModel });

  const parts = [];
  parts.push({ text: 'You are a medical report explainer for patients. Read the content and provide two concise summaries: (1) English, (2) Roman Urdu. Keep it empathetic and simple.' });

  for (const buffer of buffers) {
    // Let Gemini infer mime type if possible; optionally pass mimeType
    parts.push({ inlineData: { data: buffer.toString('base64') } });
  }

  const req = { contents: [{ role: 'user', parts }] };
  const res = await model.generateContent(req);
  const output = await res.response;
  const text = output.candidates?.[0]?.content?.parts?.map(p => p.text).join('\n') || '';

  // Simple split heuristic
  const english = text;
  const romanUrdu = `Roman Urdu: ${text}`;

  return {
    english,
    romanUrdu,
    model: env.gcp.geminiModel,
    version: '1.0',
  };
}

module.exports = { summarizeReport };

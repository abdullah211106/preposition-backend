import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
    // 1. Setup CORS so your GitHub site can talk to this server
    res.setHeader('Access-Control-Allow-Origin', 'https://abdullah211106.github.io');
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();

    // 2. Extract word from frontend request
    const { word } = req.body;
    
    // 3. Get Key from Environment Variables (Hidden from public)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const prompt = `Return appropriate prepositions for "${word}" in JSON format: 
        [{"phrase": "word+prep", "meaning_bn": "bangla", "example": "english"}]. 
        Return ONLY the JSON array.`;

        const result = await model.generateContent(prompt);
        const data = result.response.text().replace(/```json|```/g, "").trim();
        
        res.status(200).json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: "Backend failed to process" });
    }
}
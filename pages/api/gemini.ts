import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
	// Check for the required API key
	const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
	if (!apiKey) {
		return res.status(500).json({ error: 'Missing Gemini API key' });
	}

	// Handle the request
	if (req.method === 'GET') {
		const { prompt } = req.query;

		// Validate the prompt
		if (!prompt) {
			return res.status(400).json({ error: 'Missing prompt parameter' });
		}

		// Example response (replace with actual Gemini API integration)
		return res.status(200).json({ answer: 'Paris' });
	}

	// Method not allowed
	res.setHeader('Allow', ['GET']);
	return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
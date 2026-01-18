import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export class AIService {
    static async generateTitleSuggestions(currentTitle: string, description?: string): Promise<string[]> {
        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

            const prompt = `You are a YouTube SEO expert. Given the current video title${description ? ' and description' : ''}, suggest 3 improved titles that are:
- More engaging and click-worthy
- SEO optimized
- Clear and descriptive
- Under 70 characters

Current Title: "${currentTitle}"
${description ? `Description: "${description.substring(0, 200)}..."` : ''}

Provide exactly 3 title suggestions, one per line, without numbering or bullet points.`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            const suggestions = text
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0 && !line.match(/^\d+[\.\)]/)) // Remove numbered lines
                .filter(line => line.length <= 100) // Filter out overly long lines
                .slice(0, 3);

            if (suggestions.length < 3) {
                // If we don't have 3 suggestions, add fallback suggestions
                const fallbacks = [
                    `${currentTitle} - Complete Guide`,
                    `How to: ${currentTitle}`,
                    `${currentTitle} Explained`
                ];
                while (suggestions.length < 3) {
                    suggestions.push(fallbacks[suggestions.length]);
                }
            }

            return suggestions;
        } catch (error) {
            console.error('AI Service Error:', error);
            // Return fallback suggestions on error
            return [
                `${currentTitle} - Enhanced`,
                `${currentTitle} - Ultimate Guide`,
                `${currentTitle} - Everything You Need to Know`
            ];
        }
    }
}


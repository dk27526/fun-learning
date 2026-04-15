import { VietnameseLevel } from '@/types';

export type VnDifficulty = 'easy' | 'medium' | 'hard';

export type VnQuizItem = {
  id: string;
  word: string;
  emoji: string;
  questionText: string;
  correctAnswer: string;
  options: string[];
  pronunciation?: string;
  speakText?: string;
  difficulty: VnDifficulty;
};

const VN_THEMES = {
  easy: [
    'animals',
    'fruits',
    'body parts',
    'family members',
    'colors',
  ],
  medium: [
    'school objects',
    'transportation',
    'daily actions',
    'weather',
  ],
  hard: [
    'professions',
    'nature',
    'emotions',
    'places',
  ],
};

const extractJson = (raw: string): string | null => {
  if (!raw) return null;

  // Remove BOM & invisible chars
  let text = raw
    .replace(/^\uFEFF/, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();

  // Remove markdown fences
  text = text.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();

  const firstBrace = text.indexOf('[');
  const lastBrace = text.lastIndexOf(']');

  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return text.slice(firstBrace, lastBrace + 1);
  }

  return null;
};

export const fetchVnQuestions = async (
  level: VietnameseLevel | string
): Promise<VnQuizItem[] | null> => {
  const key = String(level).toLowerCase();

  const difficulty: VnDifficulty = key.includes('easy')
    ? 'easy'
    : key.includes('medium')
      ? 'medium'
      : 'hard';

  const themes = VN_THEMES[difficulty];
  const theme = themes[Math.floor(Math.random() * themes.length)];

  const sessionSeed = Date.now().toString().slice(-5);

  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('No Gemini API key');
    return null;
  }

  const prompt = `
  You are a JSON generator.
  
  Return ONLY a valid JSON array.
  DO NOT include any explanation, markdown, comments, or extra text.
  
  Session seed: ${sessionSeed}
  
  Generate 10 Vietnamese spelling/pronunciation quiz questions
  for a 5–6 year old child.
  
  Difficulty: ${difficulty}
  Topic: ${theme}
  
  Rules:
  - ALL words must belong to the topic "${theme}"
  - Use DIFFERENT words for every question
  - DO NOT reuse the same word, emoji, or correctAnswer
  - Simple, age-appropriate Vietnamese words
  - Exactly 4 options per question
  - pronunciation must be plain Vietnamese text
  
  JSON schema:
  [
    {
      "id": "string",
      "word": "string",
      "emoji": "string",
      "questionText": "string",
      "correctAnswer": "string",
      "options": ["A", "B", "C", "D"],
      "pronunciation": "string"
    }
  ]
  `;  

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            response_mime_type: 'application/json',
          },
        }),
      }
    );

    const raw = await res.text();
    if (!res.ok) {
      console.error('Gemini REST error:', raw);
      return null;
    }

    const json = JSON.parse(raw);
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;

    console.log('textttt', text);

    if (!text) return null;

    const cleaned = extractJson(text) ?? text;
    let parsed: any;

    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error('JSON parse failed:', cleaned);
      return null;
    }

    if (!Array.isArray(parsed)) {
      console.error('Gemini did not return array:', parsed);
      return null;
    }

    const isValidQuestion = (q: any) =>
      q &&
      typeof q.word === 'string' &&
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      typeof q.correctAnswer === 'string';


    return parsed
      .filter(isValidQuestion)
      .map((q: any, i: number) => ({
        id: q.id ?? `vn-${difficulty}-${i}`,
        ...q,
        difficulty,
      }));
  } catch (e) {
    console.error('Gemini REST error:', e);
    return null;
  }
};



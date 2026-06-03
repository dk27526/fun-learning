export interface SelectedFile {
  file: {
    height: number,
    base64: string,
    fileSize: number,
    assetId: string,
    name: string,
    fileName: string,
    duration: number | null,
    type: string, // "image"
    width: number,
    uri: string,
    mimeType: string // "image/jpeg"
  }
  id: number,
  name: string,
  size: number,
  type: string,
  uri: string,
}

export interface UploadedS3Image {
  fileName: string;
  s3Url: string;
  mimeType: string;
  fieldId?: string;
}

export interface GeneratedImage {
  sdkHttpResponse: {
    headers: {
      'alt-svc': string;
      'content-encoding': string;
      'content-type': string;
      date: string;
      server: string;
      'server-timing': string;
      'transfer-encoding': string;
      vary: string;
      'x-content-type-options': string;
      'x-frame-options': string;
      'x-xss-protection': string;
    };
  };
  candidates: Array<{
    content: {
      parts: Array<{
        inlineData: {
          data: string;
          mimeType: string;
        };
      }>;
      role: string;
    };
    finishReason: string;
  }>;
  modelVersion: string;
  responseId: string;
  usageMetadata: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
    promptTokensDetails: Array<{
      modality: string;
      tokenCount: number;
    }>;
    candidatesTokensDetails: Array<{
      modality: string;
      tokenCount: number;
    }>;
  };
}

// Math Game Types
export enum MathLevel {
  COUNTING = 'COUNTING',
  ADD_10 = 'ADD_10',
  ADD_20 = 'ADD_20',
  MIXED = 'MIXED',
}

// Vietnamese Game Levels encoded with difficulty in the name
export enum VietnameseLevel {
  EASY = 'VIETNAMESE_EASY',
  MEDIUM = 'VIETNAMESE_MEDIUM',
  HARD = 'VIETNAMESE_HARD',
}

export enum EnglishLevel {
  EASY = 'ENGLISH_EASY',
  MEDIUM = 'ENGLISH_MEDIUM',
  HARD = 'ENGLISH_HARD',
}

export interface Question {
  id: string;
  text: string; // The textual question, e.g., "3 + 2" or "Count the apples"
  visualPart?: string; // Emoji representation, e.g., "🍎🍎 + 🍎"
  correctAnswer: number;
  options: number[]; // Multiple choice options
}

export interface LevelConfig {
  id: string;
  label: string;
  description: string;
  subject: 'Math' | 'Vietnamese' | 'English';
  color: string; // Color name or hex for React Native
}

export interface StarRecord {
  id: string;
  timestamp: number; // Date.now()
  reason: string;
  count: number;
}

export interface KidScoreRecord {
  id: string;
  timestamp: number; // Date.now()
  subject: 'Math' | 'Vietnamese';
  level: string;
  gameMode: 'neon' | 'stars';
  totalScore: number;
}

export interface Kid {
  id: string;
  name: string;
  avatar: string; // Emoji
  color: string;
  stars: StarRecord[];
  scores?: KidScoreRecord[];
}

export interface GameResult {
  id: string;
  kidId: string;
  kidName: string;
  subject: 'Math' | 'Vietnamese' | 'English';
  gameMode: 'neon' | 'stars';
  level: string;
  score: number;
  rightAnswers?: number;
  totalQuestions: number;
  points: number;
  timestamp: number;
}
import { MathLevel, Question } from '@/types';

const EMOJIS = ['🍎', '🍌', '⭐', '🐱', '🐶', '🚗', '🎈', '🍪', '⚽', '🦋'];

const getRandomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomEmoji = () => EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

const generateOptions = (correct: number): number[] => {
  const options = new Set<number>();
  options.add(correct);

  // Try to find unique options close to the answer
  let safety = 0;
  while (options.size < 3 && safety < 50) {
    safety++;
    const variance = getRandomInt(1, 4);
    const sign = Math.random() > 0.5 ? 1 : -1;
    let val = correct + (variance * sign);

    // Ensure options are positive numbers (usually appropriate for this age group)
    if (val < 0) val = getRandomInt(0, 5);

    // For very small numbers, just pick a random distinct small number
    if (val === correct) val = correct + 1;

    options.add(val);
  }

  // If we still don't have 3, just fill with randoms
  while (options.size < 3) {
    let r = getRandomInt(0, 20);
    if (!options.has(r)) options.add(r);
  }

  return Array.from(options).sort((a, b) => a - b);
};

export const fetchMathQuestions = async (level: MathLevel, count: number = 5): Promise<Question[]> => {
  // Return a promise to maintain the async interface used by the Game component
  return new Promise((resolve) => {
    const questions: Question[] = [];

    for (let i = 0; i < count; i++) {
      const id = `${level}-${Date.now()}-${i}`;
      let text = '';
      let visualPart: string | undefined = undefined;
      let correctAnswer = 0;

      switch (level) {
        case MathLevel.COUNTING: {
          // Level 1: Counting 1-10
          const num = getRandomInt(1, 10);
          correctAnswer = num;
          visualPart = Array(num).fill(getRandomEmoji()).join(' ');
          text = '';
          break;
        }
        case MathLevel.ADD_10: {
          // Level 2: Add < 10
          const a = getRandomInt(1, 5);
          const b = getRandomInt(1, 9 - a); // Ensure sum < 10
          correctAnswer = a + b;
          text = `${a} + ${b} = ?`;
          break;
        }
        case MathLevel.ADD_20: {
          // Level 3: Add < 20
          const a = getRandomInt(2, 10);
          const b = getRandomInt(1, 19 - a); // Ensure sum < 20
          correctAnswer = a + b;
          text = `${a} + ${b} = ?`;
          break;
        }
        case MathLevel.MIXED: {
          // Level 4: Include minus (and plus)
          const isPlus = Math.random() > 0.5;
          if (isPlus) {
            const a = getRandomInt(1, 10);
            const b = getRandomInt(1, 10);
            correctAnswer = a + b;
            text = `${a} + ${b} = ?`;
          } else {
            // Subtraction: Ensure result >= 0
            const a = getRandomInt(2, 15);
            const b = getRandomInt(1, a);
            correctAnswer = a - b;
            text = `${a} - ${b} = ?`;
          }
          break;
        }
      }

      const options = generateOptions(correctAnswer);
      questions.push({ id, text, visualPart, correctAnswer, options });
    }

    resolve(questions);
  });
};


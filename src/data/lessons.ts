// src/data/lessons.ts
// Based on PRD section 13 (Content design requirements)

export const LETTER_PROGRESSION = ['A', 'M', 'S', 'T', 'O', 'P', 'E', 'I', 'K', 'U', 'R', 'L'];

export const SYLLABLE_PROGRESSION = [
  'MA', 'ME', 'MI', 'MO', 'MU',
  'SA', 'SE', 'SI', 'SO', 'SU',
  'TA', 'TE', 'TI', 'TO', 'TU'
];

export const VOCABULARY = [
  { word: 'MAMA', syllables: ['MA', 'MA'], image: 'https://cdn-icons-png.flaticon.com/512/3884/3884851.png' },
  { word: 'TATA', syllables: ['TA', 'TA'], image: 'https://cdn-icons-png.flaticon.com/512/3884/3884848.png' },
  { word: 'PAS', syllables: ['PAS'], image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' },
  { word: 'SOK', syllables: ['SOK'], image: 'https://cdn-icons-png.flaticon.com/512/2442/2442036.png' },
  { word: 'SAT', syllables: ['SAT'], image: 'https://cdn-icons-png.flaticon.com/512/2784/2784459.png' },
  { word: 'PERO', syllables: ['PE', 'RO'], image: 'https://cdn-icons-png.flaticon.com/512/3209/3209867.png' },
  { word: 'SELO', syllables: ['SE', 'LO'], image: 'https://cdn-icons-png.flaticon.com/512/2942/2942152.png' },
  { word: 'KOLO', syllables: ['KO', 'LO'], image: 'https://cdn-icons-png.flaticon.com/512/2855/2855580.png' },
  { word: 'RUKA', syllables: ['RU', 'KA'], image: 'https://cdn-icons-png.flaticon.com/512/3067/3067868.png' },
];

export const generateLessonData = (lessonNumber: number, activityType: string) => {
  // Simple logic to fetch data progressively based on lessonNumber
  const index = lessonNumber % LETTER_PROGRESSION.length;
  const targetLetter = LETTER_PROGRESSION[index];
  const syllableIndex = lessonNumber % SYLLABLE_PROGRESSION.length;
  const targetSyllable = SYLLABLE_PROGRESSION[syllableIndex];
  const wordData = VOCABULARY[lessonNumber % VOCABULARY.length];

  switch(activityType) {
    case 'HearAndTap':
      // Get 2 other random letters
      const options = [targetLetter];
      while(options.length < 3) {
        const rand = LETTER_PROGRESSION[Math.floor(Math.random() * LETTER_PROGRESSION.length)];
        if(!options.includes(rand)) options.push(rand);
      }
      return {
        target: targetLetter,
        instruction: `Pronađi slovo ${targetLetter}!`,
        options: options,
      };

    case 'BuildSyllable':
      return {
        consonant: targetSyllable[0],
        vowel: targetSyllable[1],
        target: targetSyllable,
        instruction: 'Spoji slova u slog!',
      };

    case 'BuildWord':
      // Return first word with 2 syllables
      const wordWith2Syllables = VOCABULARY.find(v => v.syllables.length === 2) || VOCABULARY[0];
      return {
        syllable1: wordWith2Syllables.syllables[0],
        syllable2: wordWith2Syllables.syllables[1],
        target: wordWith2Syllables.word,
        instruction: 'Spoji slogove i pročitaj riječ!',
        imageUrl: wordWith2Syllables.image,
      };

    case 'ChooseWord':
      const wordOptions = [wordData.word];
      while(wordOptions.length < 3) {
        const rand = VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)].word;
        if(!wordOptions.includes(rand)) wordOptions.push(rand);
      }
      return {
        target: wordData.word,
        instruction: 'Što je na slici?',
        options: wordOptions,
        imageUrl: wordData.image,
      };

    default:
      return null;
  }
};

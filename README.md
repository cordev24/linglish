# English Learning App - TypeScript

A comprehensive English learning application built with React and TypeScript that helps you master English through interactive practice in all language skills.

## Features

### 📚 Vocabulary Learning
- Learn new words with translations, pronunciation guides, and example sentences
- Audio pronunciation for each word using native speaker recordings
- Interactive flashcards with show/hide translation feature

### ✍️ Writing Practice
- Translation exercises to improve spelling and grammar
- Fill-in-the-blank exercises
- Immediate feedback on your answers

### 👂 Listening Practice
- Listen to native pronunciation and write what you hear
- Audio exercises with real English words and phrases
- Develop your ear for natural English speech

### 🎤 Speaking Practice
- Speech recognition technology to practice pronunciation
- Get instant feedback on your spoken English
- Build confidence in speaking English aloud

## Lessons Included

1. **Basic Greetings** - Learn essential greetings and polite expressions
2. **Numbers 1-10** - Master counting and number vocabulary
3. **Common Phrases** - Practice everyday English expressions

## Technology Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Web Speech API** - For speech recognition and synthesis
- **HTML5 Audio** - For audio playback

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## Project Structure

```
src/
├── components/
│   ├── VocabularyCard.tsx    # Flashcard component for vocabulary
│   ├── ExerciseComponent.tsx  # Interactive exercise component
│   ├── LessonCard.tsx         # Lesson selection card
│   └── LessonView.tsx         # Full lesson view
├── data/
│   └── lessons.ts             # Lesson content and exercises
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## Browser Support

For best experience, use:
- **Chrome** (recommended) - Full support including speech recognition
- **Edge** - Full support including speech recognition
- **Firefox** - Limited speech recognition support
- **Safari** - Limited speech recognition support

## Usage Tips

1. **Start with Vocabulary**: Review all words in a lesson before attempting exercises
2. **Practice Daily**: Consistent practice yields better results
3. **Speak Aloud**: Don't skip the speaking exercises - they're crucial for pronunciation
4. **Listen Carefully**: Pay attention to the audio examples
5. **Review Mistakes**: Learn from incorrect answers to improve

## License

MIT License - Feel free to use this project for learning purposes!

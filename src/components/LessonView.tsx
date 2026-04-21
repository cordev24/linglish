import React, { useState } from 'react';
import { Lesson } from '../types';
import VocabularyCard from './VocabularyCard';
import ExerciseComponent from './ExerciseComponent';

interface LessonViewProps {
  lesson: Lesson;
  onBack: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, onBack }) => {
  const [currentSection, setCurrentSection] = useState<'vocabulary' | 'exercises'>('vocabulary');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  const handlePlayAudio = (url: string) => {
    const audio = new Audio(url);
    audio.play().catch(err => console.error('Error playing audio:', err));
  };

  const handleExerciseComplete = (correct: boolean) => {
    if (correct && !completedExercises.includes(lesson.exercises[currentExerciseIndex].id)) {
      setCompletedExercises([...completedExercises, lesson.exercises[currentExerciseIndex].id]);
    }
    
    setTimeout(() => {
      if (currentExerciseIndex < lesson.exercises.length - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
      }
    }, 2000);
  };

  const progress = Math.round((completedExercises.length / lesson.exercises.length) * 100);

  return (
    <div className="lesson-view">
      <button className="back-btn" onClick={onBack}>← Back to Lessons</button>
      
      <header className="lesson-header">
        <h1>{lesson.title}</h1>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          <span>{progress}% Complete</span>
        </div>
      </header>

      <nav className="section-nav">
        <button 
          className={currentSection === 'vocabulary' ? 'active' : ''}
          onClick={() => setCurrentSection('vocabulary')}
        >
          📚 Vocabulary
        </button>
        <button 
          className={currentSection === 'exercises' ? 'active' : ''}
          onClick={() => setCurrentSection('exercises')}
        >
          ✍️ Exercises
        </button>
      </nav>

      {currentSection === 'vocabulary' && (
        <div className="vocabulary-section">
          <h2>Learn New Words</h2>
          <p className="section-description">
            Click the speaker icon to hear pronunciation. Click "Show Translation" to see the meaning.
          </p>
          <div className="vocabulary-grid">
            {lesson.vocabulary.map(word => (
              <VocabularyCard key={word.id} word={word} onPlayAudio={handlePlayAudio} />
            ))}
          </div>
        </div>
      )}

      {currentSection === 'exercises' && (
        <div className="exercises-section">
          <h2>Practice Exercises</h2>
          <p className="section-description">
            Complete all exercises to master this lesson. Practice writing, listening, and speaking!
          </p>
          
          <div className="exercise-indicator">
            Exercise {currentExerciseIndex + 1} of {lesson.exercises.length}
          </div>
          
          <ExerciseComponent
            exercise={lesson.exercises[currentExerciseIndex]}
            onPlayAudio={handlePlayAudio}
            onComplete={handleExerciseComplete}
          />
          
          {completedExercises.length === lesson.exercises.length && (
            <div className="lesson-complete">
              🎉 Congratulations! You've completed all exercises!
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LessonView;

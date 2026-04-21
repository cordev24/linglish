import React, { useState } from 'react';
import { lessons as lessonData } from './data/lessons';
import { Lesson } from './types';
import LessonCard from './components/LessonCard';
import LessonView from './components/LessonView';

const App: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
  };

  const handleBack = () => {
    setSelectedLesson(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🇬🇧 English Learning App</h1>
        <p>Master English through writing, listening, and speaking practice</p>
      </header>

      {!selectedLesson ? (
        <main className="lesson-list">
          <h2>Choose a Lesson</h2>
          <div className="lessons-grid">
            {lessonData.map(lesson => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onSelect={handleSelectLesson}
              />
            ))}
          </div>
          
          <section className="features">
            <h2>Learning Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <span className="feature-icon">✍️</span>
                <h3>Writing Practice</h3>
                <p>Improve your spelling and grammar through interactive exercises</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">👂</span>
                <h3>Listening Practice</h3>
                <p>Train your ear with native pronunciation audio</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🎤</span>
                <h3>Speaking Practice</h3>
                <p>Practice pronunciation with speech recognition technology</p>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <LessonView lesson={selectedLesson} onBack={handleBack} />
      )}

      <footer className="app-footer">
        <p>Learn English effectively with comprehensive practice in all language skills!</p>
      </footer>
    </div>
  );
};

export default App;

import React from 'react';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  onSelect: (lesson: Lesson) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onSelect }) => {
  return (
    <div className="lesson-card" onClick={() => onSelect(lesson)}>
      <h3>{lesson.title}</h3>
      <p className="lesson-info">
        📚 {lesson.vocabulary.length} words | 
        ✍️ {lesson.exercises.length} exercises
      </p>
      <button className="start-btn">Start Lesson</button>
    </div>
  );
};

export default LessonCard;

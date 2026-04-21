import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseComponentProps {
  exercise: Exercise;
  onPlayAudio?: (text: string) => void;
  onComplete: (correct: boolean) => void;
}

const ExerciseComponent: React.FC<ExerciseComponentProps> = ({ 
  exercise, 
  onPlayAudio,
  onComplete 
}) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isListening, setIsListening] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect = userAnswer.toLowerCase().trim() === exercise.correctAnswer.toLowerCase().trim();
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    onComplete(isCorrect);
  };

  const handleSpeak = async () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      
      recognition.onresult = (event: any) => {
        const spokenText = event.results[0][0].transcript;
        setUserAnswer(spokenText);
        const isCorrect = spokenText.toLowerCase().trim() === exercise.correctAnswer.toLowerCase().trim();
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        onComplete(isCorrect);
      };
      
      recognition.start();
      setIsListening(true);
    } else {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
    }
  };

  const handlePlayExerciseAudio = () => {
    if (onPlayAudio && exercise.type === 'listening') {
      // In a real app, this would play pre-recorded audio
      const utterance = new SpeechSynthesisUtterance(exercise.correctAnswer);
      utterance.lang = 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="exercise-component">
      <div className={`exercise-type ${exercise.type}`}>
        <span className="type-badge">
          {exercise.type === 'writing' && '✍️ Writing'}
          {exercise.type === 'listening' && '👂 Listening'}
          {exercise.type === 'speaking' && '🎤 Speaking'}
        </span>
      </div>
      
      <h3>{exercise.question}</h3>
      
      {exercise.hint && (
        <p className="hint">💡 Hint: {exercise.hint}</p>
      )}
      
      {exercise.type === 'listening' && (
        <button className="play-audio-btn" onClick={handlePlayExerciseAudio}>
          🔊 Play Audio
        </button>
      )}
      
      <form onSubmit={handleSubmit} className="exercise-form">
        {exercise.type === 'speaking' ? (
          <div className="speaking-input">
            <button type="button" className="speak-btn" onClick={handleSpeak}>
              {isListening ? '🔴 Listening...' : '🎤 Click to Speak'}
            </button>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Your answer will appear here..."
              disabled
            />
          </div>
        ) : (
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="answer-input"
          />
        )}
        
        <button type="submit" className="submit-btn">
          Check Answer
        </button>
      </form>
      
      {feedback && (
        <div className={`feedback ${feedback}`}>
          {feedback === 'correct' ? (
            <p>✅ Correct! Well done!</p>
          ) : (
            <p>❌ Incorrect. The correct answer is: "{exercise.correctAnswer}"</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ExerciseComponent;

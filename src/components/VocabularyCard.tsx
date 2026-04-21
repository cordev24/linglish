import React, { useState } from 'react';
import { VocabularyWord } from '../types';

interface VocabularyCardProps {
  word: VocabularyWord;
  onPlayAudio: (url: string) => void;
}

const VocabularyCard: React.FC<VocabularyCardProps> = ({ word, onPlayAudio }) => {
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <div className="vocabulary-card">
      <div className="word-header">
        <h3>{word.word}</h3>
        <button 
          className="audio-btn"
          onClick={() => word.audioUrl && onPlayAudio(word.audioUrl!)}
          aria-label={`Listen to ${word.word}`}
        >
          🔊
        </button>
      </div>
      
      <p className="pronunciation">{word.pronunciation}</p>
      
      <button 
        className="translation-toggle"
        onClick={() => setShowTranslation(!showTranslation)}
      >
        {showTranslation ? 'Hide Translation' : 'Show Translation'}
      </button>
      
      {showTranslation && (
        <p className="translation">{word.translation}</p>
      )}
      
      <div className="example">
        <strong>Example:</strong>
        <p>{word.example}</p>
      </div>
    </div>
  );
};

export default VocabularyCard;

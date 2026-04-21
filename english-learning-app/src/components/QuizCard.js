import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const QuizCard = ({ question, options, correctAnswer, onAnswer, isCompleted }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answer) => {
    if (showResult) return; // Prevenir múltiples respuestas
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    const isCorrect = answer === correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedAnswer(null);
      setShowResult(false);
    }, 1500);
  };

  const getOptionStyle = (option) => {
    if (!showResult) {
      return styles.option;
    }
    
    if (option === correctAnswer) {
      return [styles.option, styles.correctOption];
    }
    
    if (option === selectedAnswer && option !== correctAnswer) {
      return [styles.option, styles.incorrectOption];
    }
    
    return styles.option;
  };

  return (
    <View style={[styles.card, isCompleted && styles.completedCard]}>
      <View style={styles.header}>
        <Text style={styles.question}>{question}</Text>
        {isCompleted && <Text style={styles.checkmark}>✓</Text>}
      </View>
      
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(option)}
            onPress={() => handleAnswer(option)}
            disabled={showResult}
          >
            <Text style={[
              styles.optionText,
              showResult && option === correctAnswer && styles.correctText,
              showResult && option === selectedAnswer && option !== correctAnswer && styles.incorrectText,
            ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {showResult && (
        <View style={styles.feedbackContainer}>
          {selectedAnswer === correctAnswer ? (
            <Text style={styles.correctFeedback}>¡Correcto! 🎉</Text>
          ) : (
            <Text style={styles.incorrectFeedback}>
              Incorrecto. La respuesta correcta es: {correctAnswer}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  completedCard: {
    backgroundColor: '#e8f5e9',
    borderColor: '#4caf50',
    borderWidth: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  checkmark: {
    fontSize: 24,
    color: '#4caf50',
    fontWeight: 'bold',
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  correctOption: {
    backgroundColor: '#c8e6c9',
    borderColor: '#4caf50',
  },
  incorrectOption: {
    backgroundColor: '#ffcdd2',
    borderColor: '#f44336',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  correctText: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  incorrectText: {
    color: '#c62828',
  },
  feedbackContainer: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  correctFeedback: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: '600',
    textAlign: 'center',
  },
  incorrectFeedback: {
    fontSize: 14,
    color: '#c62828',
    textAlign: 'center',
  },
});

export default QuizCard;

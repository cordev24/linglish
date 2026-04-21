import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const VocabularyCard = ({ word, translation, pronunciation, example, exampleTranslation, onSpeak, isCompleted }) => {
  return (
    <View style={[styles.card, isCompleted && styles.completedCard]}>
      <View style={styles.header}>
        <Text style={styles.word}>{word}</Text>
        {isCompleted && <Text style={styles.checkmark}>✓</Text>}
      </View>
      
      <Text style={styles.translation}>{translation}</Text>
      
      <View style={styles.pronunciationContainer}>
        <Text style={styles.pronunciation}>{pronunciation}</Text>
        <TouchableOpacity onPress={onSpeak} style={styles.speakButton}>
          <Text style={styles.speakButtonText}>🔊</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.exampleContainer}>
        <Text style={styles.exampleLabel}>Ejemplo:</Text>
        <Text style={styles.example}>{example}</Text>
        <Text style={styles.exampleTranslation}>{exampleTranslation}</Text>
      </View>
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
    alignItems: 'center',
    marginBottom: 8,
  },
  word: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a73e8',
  },
  checkmark: {
    fontSize: 24,
    color: '#4caf50',
    fontWeight: 'bold',
  },
  translation: {
    fontSize: 20,
    color: '#666',
    marginBottom: 12,
  },
  pronunciationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pronunciation: {
    fontSize: 16,
    color: '#999',
    fontStyle: 'italic',
    flex: 1,
  },
  speakButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  speakButtonText: {
    fontSize: 20,
  },
  exampleContainer: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  exampleLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  example: {
    fontSize: 16,
    color: '#333',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  exampleTranslation: {
    fontSize: 14,
    color: '#666',
  },
});

export default VocabularyCard;

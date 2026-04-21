import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useSpeech } from 'expo-speech';
import VocabularyCard from '../components/VocabularyCard';
import { getLevelData } from '../data/englishData';
import { useLearning } from '../context/LearningContext';

const VocabularyScreen = ({ route }) => {
  const { level } = route.params;
  const { updateProgress, progress } = useLearning();
  const levelData = getLevelData(level);
  const [currentIndex, setCurrentIndex] = useState(0);

  const speak = (text) => {
    speak(text);
  };

  if (!levelData || !levelData.vocabulary) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No hay vocabulario disponible para este nivel</Text>
      </View>
    );
  }

  const vocabulary = levelData.vocabulary;
  const currentWord = vocabulary[currentIndex];

  const handleNext = () => {
    if (currentIndex < vocabulary.length - 1) {
      setCurrentIndex(currentIndex + 1);
      // Marcar como completado
      updateProgress('vocabulary', currentWord.id);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const isCompleted = progress.vocabulary?.some(item => item.id === currentWord.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vocabulario - Nivel {level}</Text>
        <Text style={styles.counter}>
          {currentIndex + 1} de {vocabulary.length}
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <VocabularyCard
          word={currentWord.word}
          translation={currentWord.translation}
          pronunciation={currentWord.pronunciation}
          example={currentWord.example}
          exampleTranslation={currentWord.exampleTranslation}
          onSpeak={() => speak(currentWord.word)}
          isCompleted={isCompleted}
        />

        {/* Información adicional */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Consejo de Aprendizaje</Text>
          <Text style={styles.infoText}>
            Repite la palabra en voz alta varias veces. Úsala en una oración 
            relacionada con tu vida diaria para mejorar la retención.
          </Text>
        </View>

        {/* Categoría */}
        {currentWord.category && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{currentWord.category}</Text>
          </View>
        )}
      </ScrollView>

      {/* Controles de navegación */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, currentIndex === 0 && styles.buttonDisabled]}
          onPress={handlePrevious}
          disabled={currentIndex === 0}
        >
          <Text style={[styles.buttonText, currentIndex === 0 && styles.buttonTextDisabled]}>
            ← Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button, 
            styles.nextButton,
            currentIndex === vocabulary.length - 1 && styles.buttonDisabled
          ]}
          onPress={handleNext}
          disabled={currentIndex === vocabulary.length - 1}
        >
          <Text style={[
            styles.buttonText,
            currentIndex === vocabulary.length - 1 && styles.buttonTextDisabled
          ]}>
            Siguiente →
          </Text>
        </TouchableOpacity>
      </View>

      {/* Indicador de progreso */}
      <View style={styles.progressIndicator}>
        {vocabulary.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex && styles.dotActive,
              progress.vocabulary?.some(item => item.id === vocabulary[index].id) && styles.dotCompleted
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  counter: {
    fontSize: 14,
    color: '#666',
  },
  content: {
    flex: 1,
  },
  infoCard: {
    backgroundColor: '#e3f2fd',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1976d2',
    lineHeight: 20,
  },
  categoryBadge: {
    alignSelf: 'center',
    backgroundColor: '#ff9800',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  categoryText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  button: {
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#4caf50',
  },
  buttonDisabled: {
    backgroundColor: '#e0e0e0',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextDisabled: {
    color: '#999',
  },
  progressIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
  dotActive: {
    backgroundColor: '#1a73e8',
    transform: [{ scale: 1.2 }],
  },
  dotCompleted: {
    backgroundColor: '#4caf50',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default VocabularyScreen;

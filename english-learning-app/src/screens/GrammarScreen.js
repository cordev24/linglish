import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import QuizCard from '../components/QuizCard';
import { getLevelData } from '../data/englishData';
import { useLearning } from '../context/LearningContext';

const GrammarScreen = ({ route }) => {
  const { level } = route.params;
  const { updateProgress, progress } = useLearning();
  const levelData = getLevelData(level);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);

  if (!levelData || !levelData.grammar) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No hay gramática disponible para este nivel</Text>
      </View>
    );
  }

  const grammarTopics = levelData.grammar;
  const currentTopic = grammarTopics[currentTopicIndex];
  const currentExercise = currentTopic.exercises?.[currentExerciseIndex];

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      updateProgress('grammar', currentTopic.id);
    }
    
    if (currentExerciseIndex < currentTopic.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      // Mover al siguiente tema si hay más
      if (currentTopicIndex < grammarTopics.length - 1) {
        setCurrentTopicIndex(currentTopicIndex + 1);
        setCurrentExerciseIndex(0);
      }
    }
  };

  const isCompleted = progress.grammar?.some(item => item.id === currentTopic.id);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Gramática - Nivel {level}</Text>
        <Text style={styles.subtitle}>
          Tema {currentTopicIndex + 1} de {grammarTopics.length}
        </Text>
      </View>

      {/* Explicación del tema */}
      <View style={styles.topicCard}>
        <View style={styles.topicHeader}>
          <Text style={styles.topicIcon}>📖</Text>
          <Text style={styles.topicTitle}>{currentTopic.topic}</Text>
        </View>
        
        <Text style={styles.topicExplanation}>{currentTopic.explanation}</Text>
        
        {isCompleted && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✓ Completado</Text>
          </View>
        )}
      </View>

      {/* Ejemplos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ejemplos</Text>
        {currentTopic.examples.map((example, index) => (
          <View key={index} style={styles.exampleCard}>
            <Text style={styles.exampleEnglish}>{example.english}</Text>
            <Text style={styles.exampleSpanish}>{example.spanish}</Text>
          </View>
        ))}
      </View>

      {/* Ejercicios */}
      {currentExercise && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Ejercicio {currentExerciseIndex + 1} de {currentTopic.exercises.length}
          </Text>
          <QuizCard
            question={currentExercise.question}
            options={currentExercise.options}
            correctAnswer={currentExercise.correct}
            onAnswer={handleAnswer}
            isCompleted={false}
          />
        </View>
      )}

      {/* Consejo andragógico */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Estrategia de Aprendizaje</Text>
        <Text style={styles.tipText}>
          La gramática se aprende mejor en contexto. Intenta crear tus propias 
          oraciones usando las reglas que acabas de aprender, relacionadas con 
          tu vida personal o profesional.
        </Text>
      </View>

      {/* Navegación entre temas */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentTopicIndex === 0 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentTopicIndex(currentTopicIndex - 1);
            setCurrentExerciseIndex(0);
          }}
          disabled={currentTopicIndex === 0}
        >
          <Text style={[
            styles.navButtonText,
            currentTopicIndex === 0 && styles.navButtonTextDisabled
          ]}>
            ← Tema Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentTopicIndex === grammarTopics.length - 1 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentTopicIndex(currentTopicIndex + 1);
            setCurrentExerciseIndex(0);
          }}
          disabled={currentTopicIndex === grammarTopics.length - 1}
        >
          <Text style={[
            styles.navButtonText,
            currentTopicIndex === grammarTopics.length - 1 && styles.navButtonTextDisabled
          ]}>
            Siguiente Tema →
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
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
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  topicCard: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  topicIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  topicTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a73e8',
    flex: 1,
  },
  topicExplanation: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  completedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#c8e6c9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  completedText: {
    color: '#2e7d32',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  exampleCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9800',
  },
  exampleEnglish: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  exampleSpanish: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  tipCard: {
    backgroundColor: '#fff3cd',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navButton: {
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#e0e0e0',
  },
  navButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#999',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default GrammarScreen;

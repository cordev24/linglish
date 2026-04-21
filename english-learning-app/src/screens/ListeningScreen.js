import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';
import QuizCard from '../components/QuizCard';
import { getLevelData } from '../data/englishData';
import { useLearning } from '../context/LearningContext';

const ListeningScreen = ({ route }) => {
  const { level } = route.params;
  const { updateProgress, progress } = useLearning();
  const levelData = getLevelData(level);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  if (!levelData || !levelData.listening) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No hay ejercicios de listening disponibles para este nivel</Text>
      </View>
    );
  }

  const listeningExercises = levelData.listening;
  const currentExercise = listeningExercises[currentIndex];
  const currentQuestion = currentExercise.questions?.[currentQuestionIndex];

  const handlePlayAudio = async () => {
    try {
      if (isPlaying) {
        await Speech.stop();
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
        await Speech.speak(currentExercise.transcript, {
          language: 'en-US',
          pitch: 1.0,
          rate: 0.9,
          onDone: () => setIsPlaying(false),
        });
      }
    } catch (error) {
      console.error('Error al reproducir audio:', error);
      setIsPlaying(false);
    }
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect && currentQuestionIndex === currentExercise.questions.length - 1) {
      // Completó todas las preguntas correctamente
      updateProgress('listening', currentExercise.id);
    }
    
    if (currentQuestionIndex < currentExercise.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Mover al siguiente ejercicio si hay más
      if (currentIndex < listeningExercises.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setCurrentQuestionIndex(0);
      }
    }
  };

  const showTranscript = () => {
    Speech.speak(currentExercise.transcript, {
      language: 'en-US',
      rate: 0.85,
    });
  };

  const isCompleted = progress.listening?.some(item => item.id === currentExercise.id);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Listening - Nivel {level}</Text>
        <Text style={styles.subtitle}>
          Ejercicio {currentIndex + 1} de {listeningExercises.length}
        </Text>
      </View>

      {/* Tarjeta del ejercicio */}
      <View style={styles.exerciseCard}>
        <Text style={styles.exerciseTitle}>{currentExercise.title}</Text>
        
        {isCompleted && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✓ Completado</Text>
          </View>
        )}
      </View>

      {/* Controles de audio */}
      <View style={styles.audioControls}>
        <TouchableOpacity 
          style={[styles.playButton, isPlaying && styles.playingButton]}
          onPress={handlePlayAudio}
        >
          <Text style={styles.playButtonText}>
            {isPlaying ? '⏸️ Pausar' : '▶️ Escuchar'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.transcriptButton} onPress={showTranscript}>
          <Text style={styles.transcriptButtonText}>📄 Ver Transcripción</Text>
        </TouchableOpacity>
      </View>

      {/* Instrucciones */}
      <View style={styles.instructionsCard}>
        <Text style={styles.instructionsTitle}>🎯 Instrucciones</Text>
        <Text style={styles.instructionsText}>
          1. Escucha el audio cuidadosamente{'\n'}
          2. Responde las preguntas de comprensión{'\n'}
          3. Puedes escuchar el audio tantas veces como necesites{'\n'}
          4. Revisa la transcripción si tienes dificultades
        </Text>
      </View>

      {/* Preguntas */}
      {currentQuestion && (
        <View style={styles.questionsSection}>
          <Text style={styles.sectionTitle}>
            Pregunta {currentQuestionIndex + 1} de {currentExercise.questions.length}
          </Text>
          <QuizCard
            question={currentQuestion.question}
            options={currentQuestion.options}
            correctAnswer={currentQuestion.correct}
            onAnswer={handleAnswer}
            isCompleted={false}
          />
        </View>
      )}

      {/* Transcripción completa (opcional) */}
      <View style={styles.transcriptCard}>
        <Text style={styles.transcriptTitle}>📝 Transcripción Completa</Text>
        <Text style={styles.transcriptText}>{currentExercise.transcript}</Text>
      </View>

      {/* Consejo andragógico */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Estrategia de Aprendizaje</Text>
        <Text style={styles.tipText}>
          La comprensión auditiva mejora con la exposición constante. Escucha 
          inglés diariamente: podcasts, noticias, películas o series. Comienza 
          con contenido más lento y ve aumentando la velocidad gradualmente.
        </Text>
      </View>

      {/* Navegación */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === 0 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentIndex(currentIndex - 1);
            setCurrentQuestionIndex(0);
          }}
          disabled={currentIndex === 0}
        >
          <Text style={[
            styles.navButtonText,
            currentIndex === 0 && styles.navButtonTextDisabled
          ]}>
            ← Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === listeningExercises.length - 1 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentIndex(currentIndex + 1);
            setCurrentQuestionIndex(0);
          }}
          disabled={currentIndex === listeningExercises.length - 1}
        >
          <Text style={[
            styles.navButtonText,
            currentIndex === listeningExercises.length - 1 && styles.navButtonTextDisabled
          ]}>
            Siguiente →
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
  exerciseCard: {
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
  exerciseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  completedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#c8e6c9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 12,
  },
  completedText: {
    color: '#2e7d32',
    fontWeight: '600',
    fontSize: 14,
  },
  audioControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  playButton: {
    flex: 1,
    backgroundColor: '#1a73e8',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  playingButton: {
    backgroundColor: '#ff9800',
  },
  playButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  transcriptButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a73e8',
  },
  transcriptButtonText: {
    color: '#1a73e8',
    fontSize: 16,
    fontWeight: '600',
  },
  instructionsCard: {
    backgroundColor: '#e3f2fd',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#1976d2',
    lineHeight: 22,
  },
  questionsSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  transcriptCard: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#9c27b0',
  },
  transcriptTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9c27b0',
    marginBottom: 12,
  },
  transcriptText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 24,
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

export default ListeningScreen;

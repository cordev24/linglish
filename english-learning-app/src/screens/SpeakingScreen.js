import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import * as Speech from 'expo-speech';
import { getLevelData } from '../data/englishData';
import { useLearning } from '../context/LearningContext';

const SpeakingScreen = ({ route }) => {
  const { level } = route.params;
  const { updateProgress, progress } = useLearning();
  const levelData = getLevelData(level);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userResponse, setUserResponse] = useState('');
  const [showExample, setShowExample] = useState(false);

  if (!levelData || !levelData.speaking) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No hay ejercicios de speaking disponibles para este nivel</Text>
      </View>
    );
  }

  const speakingExercises = levelData.speaking;
  const currentExercise = speakingExercises[currentIndex];

  const handlePlayPrompt = () => {
    Speech.speak(currentExercise.prompt, {
      language: 'en-US',
      rate: 0.85,
    });
  };

  const handlePlayExample = () => {
    if (currentExercise.exampleAnswer) {
      Speech.speak(currentExercise.exampleAnswer, {
        language: 'en-US',
        rate: 0.85,
      });
    }
  };

  const handleComplete = () => {
    // Marcar como completado cuando el usuario haya practicado
    updateProgress('speaking', currentExercise.id);
    
    // Mover al siguiente ejercicio si hay más
    if (currentIndex < speakingExercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserResponse('');
      setShowExample(false);
    }
  };

  const isCompleted = progress.speaking?.some(item => item.id === currentExercise.id);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Speaking - Nivel {level}</Text>
        <Text style={styles.subtitle}>
          Ejercicio {currentIndex + 1} de {speakingExercises.length}
        </Text>
      </View>

      {/* Tarjeta del ejercicio */}
      <View style={styles.exerciseCard}>
        <View style={styles.promptHeader}>
          <Text style={styles.promptIcon}>🎤</Text>
          <Text style={styles.promptTitle}>Tema de Conversación</Text>
        </View>
        
        {isCompleted && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✓ Completado</Text>
          </View>
        )}
      </View>

      {/* Instrucciones del prompt */}
      <View style={styles.promptCard}>
        <TouchableOpacity onPress={handlePlayPrompt} style={styles.playPromptButton}>
          <Text style={styles.playPromptText}>▶️ Escuchar Instrucciones</Text>
        </TouchableOpacity>
        
        <Text style={styles.promptText}>{currentExercise.prompt}</Text>
      </View>

      {/* Consejos */}
      {currentExercise.tips && (
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Consejos</Text>
          {currentExercise.tips.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Área de práctica */}
      <View style={styles.practiceCard}>
        <Text style={styles.practiceTitle}>📝 Tu Respuesta</Text>
        <Text style={styles.practiceDescription}>
          Escribe tu respuesta en inglés (opcional, para practicar):
        </Text>
        <TextInput
          style={styles.textInput}
          placeholder="Escribe tu respuesta en inglés..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={userResponse}
          onChangeText={setUserResponse}
        />
      </View>

      {/* Ejemplo de respuesta */}
      <View style={styles.exampleSection}>
        <TouchableOpacity 
          style={styles.toggleExampleButton}
          onPress={() => setShowExample(!showExample)}
        >
          <Text style={styles.toggleExampleText}>
            {showExample ? '🔽 Ocultar Ejemplo' : '🔼 Ver Ejemplo de Respuesta'}
          </Text>
        </TouchableOpacity>

        {showExample && currentExercise.exampleAnswer && (
          <View style={styles.exampleCard}>
            <TouchableOpacity onPress={handlePlayExample} style={styles.playExampleButton}>
              <Text style={styles.playExampleText}>▶️ Escuchar Ejemplo</Text>
            </TouchableOpacity>
            
            <Text style={styles.exampleLabel}>Respuesta de ejemplo:</Text>
            <Text style={styles.exampleText}>{currentExercise.exampleAnswer}</Text>
          </View>
        )}
      </View>

      {/* Estrategia andragógica */}
      <View style={styles.strategyCard}>
        <Text style={styles.strategyTitle}>🎯 Estrategia de Aprendizaje</Text>
        <Text style={styles.strategyText}>
          La expresión oral mejora con la práctica constante. Habla en voz alta, 
          grábate y escúchate. No temas cometer errores; son parte fundamental 
          del aprendizaje. Practica situaciones reales que puedas enfrentar en 
          tu vida diaria o profesional.
        </Text>
      </View>

      {/* Botón de completar */}
      <TouchableOpacity 
        style={[styles.completeButton, isCompleted && styles.completedButton]}
        onPress={handleComplete}
      >
        <Text style={styles.completeButtonText}>
          {isCompleted ? '✓ Completado' : currentIndex < speakingExercises.length - 1 ? 'Practicar y Siguiente →' : 'Finalizar Práctica ✓'}
        </Text>
      </TouchableOpacity>

      {/* Navegación */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === 0 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentIndex(currentIndex - 1);
            setUserResponse('');
            setShowExample(false);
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
            currentIndex === speakingExercises.length - 1 && styles.navButtonDisabled
          ]}
          onPress={() => {
            setCurrentIndex(currentIndex + 1);
            setUserResponse('');
            setShowExample(false);
          }}
          disabled={currentIndex === speakingExercises.length - 1}
        >
          <Text style={[
            styles.navButtonText,
            currentIndex === speakingExercises.length - 1 && styles.navButtonTextDisabled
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
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promptIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  promptTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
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
  promptCard: {
    backgroundColor: '#e3f2fd',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  playPromptButton: {
    backgroundColor: '#1a73e8',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  playPromptText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  promptText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    fontWeight: '500',
  },
  tipsCard: {
    backgroundColor: '#fff3cd',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  tipBullet: {
    fontSize: 16,
    color: '#856404',
    marginRight: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#856404',
    flex: 1,
    lineHeight: 20,
  },
  practiceCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  practiceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  practiceDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  exampleSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  toggleExampleButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  toggleExampleText: {
    fontSize: 14,
    color: '#1a73e8',
    fontWeight: '600',
  },
  exampleCard: {
    backgroundColor: '#ffffff',
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#9c27b0',
  },
  playExampleButton: {
    backgroundColor: '#9c27b0',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  playExampleText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  exampleLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  exampleText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  strategyCard: {
    backgroundColor: '#e8f5e9',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  strategyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  strategyText: {
    fontSize: 14,
    color: '#2e7d32',
    lineHeight: 20,
  },
  completeButton: {
    backgroundColor: '#4caf50',
    marginHorizontal: 16,
    marginVertical: 8,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#81c784',
  },
  completeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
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

export default SpeakingScreen;

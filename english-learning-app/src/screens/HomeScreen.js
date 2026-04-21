import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLearning } from '../context/LearningContext';
import { getAllLevels } from '../data/englishData';

const HomeScreen = ({ navigation }) => {
  const { currentLevel, progress, streak, totalPoints, changeLevel } = useLearning();
  const levels = getAllLevels();

  const getProgressForLevel = (levelId) => {
    // Calcular progreso basado en ejercicios completados
    const completed = (progress.vocabulary?.length || 0) + 
                     (progress.grammar?.length || 0) + 
                     (progress.listening?.length || 0);
    return Math.min((completed / 30) * 100, 100);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header con estadísticas */}
      <View style={styles.header}>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Días racha</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Puntos</Text>
          </View>
        </View>
      </View>

      {/* Nivel Actual */}
      <View style={styles.currentLevelSection}>
        <Text style={styles.sectionTitle}>Nivel Actual</Text>
        <View style={styles.levelCard}>
          <Text style={styles.levelName}>{currentLevel}</Text>
          <Text style={styles.levelDescription}>
            {levels.find(l => l.id === currentLevel)?.description}
          </Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${getProgressForLevel(currentLevel)}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {Math.round(getProgressForLevel(currentLevel))}% completado
            </Text>
          </View>
        </View>
      </View>

      {/* Opciones de Aprendizaje */}
      <View style={styles.learningOptions}>
        <Text style={styles.sectionTitle}>¿Qué quieres practicar?</Text>
        
        <TouchableOpacity 
          style={styles.optionCard}
          onPress={() => navigation.navigate('Vocabulary', { level: currentLevel })}
        >
          <Text style={styles.optionIcon}>📚</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Vocabulario</Text>
            <Text style={styles.optionDescription}>
              Aprende nuevas palabras con ejemplos y pronunciación
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionCard}
          onPress={() => navigation.navigate('Grammar', { level: currentLevel })}
        >
          <Text style={styles.optionIcon}>✏️</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Gramática</Text>
            <Text style={styles.optionDescription}>
              Domina las reglas gramaticales con ejercicios prácticos
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionCard}
          onPress={() => navigation.navigate('Listening', { level: currentLevel })}
        >
          <Text style={styles.optionIcon}>🎧</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Comprensión Auditiva</Text>
            <Text style={styles.optionDescription}>
              Mejora tu listening con audios y preguntas
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionCard}
          onPress={() => navigation.navigate('Speaking', { level: currentLevel })}
        >
          <Text style={styles.optionIcon}>🎤</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Expresión Oral</Text>
            <Text style={styles.optionDescription}>
              Practica speaking con temas guiados
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* Cambiar Nivel */}
      <View style={styles.levelsSection}>
        <Text style={styles.sectionTitle}>Cambiar Nivel</Text>
        <View style={styles.levelsGrid}>
          {levels.map((level) => (
            <TouchableOpacity
              key={level.id}
              style={[
                styles.levelButton,
                currentLevel === level.id && styles.levelButtonActive
              ]}
              onPress={() => changeLevel(level.id)}
            >
              <Text style={[
                styles.levelButtonText,
                currentLevel === level.id && styles.levelButtonTextActive
              ]}>
                {level.id}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Estrategias Andragógicas */}
      <View style={styles.strategiesSection}>
        <Text style={styles.sectionTitle}>Estrategias de Aprendizaje</Text>
        <View style={styles.strategyCard}>
          <Text style={styles.strategyTitle}>💡 Aprendizaje para Adultos</Text>
          <Text style={styles.strategyText}>
            Esta app utiliza estrategias andragógicas: aprendizaje práctico, 
            contextualizado en situaciones reales, auto-dirigido, y enfocado 
            en resolución de problemas. ¡Tú controlas tu ritmo!
          </Text>
        </View>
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
    backgroundColor: '#1a73e8',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 15,
    borderRadius: 12,
    minWidth: 100,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.9,
    marginTop: 5,
  },
  currentLevelSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  levelCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  levelName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 8,
  },
  levelDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'right',
  },
  learningOptions: {
    padding: 20,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  optionIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  arrow: {
    fontSize: 24,
    color: '#1a73e8',
    marginLeft: 12,
  },
  levelsSection: {
    padding: 20,
  },
  levelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  levelButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  levelButtonActive: {
    backgroundColor: '#1a73e8',
    borderColor: '#1a73e8',
  },
  levelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  levelButtonTextActive: {
    color: '#ffffff',
  },
  strategiesSection: {
    padding: 20,
    paddingBottom: 40,
  },
  strategyCard: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  strategyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  strategyText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
});

export default HomeScreen;

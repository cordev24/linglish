import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LearningContext = createContext();

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return context;
};

export const LearningProvider = ({ children }) => {
  const [currentLevel, setCurrentLevel] = useState('A1');
  const [progress, setProgress] = useState({
    vocabulary: [],
    grammar: [],
    listening: [],
    speaking: [],
  });
  const [streak, setStreak] = useState(0);
  const [lastStudyDate, setLastStudyDate] = useState(null);
  const [totalPoints, setTotalPoints] = useState(0);

  // Cargar datos del almacenamiento local
  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const savedLevel = await AsyncStorage.getItem('currentLevel');
      const savedProgress = await AsyncStorage.getItem('progress');
      const savedStreak = await AsyncStorage.getItem('streak');
      const savedLastStudy = await AsyncStorage.getItem('lastStudyDate');
      const savedPoints = await AsyncStorage.getItem('totalPoints');

      if (savedLevel) setCurrentLevel(savedLevel);
      if (savedProgress) setProgress(JSON.parse(savedProgress));
      if (savedStreak) setStreak(parseInt(savedStreak));
      if (savedLastStudy) setLastStudyDate(savedLastStudy);
      if (savedPoints) setTotalPoints(parseInt(savedPoints));
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  const saveProgress = async () => {
    try {
      await AsyncStorage.setItem('currentLevel', currentLevel);
      await AsyncStorage.setItem('progress', JSON.stringify(progress));
      await AsyncStorage.setItem('streak', streak.toString());
      if (lastStudyDate) {
        await AsyncStorage.setItem('lastStudyDate', lastStudyDate);
      }
      await AsyncStorage.setItem('totalPoints', totalPoints.toString());
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  useEffect(() => {
    saveProgress();
  }, [currentLevel, progress, streak, lastStudyDate, totalPoints]);

  const updateProgress = (type, itemId) => {
    setProgress(prev => ({
      ...prev,
      [type]: [...prev[type], { id: itemId, completedAt: new Date().toISOString() }],
    }));
    
    // Añadir puntos por completar ejercicio
    addPoints(10);
    
    // Actualizar racha
    checkStreak();
  };

  const checkStreak = () => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (lastStudyDate === yesterday) {
      setStreak(prev => prev + 1);
    } else if (lastStudyDate !== today) {
      setStreak(1);
    }
    
    setLastStudyDate(today);
  };

  const addPoints = (points) => {
    setTotalPoints(prev => prev + points);
  };

  const changeLevel = (levelId) => {
    setCurrentLevel(levelId);
  };

  const getProgressPercentage = (type) => {
    const completed = progress[type]?.length || 0;
    // Esto debería calcularse basado en el contenido total disponible
    return Math.min((completed / 50) * 100, 100); // Ejemplo: 50 items por categoría
  };

  const resetProgress = async () => {
    try {
      setCurrentLevel('A1');
      setProgress({
        vocabulary: [],
        grammar: [],
        listening: [],
        speaking: [],
      });
      setStreak(0);
      setLastStudyDate(null);
      setTotalPoints(0);
      await AsyncStorage.multiRemove([
        'currentLevel',
        'progress',
        'streak',
        'lastStudyDate',
        'totalPoints',
      ]);
    } catch (error) {
      console.error('Error resetting progress:', error);
    }
  };

  const value = {
    currentLevel,
    progress,
    streak,
    totalPoints,
    lastStudyDate,
    updateProgress,
    changeLevel,
    getProgressPercentage,
    addPoints,
    resetProgress,
  };

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
};

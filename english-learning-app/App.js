import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { LearningProvider } from './src/context/LearningContext';

import HomeScreen from './src/screens/HomeScreen';
import VocabularyScreen from './src/screens/VocabularyScreen';
import GrammarScreen from './src/screens/GrammarScreen';
import ListeningScreen from './src/screens/ListeningScreen';
import SpeakingScreen from './src/screens/SpeakingScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <LearningProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1a73e8',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ 
              title: 'English Learning App',
              headerShown: false,
            }} 
          />
          <Stack.Screen 
            name="Vocabulary" 
            component={VocabularyScreen} 
            options={{ title: 'Vocabulario' }} 
          />
          <Stack.Screen 
            name="Grammar" 
            component={GrammarScreen} 
            options={{ title: 'Gramática' }} 
          />
          <Stack.Screen 
            name="Listening" 
            component={ListeningScreen} 
            options={{ title: 'Listening' }} 
          />
          <Stack.Screen 
            name="Speaking" 
            component={SpeakingScreen} 
            options={{ title: 'Speaking' }} 
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </LearningProvider>
  );
}

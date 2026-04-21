// Niveles del Marco Común Europeo de Referencia (MCER)
export const LEVELS = [
  { id: 'A1', name: 'A1 - Principiante', description: 'Comprensión y uso de expresiones cotidianas' },
  { id: 'A2', name: 'A2 - Básico', description: 'Comunicación en tareas sencillas y habituales' },
  { id: 'B1', name: 'B1 - Intermedio', description: 'Desenvolverse en la mayor parte de las situaciones' },
  { id: 'B2', name: 'B2 - Intermedio Alto', description: 'Comprender ideas principales de textos complejos' },
  { id: 'C1', name: 'C1 - Avanzado', description: 'Comprender una amplia variedad de textos extensos' },
  { id: 'C2', name: 'C2 - Dominio', description: 'Comprender con facilidad prácticamente todo lo que oye o lee' },
];

// Estrategias Andragógicas para el aprendizaje de adultos
export const ANDRAGOGICAL_STRATEGIES = {
  PRACTICAL_APPLICATION: 'Aplicación Práctica',
  REAL_WORLD_CONTEXT: 'Contexto del Mundo Real',
  SELF_DIRECTED: 'Auto-dirigido',
  EXPERIENTIAL_LEARNING: 'Aprendizaje Experiencial',
  PROBLEM_SOLVING: 'Resolución de Problemas',
  PEER_LEARNING: 'Aprendizaje entre Pares',
};

// Tipos de ejercicios
export const EXERCISE_TYPES = {
  VOCABULARY: 'vocabulary',
  GRAMMAR: 'grammar',
  LISTENING: 'listening',
  SPEAKING: 'speaking',
  READING: 'reading',
  WRITING: 'writing',
};

// Datos de ejemplo para cada nivel
export const LEVEL_DATA = {
  A1: {
    vocabulary: [
      {
        id: 'a1_vocab_1',
        word: 'Hello',
        translation: 'Hola',
        pronunciation: '/həˈloʊ/',
        example: 'Hello, how are you?',
        exampleTranslation: 'Hola, ¿cómo estás?',
        category: 'Greetings',
      },
      {
        id: 'a1_vocab_2',
        word: 'Goodbye',
        translation: 'Adiós',
        pronunciation: '/ɡʊdˈbaɪ/',
        example: 'Goodbye, see you tomorrow!',
        exampleTranslation: '¡Adiós, nos vemos mañana!',
        category: 'Greetings',
      },
      {
        id: 'a1_vocab_3',
        word: 'Please',
        translation: 'Por favor',
        pronunciation: '/pliːz/',
        example: 'Can you help me, please?',
        exampleTranslation: '¿Puedes ayudarme, por favor?',
        category: 'Polite Expressions',
      },
      {
        id: 'a1_vocab_4',
        word: 'Thank you',
        translation: 'Gracias',
        pronunciation: '/θæŋk juː/',
        example: 'Thank you for your help.',
        exampleTranslation: 'Gracias por tu ayuda.',
        category: 'Polite Expressions',
      },
      {
        id: 'a1_vocab_5',
        word: 'Yes',
        translation: 'Sí',
        pronunciation: '/jɛs/',
        example: 'Yes, I understand.',
        exampleTranslation: 'Sí, entiendo.',
        category: 'Basic Words',
      },
      {
        id: 'a1_vocab_6',
        word: 'No',
        translation: 'No',
        pronunciation: '/noʊ/',
        example: 'No, I don\'t know.',
        exampleTranslation: 'No, no sé.',
        category: 'Basic Words',
      },
    ],
    grammar: [
      {
        id: 'a1_grammar_1',
        topic: 'Verb To Be',
        explanation: 'El verbo "to be" (ser/estar) es el más importante en inglés. Se usa para describir identidad, características, y estados.',
        examples: [
          { english: 'I am a student', spanish: 'Yo soy un estudiante' },
          { english: 'You are friendly', spanish: 'Tú eres amable' },
          { english: 'He/She is tall', spanish: 'Él/Ella es alto/a' },
          { english: 'We are here', spanish: 'Nosotros estamos aquí' },
          { english: 'They are happy', spanish: 'Ellos están felices' },
        ],
        exercises: [
          {
            question: 'Complete: I ___ a teacher',
            options: ['am', 'is', 'are'],
            correct: 'am',
          },
          {
            question: 'Complete: She ___ my friend',
            options: ['am', 'is', 'are'],
            correct: 'is',
          },
          {
            question: 'Complete: They ___ at home',
            options: ['am', 'is', 'are'],
            correct: 'are',
          },
        ],
      },
      {
        id: 'a1_grammar_2',
        topic: 'Present Simple',
        explanation: 'El Presente Simple se usa para hábitos, rutinas, y hechos generales.',
        examples: [
          { english: 'I work every day', spanish: 'Yo trabajo todos los días' },
          { english: 'She studies English', spanish: 'Ella estudia inglés' },
          { english: 'They live in Madrid', spanish: 'Ellos viven en Madrid' },
        ],
        exercises: [
          {
            question: 'Complete: He ___ to school every day',
            options: ['go', 'goes', 'going'],
            correct: 'goes',
          },
          {
            question: 'Complete: We ___ breakfast at 8 AM',
            options: ['have', 'has', 'having'],
            correct: 'have',
          },
        ],
      },
    ],
    listening: [
      {
        id: 'a1_listen_1',
        title: 'Introducing Yourself',
        transcript: 'Hello! My name is Sarah. I am 25 years old. I am from Canada. I speak English and French. Nice to meet you!',
        questions: [
          {
            question: 'What is her name?',
            options: ['Maria', 'Sarah', 'Anna'],
            correct: 'Sarah',
          },
          {
            question: 'Where is she from?',
            options: ['USA', 'Canada', 'UK'],
            correct: 'Canada',
          },
          {
            question: 'How many languages does she speak?',
            options: ['One', 'Two', 'Three'],
            correct: 'Two',
          },
        ],
      },
    ],
    speaking: [
      {
        id: 'a1_speak_1',
        prompt: 'Introduce yourself in English. Say your name, age, and where you are from.',
        exampleAnswer: 'Hello! My name is [Your Name]. I am [age] years old. I am from [country/city].',
        tips: ['Speak slowly and clearly', 'Use simple sentences', 'Practice pronunciation'],
      },
    ],
  },
  A2: {
    vocabulary: [
      {
        id: 'a2_vocab_1',
        word: 'Yesterday',
        translation: 'Ayer',
        pronunciation: '/ˈjɛstərdeɪ/',
        example: 'I went to the park yesterday.',
        exampleTranslation: 'Fui al parque ayer.',
        category: 'Time Expressions',
      },
      {
        id: 'a2_vocab_2',
        word: 'Tomorrow',
        translation: 'Mañana',
        pronunciation: '/təˈmɔːroʊ/',
        example: 'We will meet tomorrow.',
        exampleTranslation: 'Nos encontraremos mañana.',
        category: 'Time Expressions',
      },
      {
        id: 'a2_vocab_3',
        word: 'Beautiful',
        translation: 'Hermoso/a',
        pronunciation: '/ˈbjuːtɪfəl/',
        example: 'The sunset is beautiful.',
        exampleTranslation: 'El atardecer es hermoso.',
        category: 'Adjectives',
      },
    ],
    grammar: [
      {
        id: 'a2_grammar_1',
        topic: 'Past Simple',
        explanation: 'El Pasado Simple se usa para acciones completadas en el pasado.',
        examples: [
          { english: 'I visited Paris last year', spanish: 'Visité París el año pasado' },
          { english: 'She bought a new car', spanish: 'Ella compró un coche nuevo' },
          { english: 'They watched a movie', spanish: 'Ellos vieron una película' },
        ],
        exercises: [
          {
            question: 'Complete: I ___ to the store yesterday',
            options: ['go', 'went', 'gone'],
            correct: 'went',
          },
          {
            question: 'Complete: She ___ dinner last night',
            options: ['cook', 'cooked', 'cooking'],
            correct: 'cooked',
          },
        ],
      },
    ],
    listening: [
      {
        id: 'a2_listen_1',
        title: 'Daily Routine',
        transcript: 'I usually wake up at 7 AM. Then I have breakfast and go to work. I work until 5 PM. After work, I like to exercise or read a book. In the evening, I have dinner with my family.',
        questions: [
          {
            question: 'What time does he wake up?',
            options: ['6 AM', '7 AM', '8 AM'],
            correct: '7 AM',
          },
          {
            question: 'When does he finish work?',
            options: ['4 PM', '5 PM', '6 PM'],
            correct: '5 PM',
          },
        ],
      },
    ],
    speaking: [
      {
        id: 'a2_speak_1',
        prompt: 'Describe your daily routine. What do you do from morning to night?',
        exampleAnswer: 'I wake up at [time]. First, I [activity]. Then I [activity]...',
        tips: ['Use time connectors (first, then, after)', 'Use present simple tense', 'Include details'],
      },
    ],
  },
  B1: {
    vocabulary: [
      {
        id: 'b1_vocab_1',
        word: 'Opportunity',
        translation: 'Oportunidad',
        pronunciation: '/ˌɒpərˈtuːnəti/',
        example: 'This is a great opportunity for you.',
        exampleTranslation: 'Esta es una gran oportunidad para ti.',
        category: 'Abstract Nouns',
      },
      {
        id: 'b1_vocab_2',
        word: 'Challenge',
        translation: 'Desafío',
        pronunciation: '/ˈtʃælɪndʒ/',
        example: 'Learning a language is a challenge.',
        exampleTranslation: 'Aprender un idioma es un desafío.',
        category: 'Abstract Nouns',
      },
    ],
    grammar: [
      {
        id: 'b1_grammar_1',
        topic: 'Present Perfect',
        explanation: 'El Presente Perfecto conecta el pasado con el presente. Se usa para experiencias, cambios, y acciones con relevancia actual.',
        examples: [
          { english: 'I have visited Japan', spanish: 'He visitado Japón' },
          { english: 'She has learned a lot', spanish: 'Ella ha aprendido mucho' },
          { english: 'We have finished the project', spanish: 'Hemos terminado el proyecto' },
        ],
        exercises: [
          {
            question: 'Complete: I ___ never been to Spain',
            options: ['have', 'has', 'had'],
            correct: 'have',
          },
          {
            question: 'Complete: She ___ just arrived',
            options: ['have', 'has', 'having'],
            correct: 'has',
          },
        ],
      },
    ],
    listening: [
      {
        id: 'b1_listen_1',
        title: 'Travel Experience',
        transcript: 'Last summer, I traveled to Italy. It was an amazing experience! I visited Rome, Florence, and Venice. The food was incredible, especially the pasta and gelato. I also met many interesting people from different countries. The best part was exploring the ancient ruins in Rome.',
        questions: [
          {
            question: 'When did she travel?',
            options: ['Last winter', 'Last summer', 'Last spring'],
            correct: 'Last summer',
          },
          {
            question: 'Which city was NOT mentioned?',
            options: ['Rome', 'Milan', 'Venice'],
            correct: 'Milan',
          },
        ],
      },
    ],
    speaking: [
      {
        id: 'b1_speak_1',
        prompt: 'Talk about a memorable trip you have taken. Where did you go? What did you do? Why was it special?',
        exampleAnswer: 'I went to [place] last [time]. It was special because... I did many activities such as...',
        tips: ['Use past tenses', 'Include sensory details', 'Express your feelings'],
      },
    ],
  },
  B2: {
    vocabulary: [
      {
        id: 'b2_vocab_1',
        word: 'Significant',
        translation: 'Significativo/a',
        pronunciation: '/sɪɡˈnɪfɪkənt/',
        example: 'There was a significant improvement in his skills.',
        exampleTranslation: 'Hubo una mejora significativa en sus habilidades.',
        category: 'Advanced Adjectives',
      },
      {
        id: 'b2_vocab_2',
        word: 'Consequently',
        translation: 'En consecuencia',
        pronunciation: '/ˈkɒnsɪkwəntli/',
        example: 'He studied hard; consequently, he passed the exam.',
        exampleTranslation: 'Estudió mucho; en consecuencia, aprobó el examen.',
        category: 'Linking Words',
      },
    ],
    grammar: [
      {
        id: 'b2_grammar_1',
        topic: 'Conditionals',
        explanation: 'Los condicionales expresan situaciones hipotéticas. El segundo condicional habla de situaciones improbables en el presente/futuro.',
        examples: [
          { english: 'If I won the lottery, I would travel the world', spanish: 'Si ganara la lotería, viajaría por el mundo' },
          { english: 'If she had more time, she would learn piano', spanish: 'Si ella tuviera más tiempo, aprendería piano' },
        ],
        exercises: [
          {
            question: 'Complete: If I ___ rich, I would buy a house',
            options: ['am', 'were', 'been'],
            correct: 'were',
          },
        ],
      },
    ],
    listening: [
      {
        id: 'b2_listen_1',
        title: 'Business Meeting',
        transcript: 'Good morning everyone. Today we need to discuss our quarterly results. As you can see from the charts, our revenue has increased by 15% compared to last quarter. However, we still face some challenges in the European market. I propose we focus on digital marketing strategies to reach younger demographics.',
        questions: [
          {
            question: 'By what percentage did revenue increase?',
            options: ['10%', '15%', '20%'],
            correct: '15%',
          },
          {
            question: 'What solution is proposed?',
            options: ['Reduce prices', 'Focus on digital marketing', 'Open new stores'],
            correct: 'Focus on digital marketing',
          },
        ],
      },
    ],
    speaking: [
      {
        id: 'b2_speak_1',
        prompt: 'Discuss the advantages and disadvantages of remote work. What is your opinion?',
        exampleAnswer: 'Remote work has several advantages such as flexibility and no commute. However, it also has disadvantages like isolation...',
        tips: ['Use linking words (however, furthermore, on the other hand)', 'Present both sides', 'Support your opinion with examples'],
      },
    ],
  },
};

export const getLevelData = (levelId) => {
  return LEVEL_DATA[levelId] || null;
};

export const getAllLevels = () => {
  return LEVELS;
};

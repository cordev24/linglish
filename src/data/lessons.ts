import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Basic Greetings',
    vocabulary: [
      {
        id: 1,
        word: 'Hello',
        translation: 'Hola',
        pronunciation: '/həˈloʊ/',
        example: 'Hello, how are you?',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=hello&type=2'
      },
      {
        id: 2,
        word: 'Goodbye',
        translation: 'Adiós',
        pronunciation: '/ɡʊdˈbaɪ/',
        example: 'Goodbye, see you tomorrow!',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=goodbye&type=2'
      },
      {
        id: 3,
        word: 'Please',
        translation: 'Por favor',
        pronunciation: '/pliːz/',
        example: 'Can you help me, please?',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=please&type=2'
      },
      {
        id: 4,
        word: 'Thank you',
        translation: 'Gracias',
        pronunciation: '/θæŋk juː/',
        example: 'Thank you for your help.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=thank&type=2'
      },
      {
        id: 5,
        word: 'Sorry',
        translation: 'Lo siento',
        pronunciation: '/ˈsɔːri/',
        example: 'I am sorry for being late.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=sorry&type=2'
      }
    ],
    exercises: [
      {
        id: 1,
        type: 'writing',
        question: 'Translate to English: "Hola, ¿cómo estás?"',
        correctAnswer: 'Hello, how are you?',
        hint: 'Start with a greeting'
      },
      {
        id: 2,
        type: 'listening',
        question: 'Listen and write what you hear',
        correctAnswer: 'Hello',
        hint: 'A common greeting'
      },
      {
        id: 3,
        type: 'speaking',
        question: 'Say "Goodbye" in English',
        correctAnswer: 'Goodbye',
        hint: 'Used when leaving'
      }
    ]
  },
  {
    id: 2,
    title: 'Numbers 1-10',
    vocabulary: [
      {
        id: 6,
        word: 'One',
        translation: 'Uno',
        pronunciation: '/wʌn/',
        example: 'I have one apple.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=one&type=2'
      },
      {
        id: 7,
        word: 'Two',
        translation: 'Dos',
        pronunciation: '/tuː/',
        example: 'She has two cats.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=two&type=2'
      },
      {
        id: 8,
        word: 'Three',
        translation: 'Tres',
        pronunciation: '/θriː/',
        example: 'There are three books on the table.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=three&type=2'
      },
      {
        id: 9,
        word: 'Four',
        translation: 'Cuatro',
        pronunciation: '/fɔːr/',
        example: 'My house has four rooms.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=four&type=2'
      },
      {
        id: 10,
        word: 'Five',
        translation: 'Cinco',
        pronunciation: '/faɪv/',
        example: 'I need five minutes.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=five&type=2'
      }
    ],
    exercises: [
      {
        id: 4,
        type: 'writing',
        question: 'Write the number 3 in English',
        correctAnswer: 'Three',
        hint: 'Start with "Th"'
      },
      {
        id: 5,
        type: 'listening',
        question: 'Listen and write the number you hear',
        correctAnswer: 'Five',
        hint: 'After four'
      },
      {
        id: 6,
        type: 'speaking',
        question: 'Say "Two" in English',
        correctAnswer: 'Two',
        hint: 'The number after one'
      }
    ]
  },
  {
    id: 3,
    title: 'Common Phrases',
    vocabulary: [
      {
        id: 11,
        word: 'How are you?',
        translation: '¿Cómo estás?',
        pronunciation: '/haʊ ɑːr juː/',
        example: 'How are you? I am fine, thank you.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=how%20are%20you&type=2'
      },
      {
        id: 12,
        word: 'What is your name?',
        translation: '¿Cuál es tu nombre?',
        pronunciation: '/wɒt ɪz jɔːr neɪm/',
        example: 'What is your name? My name is John.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=what%20is%20your%20name&type=2'
      },
      {
        id: 13,
        word: 'Nice to meet you',
        translation: 'Encantado de conocerte',
        pronunciation: '/naɪs tuː miːt juː/',
        example: 'Nice to meet you. Nice to meet you too.',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=nice%20to%20meet%20you&type=2'
      },
      {
        id: 14,
        word: 'Excuse me',
        translation: 'Disculpe',
        pronunciation: '/ɪkˈskjuːz miː/',
        example: 'Excuse me, where is the bathroom?',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=excuse%20me&type=2'
      },
      {
        id: 15,
        word: 'I don\'t understand',
        translation: 'No entiendo',
        pronunciation: '/aɪ doʊnt ˌʌndərˈstænd/',
        example: 'I don\'t understand. Can you repeat?',
        audioUrl: 'https://dict.youdao.com/dictvoice?audio=understand&type=2'
      }
    ],
    exercises: [
      {
        id: 7,
        type: 'writing',
        question: 'Translate: "¿Cuál es tu nombre?"',
        correctAnswer: 'What is your name?',
        hint: 'Ask about identity'
      },
      {
        id: 8,
        type: 'listening',
        question: 'Listen and write the phrase',
        correctAnswer: 'Nice to meet you',
        hint: 'Used when meeting someone'
      },
      {
        id: 9,
        type: 'speaking',
        question: 'Say "How are you?"',
        correctAnswer: 'How are you?',
        hint: 'Common greeting question'
      }
    ]
  }
];

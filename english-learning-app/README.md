# English Learning App - Aprende Inglés

Una aplicación móvil creada con **React Native + Expo** para aprender inglés de manera efectiva utilizando **estrategias andragógicas** (aprendizaje para adultos).

## 🎯 Objetivo

Aprender inglés desde el nivel **A1 hasta B2** (Marco Común Europeo de Referencia) desarrollando las cuatro habilidades principales:
- 📚 **Vocabulario** - Aprende palabras nuevas con pronunciación y ejemplos
- ✏️ **Gramática** - Domina las reglas gramaticales con ejercicios prácticos
- 🎧 **Listening** - Mejora tu comprensión auditiva
- 🎤 **Speaking** - Practica expresión oral

## 🚀 Características Principales

### Estrategias Andragógicas Implementadas
- ✅ **Aprendizaje auto-dirigido**: Tú controlas tu ritmo y progreso
- ✅ **Contexto del mundo real**: Ejemplos y situaciones aplicables a tu vida diaria
- ✅ **Aprendizaje experiencial**: Practica con ejercicios interactivos
- ✅ **Retroalimentación inmediata**: Corrección instantánea de ejercicios
- ✅ **Gamificación**: Sistema de puntos y rachas para mantenerte motivado

### Niveles Disponibles
- **A1** - Principiante
- **A2** - Básico
- **B1** - Intermedio
- **B2** - Intermedio Alto
- **C1** - Avanzado (estructura lista para contenido)
- **C2** - Dominio (estructura lista para contenido)

### Funcionalidades
- 📊 Seguimiento de progreso por categoría
- 🔥 Sistema de rachas diarias
- ⭐ Puntos por ejercicios completados
- 🔊 Pronunciación con texto a voz (TTS)
- 💾 Guardado automático del progreso
- 📱 Diseño responsive para móviles y tablets

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para aplicaciones móviles
- **Expo** - Plataforma de desarrollo
- **React Navigation** - Navegación entre pantallas
- **AsyncStorage** - Almacenamiento local del progreso
- **expo-speech** - Síntesis de voz para pronunciación
- **expo-av** - Reproducción de audio

## 📦 Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- npm o yarn
- Expo CLI
- Dispositivo móvil con Expo Go (para pruebas)

### Pasos de Instalación

1. **Clonar el repositorio** (si aplica)
```bash
cd english-learning-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar la aplicación**
```bash
npm start
```

4. **Ejecutar en tu dispositivo**
- Escanea el código QR con Expo Go (iOS/Android)
- O presiona `a` para Android emulator
- O presiona `i` para iOS simulator

## 📁 Estructura del Proyecto

```
english-learning-app/
├── App.js                          # Componente principal y navegación
├── app.json                        # Configuración de Expo
├── package.json                    # Dependencias del proyecto
├── src/
│   ├── components/                 # Componentes reutilizables
│   │   ├── VocabularyCard.js       # Tarjeta de vocabulario
│   │   └── QuizCard.js             # Tarjeta de ejercicios
│   ├── context/                    # Contexto de React
│   │   └── LearningContext.js      # Estado global del aprendizaje
│   ├── data/                       # Datos de la aplicación
│   │   └── englishData.js          # Contenido por nivel (A1-B2)
│   ├── screens/                    # Pantallas principales
│   │   ├── HomeScreen.js           # Pantalla de inicio
│   │   ├── VocabularyScreen.js     # Pantalla de vocabulario
│   │   ├── GrammarScreen.js        # Pantalla de gramática
│   │   ├── ListeningScreen.js      # Pantalla de listening
│   │   └── SpeakingScreen.js       # Pantalla de speaking
│   └── utils/                      # Utilidades y helpers
```

## 🎓 Metodología de Aprendizaje

### Para cada nivel encontrarás:

#### Vocabulario
- Palabras clave del nivel
- Traducción al español
- Pronunciación fonética
- Ejemplos de uso en contexto
- Audio de pronunciación

#### Gramática
- Explicaciones claras y concisas
- Ejemplos bilingües
- Ejercicios de selección múltiple
- Retroalimentación inmediata

#### Listening
- Audios con transcripción
- Preguntas de comprensión
- Diferentes velocidades de reproducción
- Temas contextualizados

#### Speaking
- Prompts de conversación
- Consejos de pronunciación
- Ejemplos de respuestas
- Práctica guiada

## 💡 Consejos para Maximizar tu Aprendizaje

1. **Estudia diariamente** - Mantén tu racha activa
2. **Practica en voz alta** - Mejora tu pronunciación
3. **No temas cometer errores** - Son parte del aprendizaje
4. **Aplica lo aprendido** - Usa el inglés en tu vida diaria
5. **Repasa regularmente** - La repetición es clave

## 🔄 Próximas Mejoras

- [ ] Más contenido para niveles B1, B2, C1 y C2
- [ ] Ejercicios de writing con corrección
- [ ] Modo offline completo
- [ ] Estadísticas detalladas de progreso
- [ ] Logros y certificaciones por nivel
- [ ] Comunidad de aprendizaje
- [ ] Contenido multimedia adicional (videos, imágenes)

## 📝 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

## 👨‍💻 Contribuciones

¡Las contribuciones son bienvenidas! Si deseas agregar más contenido, mejorar la funcionalidad o corregir errores, no dudes en hacerlo.

## 📞 Soporte

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

**¡Comienza tu viaje de aprendizaje de inglés hoy mismo!** 🚀📚

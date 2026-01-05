
import { Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "El Valle de las Variables",
    icon: "🏜️",
    lessons: [
      {
        id: "1-1",
        title: "El Pergamino del Nombre",
        narrative: "¡Bienvenido al Valle de las Variables! Para entrar al bosque encantado, primero debes presentarte ante el Guardián de Datos.",
        npcDialog: "¡Hola, joven aprendiz! Crea una variable llamada 'nombre' y asígnale tu nombre entre comillas.",
        starterCode: "# Escribe tu nombre aquí\nnombre = ",
        goalDescription: "Crea una variable 'nombre' que sea un texto (string).",
        validationSnippet: "isinstance(nombre, str) and len(nombre) > 0",
        hint: "Recuerda usar comillas, por ejemplo: nombre = \"Alex\""
      },
      {
        id: "1-2",
        title: "La Energía del Orbe",
        narrative: "Has encontrado un Orbe de Energía. Al principio brilla con mucha fuerza, pero necesita ser regulado para no explotar.",
        npcDialog: "El orbe tiene energía 100. Cambia el valor de la variable 'energia' a 50 para que sea seguro.",
        starterCode: "energia = 100\n# Cambia el valor de energia abajo\n",
        goalDescription: "Cambia el valor de 'energia' a exactamente 50.",
        validationSnippet: "energia == 50",
        hint: "Simplemente escribe: energia = 50"
      },
      {
        id: "1-3",
        title: "El Eco de la Montaña",
        narrative: "Llegas a la Montaña del Eco. Todo lo que digas aquí será escuchado en todo el valle.",
        npcDialog: "Usa la función print() para enviar un mensaje al valle. ¡Haz que el valle diga 'Hola Mundo'!",
        starterCode: "# Usa print para saludar\n",
        goalDescription: "Usa print(\"Hola Mundo\") para mostrar el mensaje en la consola.",
        validationSnippet: "True",
        validationType: 'stdout',
        expectedOutput: "hola mundo",
        hint: "Escribe: print(\"Hola Mundo\")"
      }
    ]
  },
  {
    id: 2,
    name: "El Bosque de las Decisiones",
    icon: "🌲",
    badgeName: "Guardián de Decisiones",
    lessons: [
      {
        id: "2-1",
        title: "Caminos Binarios",
        narrative: "El Bosque está lleno de caminos inteligentes. Solo las decisiones correctas permiten avanzar.",
        npcDialog: "Si la energía es mayor a 10, la puerta se abrirá. Completa el código con un 'if'.",
        starterCode: "energia = 15\n\nif energia > 10:\n    # Imprime 'Puerta abierta' aquí\n    ",
        goalDescription: "Usa un 'if' para imprimir 'Puerta abierta' cuando la energía sea mayor a 10.",
        validationSnippet: "'if' in _user_code",
        validationType: 'stdout',
        expectedOutput: "puerta abierta",
        hint: "Debes escribir: print(\"Puerta abierta\") con sangría (espacios)."
      },
      {
        id: "2-2",
        title: "Dos Resultados Posibles",
        narrative: "A veces un camino está cerrado, pero hay otro plan. El 'else' es tu plan B.",
        npcDialog: "Si la energía es 10 o más, abre la puerta. Si no, imprime 'Puerta cerrada'.",
        starterCode: "energia = 5\n\nif energia >= 10:\n    print(\"Puerta abierta\")\nelse:\n    # Escribe el plan B aquí\n    ",
        goalDescription: "Completa el bloque 'else' para imprimir 'Puerta cerrada'.",
        validationSnippet: "'else' in _user_code",
        validationType: 'stdout',
        expectedOutput: "puerta cerrada",
        hint: "Escribe: print(\"Puerta cerrada\") dentro del bloque else."
      },
      {
        id: "2-3",
        title: "Decisiones Múltiples",
        narrative: "¡El orbe cambia de color! Necesitamos detectar tres estados distintos usando 'elif'.",
        npcDialog: "Si energía es menor a 10 imprime 'Débil', si es menor a 20 'Estable', si no 'Fuerte'.",
        starterCode: "energia = 15\n\nif energia < 10:\n    print(\"Débil\")\nelif energia < 20:\n    # Escribe aquí\n    \nelse:\n    print(\"Fuerte\")",
        goalDescription: "Usa elif para detectar el estado 'Estable'.",
        validationSnippet: "'elif' in _user_code",
        validationType: 'stdout',
        expectedOutput: "estable",
        hint: "Escribe: print(\"Estable\") debajo del elif."
      },
      {
        id: "2-4",
        title: "Condiciones Lógicas",
        narrative: "Las cerraduras mágicas usan comparadores como == para verificar identidades exactas.",
        npcDialog: "Solo el 'nivel' 2 tiene acceso. Completa la comparación usando el signo igual doble.",
        starterCode: "nivel = 2\n\n# Compara si nivel es igual a 2\nif nivel == 2:\n    ",
        goalDescription: "Imprime 'Acceso permitido' si el nivel es igual a 2.",
        validationSnippet: "'==' in _user_code",
        validationType: 'stdout',
        expectedOutput: "acceso permitido",
        hint: "Usa: print(\"Acceso permitido\")"
      },
      {
        id: "2-5",
        title: "Decidir con Variables",
        narrative: "Los magos expertos combinan energía y objetos. El operador 'and' une dos condiciones.",
        npcDialog: "Si tienes energía > 10 Y tienes la llave (True), la puerta secreta se abrirá.",
        starterCode: "energia = 18\nllave = True\n\nif energia > 10 and llave:\n    # Abre la puerta secreta\n    ",
        goalDescription: "Imprime 'Puerta secreta abierta' usando la lógica combinada.",
        validationSnippet: "'and' in _user_code",
        validationType: 'stdout',
        expectedOutput: "puerta secreta abierta",
        hint: "Escribe: print(\"Puerta secreta abierta\")"
      },
      {
        id: "2-6",
        title: "Reto Final: Salir del Bosque",
        narrative: "Has llegado al final del Bosque de las Decisiones. Para salir, debes programar tu propia lógica de escape.",
        npcDialog: "Si energía es 10 o más, imprime 'Has salido del bosque'. Si no, 'Te falta energía'.",
        starterCode: "energia = 12\n\n# Escribe toda la lógica if/else aquí\n",
        goalDescription: "Crea una estructura if/else completa para decidir si sales del bosque.",
        validationSnippet: "'if' in _user_code and 'else' in _user_code",
        validationType: 'stdout',
        expectedOutput: "has salido del bosque",
        hint: "Usa: if energia >= 10: print(\"Has salido del bosque\") else: print(\"Te falta energía\")"
      }
    ]
  }
];

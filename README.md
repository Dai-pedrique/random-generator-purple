# 🎲 Generador Aleatorio 3 en 1

Aplicación web que combina tres generadores en uno: colores, frases motivacionales y números de la suerte.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Descripción

Generador aleatorio multifuncional con diseño moderno en tonos morados. Tres herramientas útiles en una sola aplicación.

## ✨ Características

### 🎨 Generador de Colores
- Genera colores aleatorios
- Muestra código HEX
- Muestra código RGB
- Copia al portapapeles con un click
- Visualización en tiempo real

### 💭 Generador de Frases
- 50+ frases motivacionales
- Citas de personajes inspiradores
- Perfectas para redes sociales
- Copia frase + autor fácilmente

### 🎲 Generador de Números
- Números aleatorios personalizables
- Define mínimo y máximo
- Elige cantidad (1-10 números)
- Números únicos sin repetir
- Ordenados automáticamente

### Características técnicas:
- 💜 **Diseño morado elegante** - Consistente con la marca
- 📱 **100% Responsive** - Funciona en cualquier dispositivo
- ⌨️ **Atajos de teclado** - Espacio para generar, Ctrl+C para copiar
- ✨ **Animaciones fluidas** - Transiciones suaves
- 📋 **Copiar al portapapeles** - Un click para copiar
- 🎭 **3 modos independientes** - Cambia entre herramientas fácilmente

## 🎮 Cómo usar

### Generador de Colores:
1. Click en "Colores" en el menú superior
2. Click en "Generar Color"
3. Copia el código HEX o RGB

### Generador de Frases:
1. Click en "Frases" en el menú superior
2. Click en "Generar Frase"
3. Disfruta de la motivación
4. Copia para compartir

### Generador de Números:
1. Click en "Números" en el menú superior
2. Ajusta mínimo, máximo y cantidad
3. Click en "Generar Números"
4. Obtén tus números de la suerte

### Atajos de teclado ⌨️:
- **Espacio** - Generar en el modo actual
- **Ctrl/Cmd + C** - Copiar resultado

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño con animaciones y gradientes
- **JavaScript ES6+** - Lógica con arrays y manipulación del DOM

## 📁 Estructura del Proyecto

```
random-generator-purple/
├── index.html          # Estructura HTML
├── styles.css          # Estilos con tema morado
├── script.js           # Lógica de los generadores
└── README.md           # Documentación
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Morado Primario | `#7c3aed` | Botones y acentos |
| Morado Secundario | `#a78bfa` | Gradientes |
| Morado Oscuro | `#5b21b6` | Fondos |
| Morado Claro | `#c4b5fd` | Textos |
| Morado Accent | `#d8b4fe` | Detalles |

## 💻 Instalación

1. **Clona o descarga** este repositorio
2. Abre `index.html` en tu navegador
3. ¡Empieza a generar!

No requiere instalación ni configuración.

## 🎯 Código Destacado

### Generación de colores aleatorios:
```javascript
function generateColor() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    // Convertir a RGB
    const rgb = hexToRgb(randomColor);
    return { hex: randomColor, rgb };
}
```

### Generación de números únicos:
```javascript
function generateNumbers() {
    const numbers = [];
    while (numbers.length < count) {
        const num = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    return numbers.sort((a, b) => a - b);
}
```

### Base de datos de frases:
- 50+ frases motivacionales
- De emprendedores, filósofos, deportistas
- Perfectas para inspiración diaria

## 📱 Responsive Design

Optimizado para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🌐 Casos de Uso

### Para diseñadores:
- Generar paletas de colores
- Encontrar combinaciones inesperadas
- Obtener códigos rápidamente

### Para desarrolladores:
- Colores para prototipos
- Variables CSS aleatorias
- Testing de interfaces

### Para creadores de contenido:
- Frases para redes sociales
- Motivación diaria
- Contenido inspirador

### Para todos:
- Números de lotería
- Decisiones aleatorias
- Diversión con colores

## 🚀 Mejoras Futuras

Ideas para expandir:

- [ ] Generador de nombres
- [ ] Generador de contraseñas
- [ ] Historial de generaciones
- [ ] Favoritos guardados
- [ ] Compartir en redes sociales
- [ ] Más estilos de frases (humor, técnicas, etc.)
- [ ] Generador de degradados
- [ ] Exportar paletas de colores
- [ ] API para integración

## 🐛 Solución de Problemas

**El botón copiar no funciona:**
- Tu navegador debe soportar Clipboard API
- Prueba con Chrome, Firefox o Edge modernos

**Los números no se generan:**
- Verifica que el mínimo sea menor que el máximo
- La cantidad debe ser menor al rango disponible

**Las frases no aparecen:**
- Verifica que script.js esté correctamente vinculado
- Revisa la consola (F12) para errores

## 📊 Estadísticas

- **50+ frases motivacionales**
- **16+ millones de colores posibles**
- **Números del 0 al 9999**
- **3 herramientas en 1**
- **0 dependencias externas**

## 💡 Detalles Técnicos

### Generador de Colores:
- Genera valores hexadecimales aleatorios
- Conversión automática a RGB
- Formato padStart para códigos de 6 dígitos

### Generador de Frases:
- Array de 50 objetos {text, author}
- Selección aleatoria sin repetir consecutivos
- Animación de fade al cambiar

### Generador de Números:
- Validación de rangos
- Números únicos (sin duplicados)
- Ordenamiento automático
- Límite de 10 números máximo

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 👤 Autor

**Dai Pedrique**

- GitHub: [@Dai-Pedrique](https://github.com/Dai-Pedrique)
- Email: dai308pro@gmail.com

## 🤝 Contribuciones

¿Ideas para mejorar?

1. Abre un Issue
2. Sugiere nuevas frases
3. Propón nuevos generadores
4. Haz un Pull Request

## 💜 Agradecimientos

Inspirado por la necesidad de herramientas simples pero útiles para el día a día.

---

**¡Genera, inspira y diviértete! 🎲💜**

*Proyecto #4 del portfolio de Dai Pedrique*

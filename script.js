// ===== MODO ACTUAL =====
let currentMode = 'color';
let currentColor = '#7c3aed';
let currentQuote = { text: '', author: '' };
let currentNumbers = [];

// ===== BASE DE DATOS DE FRASES =====
const quotes = [
    { text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", author: "Robert Collier" },
    { text: "La única forma de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" },
    { text: "No cuentes los días, haz que los días cuenten.", author: "Muhammad Ali" },
    { text: "El futuro pertenece a quienes creen en la belleza de sus sueños.", author: "Eleanor Roosevelt" },
    { text: "La motivación es lo que te pone en marcha, el hábito es lo que hace que sigas.", author: "Jim Ryun" },
    { text: "No esperes. Nunca habrá un momento perfecto.", author: "Napoleon Hill" },
    { text: "Tu tiempo es limitado, no lo malgastes viviendo la vida de alguien más.", author: "Steve Jobs" },
    { text: "Cree que puedes y ya estás a medio camino.", author: "Theodore Roosevelt" },
    { text: "Todo lo que puedas imaginar es real.", author: "Pablo Picasso" },
    { text: "La creatividad es la inteligencia divirtiéndose.", author: "Albert Einstein" },
    { text: "El código es poesía.", author: "Automattic" },
    { text: "Primero, resuelve el problema. Luego, escribe el código.", author: "John Johnson" },
    { text: "La mejor manera de predecir el futuro es crearlo.", author: "Peter Drucker" },
    { text: "Los grandes logros requieren grandes ambiciones.", author: "Heráclito" },
    { text: "El fracaso es simplemente la oportunidad de comenzar de nuevo de forma más inteligente.", author: "Henry Ford" },
    { text: "No temas ir despacio, teme solo detenerte.", author: "Proverbio chino" },
    { text: "La acción es la clave fundamental de todo éxito.", author: "Pablo Picasso" },
    { text: "Aprende como si fueras a vivir para siempre.", author: "Mahatma Gandhi" },
    { text: "El conocimiento habla, pero la sabiduría escucha.", author: "Jimi Hendrix" },
    { text: "No hay secretos para el éxito. Es el resultado de la preparación, trabajo duro y aprender del fracaso.", author: "Colin Powell" },
    { text: "La única manera de aprender a programar es escribiendo código.", author: "Dennis Ritchie" },
    { text: "El código nunca miente, los comentarios a veces sí.", author: "Ron Jeffries" },
    { text: "Hazlo simple, pero significativo.", author: "Don Draper" },
    { text: "La perfección se alcanza no cuando no hay nada más que agregar, sino cuando no hay nada más que quitar.", author: "Antoine de Saint-Exupéry" },
    { text: "Cualquier tonto puede escribir código que una computadora pueda entender. Los buenos programadores escriben código que los humanos pueden entender.", author: "Martin Fowler" },
    { text: "La práctica no hace la perfección. La práctica perfecta hace la perfección.", author: "Vince Lombardi" },
    { text: "El camino de mil millas comienza con un solo paso.", author: "Lao Tzu" },
    { text: "Tu actitud, no tu aptitud, determinará tu altitud.", author: "Zig Ziglar" },
    { text: "La diferencia entre lo ordinario y lo extraordinario es ese pequeño extra.", author: "Jimmy Johnson" },
    { text: "El éxito no es definitivo, el fracaso no es fatal: lo que cuenta es el valor para continuar.", author: "Winston Churchill" },
    { text: "No importa cuán lento vayas mientras no te detengas.", author: "Confucio" },
    { text: "El mejor momento para plantar un árbol fue hace 20 años. El segundo mejor momento es ahora.", author: "Proverbio chino" },
    { text: "Haz de cada día tu obra maestra.", author: "John Wooden" },
    { text: "La única forma de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" },
    { text: "No te preocupes por los fallos, preocúpate por las oportunidades que pierdes cuando ni siquiera lo intentas.", author: "Jack Canfield" },
    { text: "El éxito generalmente llega a quienes están demasiado ocupados buscándolo.", author: "Henry David Thoreau" },
    { text: "No dejes que el miedo a perder sea mayor que la emoción de ganar.", author: "Robert Kiyosaki" },
    { text: "Los límites solo existen en tu mente.", author: "Anónimo" },
    { text: "Sueña en grande, empieza pequeño, actúa ahora.", author: "Robin Sharma" },
    { text: "El único modo de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" },
    { text: "La inspiración existe, pero tiene que encontrarte trabajando.", author: "Pablo Picasso" },
    { text: "No cuentes los días, haz que los días cuenten.", author: "Muhammad Ali" },
    { text: "Si puedes soñarlo, puedes hacerlo.", author: "Walt Disney" },
    { text: "El progreso es imposible sin cambio.", author: "George Bernard Shaw" },
    { text: "La disciplina es el puente entre metas y logros.", author: "Jim Rohn" },
    { text: "Haz hoy lo que otros no quieren, haz mañana lo que otros no pueden.", author: "Jerry Rice" },
    { text: "La mejor preparación para mañana es hacer tu mejor esfuerzo hoy.", author: "H. Jackson Brown Jr." },
    { text: "Enfócate en ser productivo en lugar de estar ocupado.", author: "Tim Ferriss" },
    { text: "El talento gana juegos, pero el trabajo en equipo y la inteligencia ganan campeonatos.", author: "Michael Jordan" },
    { text: "No busques los errores, busca las soluciones.", author: "Henry Ford" }
];

// ===== ELEMENTOS DEL DOM =====
const modeBtns = document.querySelectorAll('.mode-btn');
const colorMode = document.getElementById('colorMode');
const quoteMode = document.getElementById('quoteMode');
const numberMode = document.getElementById('numberMode');

// ===== CAMBIAR MODO =====
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Actualizar botones
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Actualizar modo actual
        currentMode = btn.dataset.mode;
        
        // Mostrar sección correspondiente
        [colorMode, quoteMode, numberMode].forEach(m => m.classList.remove('active'));
        
        if (currentMode === 'color') {
            colorMode.classList.add('active');
        } else if (currentMode === 'quote') {
            quoteMode.classList.add('active');
        } else if (currentMode === 'number') {
            numberMode.classList.add('active');
        }
        
        // Animación
        document.querySelector('.generator-app').classList.add('generating');
        setTimeout(() => {
            document.querySelector('.generator-app').classList.remove('generating');
        }, 500);
    });
});

// ===== GENERADOR DE COLORES =====
function generateColor() {
    // Generar color aleatorio
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    currentColor = randomColor;
    
    // Actualizar display
    const colorBox = document.getElementById('colorBox');
    const colorHex = document.getElementById('colorHex');
    const colorRgb = document.getElementById('colorRgb');
    
    colorBox.style.background = randomColor;
    colorHex.textContent = randomColor.toUpperCase();
    
    // Convertir a RGB
    const rgb = hexToRgb(randomColor);
    colorRgb.textContent = `RGB(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    
    // Animación
    colorBox.style.animation = 'none';
    setTimeout(() => {
        colorBox.style.animation = 'colorPulse 2s ease-in-out infinite';
    }, 10);
    
    // Feedback
    showNotification('Nuevo color generado 🎨', 'success');
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function copyColor() {
    navigator.clipboard.writeText(currentColor).then(() => {
        showNotification('Color copiado al portapapeles ✓', 'success');
    }).catch(() => {
        showNotification('Error al copiar', 'error');
    });
}

// ===== GENERADOR DE FRASES =====
function generateQuote() {
    // Seleccionar frase aleatoria
    const randomIndex = Math.floor(Math.random() * quotes.length);
    currentQuote = quotes[randomIndex];
    
    // Actualizar display con animación
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${currentQuote.text}"`;
        quoteAuthor.textContent = `- ${currentQuote.author}`;
        
        quoteText.style.transition = 'opacity 0.5s ease';
        quoteAuthor.style.transition = 'opacity 0.5s ease';
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 200);
    
    // Feedback
    showNotification('Nueva frase generada 💭', 'success');
}

function copyQuote() {
    const fullQuote = `"${currentQuote.text}" - ${currentQuote.author}`;
    navigator.clipboard.writeText(fullQuote).then(() => {
        showNotification('Frase copiada al portapapeles ✓', 'success');
    }).catch(() => {
        showNotification('Error al copiar', 'error');
    });
}

// ===== GENERADOR DE NÚMEROS =====
function generateNumbers() {
    const min = parseInt(document.getElementById('minNumber').value);
    const max = parseInt(document.getElementById('maxNumber').value);
    const count = parseInt(document.getElementById('countNumber').value);
    
    // Validaciones
    if (min >= max) {
        showNotification('El mínimo debe ser menor que el máximo', 'error');
        return;
    }
    
    if (count < 1 || count > 10) {
        showNotification('La cantidad debe estar entre 1 y 10', 'error');
        return;
    }
    
    if ((max - min + 1) < count) {
        showNotification('Rango muy pequeño para la cantidad solicitada', 'error');
        return;
    }
    
    // Generar números únicos
    currentNumbers = [];
    while (currentNumbers.length < count) {
        const num = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!currentNumbers.includes(num)) {
            currentNumbers.push(num);
        }
    }
    
    // Ordenar
    currentNumbers.sort((a, b) => a - b);
    
    // Actualizar display
    const numbersGrid = document.getElementById('numbersGrid');
    numbersGrid.innerHTML = '';
    
    currentNumbers.forEach((num, index) => {
        const numberItem = document.createElement('div');
        numberItem.className = 'number-item';
        numberItem.textContent = num;
        numberItem.style.animationDelay = `${index * 0.1}s`;
        numbersGrid.appendChild(numberItem);
    });
    
    // Feedback
    showNotification('Números generados 🎲', 'success');
}

function copyNumbers() {
    const numbersText = currentNumbers.join(', ');
    navigator.clipboard.writeText(numbersText).then(() => {
        showNotification('Números copiados al portapapeles ✓', 'success');
    }).catch(() => {
        showNotification('Error al copiar', 'error');
    });
}

// ===== NOTIFICACIONES =====
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2500);
}

// ===== ANIMACIONES CSS DINÁMICAS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== ATAJOS DE TECLADO =====
document.addEventListener('keydown', (e) => {
    // Espacio para generar
    if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        if (currentMode === 'color') {
            generateColor();
        } else if (currentMode === 'quote') {
            generateQuote();
        } else if (currentMode === 'number') {
            generateNumbers();
        }
    }
    
    // C para copiar
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        if (currentMode === 'color') {
            copyColor();
        } else if (currentMode === 'quote') {
            copyQuote();
        } else if (currentMode === 'number') {
            copyNumbers();
        }
    }
});

// ===== INICIALIZACIÓN =====
window.addEventListener('load', () => {
    generateColor();
    console.log('%c🎲 Generador Aleatorio 3 en 1 💜', 'color: #a78bfa; font-size: 20px; font-weight: bold;');
    console.log('%cDesarrollado por Dai Pedrique', 'color: #c4b5fd; font-size: 14px;');
    console.log('%c✨ Modos disponibles:', 'color: #7c3aed; font-size: 12px; font-weight: bold;');
    console.log('• Colores: Genera colores aleatorios con HEX y RGB');
    console.log('• Frases: 50+ frases motivacionales');
    console.log('• Números: Generador personalizable');
    console.log('');
    console.log('Atajos de teclado:');
    console.log('• Espacio: Generar');
    console.log('• Ctrl/Cmd + C: Copiar');
});

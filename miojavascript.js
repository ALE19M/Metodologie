// --- LOGICA ROTAZIONE LIBRO (IL TUO CODICE) ---
const book = document.getElementById('book');
const scene = document.getElementById('scene');

let isDragging = false;
let previousMouseX = 0;
let previousMouseY = 0;

// Angoli iniziali
let currentRotationX = -15;
let currentRotationY = -20;

// Mouse Events
document.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMouseX = e.clientX;
    previousMouseY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - previousMouseX;
    const deltaY = e.clientY - previousMouseY;

    currentRotationY += deltaX * 0.5;
    currentRotationX -= deltaY * 0.5;

    book.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;

    previousMouseX = e.clientX;
    previousMouseY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Touch Events (Smartphone)
document.addEventListener('touchstart', (e) => {
    isDragging = true;
    previousMouseX = e.touches[0].clientX;
    previousMouseY = e.touches[0].clientY;
});

document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - previousMouseX;
    const deltaY = e.touches[0].clientY - previousMouseY;
    currentRotationY += deltaX * 0.5;
    currentRotationX -= deltaY * 0.5;
    book.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
    previousMouseX = e.touches[0].clientX;
    previousMouseY = e.touches[0].clientY;
});

document.addEventListener('touchend', () => isDragging = false);


// --- LOGICA ANIMAZIONI ALLO SCROLL (AGGIUNTA) ---
// Questa funzione osserva quando le sezioni entrano nella visuale del browser
const observerOptions = {
    threshold: 0.15 // La sezione "si attiva" quando è visibile al 15%
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Aggiunge la classe CSS 'visible' per far partire l'animazione
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Seleziona tutte le sezioni che devono apparire con l'animazione
document.querySelectorAll('.reveal-section').forEach(section => {
    observer.observe(section);
});
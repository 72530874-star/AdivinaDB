// Tomar elementos del HTML
const nombre = document.querySelector("#nombre");
const btnComenzar = document.querySelector("#comenzar");

// 🎵 Sonido de clic
const sonidoClick = new Audio("audio/click.mp3");
sonidoClick.volume = 0.8;

// 🎵 Música de fondo
const musicaFondo = new Audio("audio/fondo.mp3");
musicaFondo.loop = true;
musicaFondo.volume = 0.3;

// Intentar reproducir automáticamente
window.addEventListener("load", () => {
    const playPromise = musicaFondo.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Si el navegador bloquea autoplay, reproducir tras clic
            document.body.addEventListener("click", () => {
                musicaFondo.play();
            }, { once: true });
        });
    }
});

// 🎮 Evento del botón "Comenzar"
btnComenzar.addEventListener("click", () => {
    const nombreJugador = nombre.value.trim();

    if (nombreJugador === "") {
        alert("⚠️ Por favor, ingresa tu nombre antes de comenzar.");
        nombre.focus();
        return;
    }

    // Reproducir sonido de clic
    sonidoClick.currentTime = 0;
    sonidoClick.play();

    // Guardar datos del jugador
    localStorage.setItem("nombre", nombreJugador);
    localStorage.setItem("puntaje-total", 0);
    localStorage.removeItem("categorias-jugadas");

    // Esperar medio segundo para escuchar el clic y redirigir
    setTimeout(() => {
        location.href = "menu.html";
    }, 500);
});

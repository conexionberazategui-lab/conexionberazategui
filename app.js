// Inicializamos el reproductor en modo cine puro (sin controles nativos)
const player = videojs('videoPlayer', {
    controls: false,
    autoplay: true,
    preload: 'auto',
    fluid: true
});

let currentUrl = "https://lbgo.bozztv.com/ssh101/ssh101/conexionbera/playlist.m3u8";
let hideTimeout;

function prepararVideo(url) {
    player.src({ type: 'application/x-mpegURL', src: url });
    
    player.play().catch(error => {
        console.log("Error de reproducción. Reconectando en 5 segundos...");
        setTimeout(() => prepararVideo(currentUrl), 5000);
    });
}

// Lógica estricta de visibilidad temporizada (Equivalente a GONE / VISIBLE de Android)
function mostrarBotonesTemporales() {
    const layout = document.getElementById('layoutBotones');
    
    // Mostramos el contenedor inmediatamente
    layout.style.display = 'flex'; 
    
    // Limpiamos el temporizador anterior para evitar que se pisen
    clearTimeout(hideTimeout);
    
    // Programamos el ocultado absoluto para dentro de 5 segundos
    hideTimeout = setTimeout(() => {
        layout.style.display = 'none'; 
    }, 5000); 
}

// Configuración de eventos al cargar la aplicación
document.addEventListener("DOMContentLoaded", () => {
    prepararVideo(currentUrl);
    mostrarBotonesTemporales();

    // Detectar interacciones del usuario en cualquier parte de la pantalla
    document.body.addEventListener('click', mostrarBotonesTemporales);
    document.body.addEventListener('mousemove', mostrarBotonesTemporales);
    document.body.addEventListener('keydown', mostrarBotonesTemporales);

    // Configuración del botón Servidor 1
    document.getElementById('btnServidor1').addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que el clic se propague al fondo
        currentUrl = "https://lbgo.bozztv.com/ssh101/ssh101/conexionbera/playlist.m3u8";
        prepararVideo(currentUrl);
        mostrarBotonesTemporales();
    });

    // Configuración del botón Servidor 2
    document.getElementById('btnServidor2').addEventListener('click', (e) => {
        e.stopPropagation();
        currentUrl = "https://live20.bozztv.com/akamaissh101/ssh101/conexionbera/playlist.m3u8";
        prepararVideo(currentUrl);
        mostrarBotonesTemporales();
    });
});

// Captura de errores durante la transmisión activa
player.on('error', () => {
    console.log("Se cortó la transmisión. Intentando reconectar en 5 segundos...");
    setTimeout(() => prepararVideo(currentUrl), 5000);
});
/* 
================================================================================
  PROYECTO: PetCare - Arquitectura MVC Modular (Curso 26/27)
  AUTOR/A: Profesora Ramos
  ARCHIVO: js/Controlador/AppController.js
  
  DESCRIPCIÓN Y PROPÓSITO (EL CONTROLADOR / DIRECTOR DE ORQUESTA):
  Este archivo funciona como el CONTROLADOR de la arquitectura. Su misión es 
  coordinar el flujo de la aplicación: arranca mostrando la Splash Screen y, 
  tras unos segundos, la sustituye por la Pantalla Principal (MainScreen) 
  pasándole un dato dinámico para personalizar su contenido.
================================================================================
*/

// --- IMPORTACIÓN DE LOS MÓDULOS DE VISTAS ---
import { SplashScreen } from '../Vista/SplashScreen.js';
import { MainScreen } from '../Vista/MainScreen.js';
import { ThirdScreen } from '../Vista/ThirdScreen.js';

// --- INSTANCIAS DE LAS VISTAS ---
const splashView = new SplashScreen();
const mainView = new MainScreen();
const confView = new ThirdScreen();

// Contenedor raíz donde se inyectará todo el HTML (definido en el index.html)
const appContainer = document.getElementById('app');

// Función para cargar la Pantalla Principal
function cargarMainScreen() {
    appContainer.innerHTML = mainView.render();

    // CAPTURAMOS EL ENLACE DE NAVEGACIÓN HACIA LA TERCERA PANTALLA
    const enlaceTercera = document.getElementById('linkThirdScreen');
    if (enlaceTercera) {
        enlaceTercera.addEventListener('click', (evento) => {
            evento.preventDefault(); // Evita que se comporte como un enlace web tradicional
            cargarThirdScreen();     // Llamamos a la función que muestra la 3ª pantalla
        });
    }
    else{
        console.log("No se encuentra el elemento con el id linkThirdScreen");
    }
}

// Función para cargar la Tercera Pantalla (Configuración)
function cargarThirdScreen() {
    appContainer.innerHTML = confView.render();

    // Si en la ThirdScreen pones un botón o enlace para volver con id="linkBackMain":
    const enlaceVolver = document.getElementById('linkBackMain');
    if (enlaceVolver) {
        enlaceVolver.addEventListener('click', (evento) => {
            evento.preventDefault();
            cargarMainScreen(); // Volvemos al Dashboard principal
        });
    }

    else{
        console.log("No se encuentra el elemento con el id linkBackMain");
    }
}

/**
 * Función principal de arranque (punto de entrada).
 */
function iniciarApp() {
    // 1. Muestra la Splash Screen llamando al método render() de su módulo
    appContainer.innerHTML = splashView.render();

    // 2. Tras 3 segundos, salta a la Pantalla Principal (Main Screen)
    setTimeout(() => {
        // Dato que se va a pasar a la vista MainScreen
        //const datoVariable = 124;
        
        // Renderizamos usando el módulo de la pantalla principal y le pasamos el dato directo
        //appContainer.innerHTML = mainView.render();
        cargarMainScreen();
    }, 3000);
}

// Ejecución automática al arrancar la aplicación
iniciarApp();
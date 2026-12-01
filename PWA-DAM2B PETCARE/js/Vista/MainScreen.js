/* 
================================================================================
  PROYECTO: PetCare - Arquitectura MVC Modular
  ARCHIVO: js/views/MainScreen.js
  
  OS REPITO EL FUNCIONAMIENTO, YA NO LO PONDREMOS MAS:
  ¿CÓMO FUNCIONAN LAS VISTAS EN NUESTRA PWA? (El molde de las pantallas)
  En nuestra arquitectura, cada pantalla de la aplicación es una Clase de JavaScript 
  estándar (sintaxis oficial de ECMAScript / ES6). Funciona como una pequeña "fábrica" 
  cuyo único trabajo es empaquetar y entregar el diseño visual en formato HTML. 
  
  IMPORTANTE: TODAS NUESTRAS PANTALLAS VAN A ESTAR DEFINIDAS EN ESTA CARPETA Y DE ESTA MISMA MANERA, 
  PARA QUE EL CONTROLADOR PRINCIPAL PUEDA CARGARLAS Y MOSTRARLAS EN EL CONTENEDOR RAÍZ 
  (<div id="app"></div>) DEL index.html. EL CÓDIGO HTML QUE INCORPOREN SERÁ INYECTADO EN EL DOM DE LA PWA, 
  PERO NO SE MOSTRARÁ HASTA QUE EL CONTROLADOR PRINCIPAL LO DECIDA.

  COMO SE LLEGA A ESTA PANTALLA MAIN SCREEN? FLUJO DE NAVEGACIÓN:
  A esta pantalla (MainScreen) se llega de forma automática a partir de la SplashScreen 
  tras transcurrir un número determinado de segundos (N segundos) gestionados por el controlador.

  Para que todas nuestras pantallas hablen el mismo idioma y funcionen igual, 
  utilizamos siempre la misma estructura básica:
  1. 'class NombrePantalla': Creamos una clase (un molde) para la pantalla.
  2. 'render()': Es el método (función de dentro) que se encarga de fabricar el HTML.
  3. 'return' y las comillas invertidas (`` ` ``): Devuelven ese bloque de HTML 
     en formato de texto plano multilínea para que el Controlador pueda recogerlo 
     y pegarlo dentro del contenedor raíz (<div id="app"></div>) del index.html.

  
  IMPORTANTE EN ESTA PANTALLA TENEMOS DATOS DINAMICOS:
  ¿CÓMO FUNCIONAN LOS DATOS DINÁMICOS (${datoCalculado})?
  Gracias a las comillas invertidas, podemos meter variables de JavaScript directamente 
  dentro del HTML usando la sintaxis ${variable}. El Controlador le pasará este valor 
  calculado a la vista para que aparezca en pantalla de forma dinámica.

PASARE A LAMARLA DASHBOARD: En el mundo del desarrollo web y de aplicaciones, se le suele llamar Dashboard (o panel de control) a la pantalla principal a la que accede el usuario una vez que ha superado el proceso de carga o de inicio de sesión (la Splash Screen o la pantalla de login).

Mientras que la Splash Screen es una pantalla temporal de bienvenida (de tránsito), el Dashboard es el "centro de operaciones" o la pantalla principal de contenido donde el usuario ya puede ver información útil, métricas (como el dato calculado) y empezar a interactuar con la aplicación.




================================================================================
*/

// Función para calcular los días restantes hasta el día 28/02/2027
function calcularDiasRestantes() {

    // Obtengo la fecha actual
    let fechaActual = new Date();

    // Declaro los datos de la fecha objetivo
    let diaObjetivo = 28;
    let mesObjetivo = 2;
    let añoObjetivo = 2027;

    // Formateo la fecha objetivo
    let fechaTextoObjetivo = String(diaObjetivo) + "/" +
                            String(mesObjetivo) + "/" +
                            añoObjetivo;

    // Obtengo el día, mes y año actual
    let diaActual = String(fechaActual.getDate());
    let mesActual = String(fechaActual.getMonth() + 1);
    let añoActual = fechaActual.getFullYear();

    // Formateo la fecha actual
    let fechaTextoActual = diaActual + "/" + mesActual + "/" + añoActual;

    // Declaro la fecha objetivo
    let fechaObjetivo = new Date(añoObjetivo, mesObjetivo - 1, diaObjetivo);

    // Elimino las horas, minutos y segundos de la fecha actual
    fechaActual = new Date(añoActual, fechaActual.getMonth(), Number(diaActual));

    // Calculo la diferencia en milisegundos
    let diferenciaMilisegundos = fechaObjetivo.getTime() - fechaActual.getTime();

    // Calculo los días restantes
    let diasRestantes = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));

    // Devuelvo el resultado de la función
    return diasRestantes;
}

export class MainScreen {
    render() {
        // Llamo a la función calcularDiasRestantes y guardo el resultado devuelto en la variable
        let diasRestantes = calcularDiasRestantes();

        return `
            <div class="main-screen">
                <header class="app-header">
                    <div>
                        <div>
                            <h1 class="app-title">Inicio&nbsp;</h1>
                        </div>
                    </div>

                    <div class="header-badge" title="Cuenta atrás hasta el 28/02/2027">
                        <span class="badge-number"> (${diasRestantes}</span>
                        <span class="badge-label">días restantes)</span>
                    </div>
                </header>

                <!-- CONTENIDO PRINCIPAL -->
                <main class="app-content">
                    <img src="./imagenes/hola.gif" alt="Gif Hola" class="hola-img">
                    <br>
                    <h2>Soy un titular: Hola, soy la Pantalla Principal</h2>
                    <p>Y aquí mostraré las partes principales de la pantalla principal.</p>
                    <br>
                    <a href="#" id="linkThirdScreen">Enlace a la página de configuración (3ª pantalla)</a>
                </main>

                <center>
                <footer class="app-footer">
                    <nav class="bottom-nav">
                        <a href="#">
                            <span>🏠</span>
                            <span>Inicio</span>
                        </a>
                        <a href="#">
                            <span>🐶</span>
                            <span>Mascotas</span>
                        </a>
                        <a href="#">
                            <span>⚙️</span>
                            <span>Ajustes</span>
                        </a>
                    </nav>
                    <p class="footer-note">PetCare PWA - Objetivo 28/02/2027</p>
                </footer>
            </div>
            </center>
        `;
    }
}
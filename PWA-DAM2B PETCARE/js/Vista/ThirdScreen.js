/*AQUÍ MOSTRARÉ LOS ELEMENTOS Y CONTENIDOS DE LA TERCERA PANTALLA*/ 

export class ThirdScreen {
    render() {
                return `
            <div class="third-screen">
                <header class="app-header">
                    <h1>PetCare - Configuración </h1>
                </header>
                <main class="app-content">
                    <img src="./imagenes/ajustes.png" alt="Icono de Ajustes" class="hola-img">
                    <br>
                    <h2>Configuración de la Aplicación</h2>
                    <p>Aquí puedes gestionar tus preferencias de usuario, notificaciones y el modo oscuro de la PWA.</p>
                    
                    <button class="btn-accion" id="btnGuardar">Guardar Cambios</button>
                    <br>
                    <a href="#" id="linkBackMain" class="btn-navegacion">Volver a la Pantalla Principal</a>
                </main>
            </div>
        // `;
    }
}
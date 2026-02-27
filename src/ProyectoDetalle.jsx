import { useParams } from "react-router-dom";

function ProyectoDetalle() {
  const { codigo } = useParams();

  return (
    <div>
      <h1>Detalle del Proyecto</h1>
      <p>Código del proyecto: {codigo}</p>

      <hr />

      <h2>Preguntas y Respuestas</h2>

      <h3>¿Qué es una SPA?</h3>
      <p>
        Una SPA (Single Page Application) es una aplicación web que carga una
        sola página en el navegador y permite navegar entre diferentes
        secciones sin recargar la página completa. Esto mejora la velocidad y
        la experiencia del usuario.
      </p>

      <h3>¿Para qué sirve BrowserRouter?</h3>
      <p>
        BrowserRouter es el componente que permite manejar la navegación en
        React usando la URL del navegador sin recargar la página. Es el
        contenedor principal que envuelve todas las rutas.
      </p>

      <h3>¿Cuál es la función de Route?</h3>
      <p>
        Route se utiliza para definir qué componente se mostrará dependiendo de
        la ruta que esté escrita en la URL. Cada Route conecta una dirección
        con un componente específico.
      </p>

      <h3>¿Qué hace useParams?</h3>
      <p>
        useParams es un hook que permite obtener los parámetros dinámicos de la
        URL. En este caso, permite capturar el valor del código en la ruta
        /proyectos/:codigo.
      </p>

      <h3>¿Cuándo usarías useNavigate?</h3>
      <p>
        useNavigate se utiliza cuando se quiere redirigir al usuario mediante
        una acción, como un botón. Por ejemplo, para enviar al usuario desde el
        Dashboard hacia la página de Servicios sin recargar la página.
      </p>
    </div>
  );
}

export default ProyectoDetalle;
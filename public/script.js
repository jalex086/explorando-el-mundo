// URL base de la API (cambiar según entorno)
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000/api' 
  : '/api';

// Cargar comentarios al iniciar la página
document.addEventListener('DOMContentLoaded', () => {
  cargarComentarios();
  
  // Manejar envío del formulario
  const formulario = document.getElementById('formulario-comentario');
  formulario.addEventListener('submit', manejarEnvio);
});

// Función para cargar comentarios desde el backend
async function cargarComentarios() {
  try {
    const response = await fetch(`${API_URL}/comentarios`);
    
    if (!response.ok) {
      throw new Error('Error al cargar comentarios');
    }
    
    const comentarios = await response.json();
    mostrarComentarios(comentarios);
    
  } catch (error) {
    console.error('Error:', error);
    mostrarMensaje('Error al cargar los comentarios', 'error');
  }
}

// Función para mostrar comentarios en el DOM
function mostrarComentarios(comentarios) {
  const listaComentarios = document.getElementById('lista-comentarios');
  
  if (comentarios.length === 0) {
    listaComentarios.innerHTML = '<p style="text-align: center; color: #999;">Aún no hay comentarios. ¡Sé el primero en compartir!</p>';
    return;
  }
  
  listaComentarios.innerHTML = comentarios.map(comentario => `
    <div class="comentario-card">
      <div class="comentario-header">
        <span class="comentario-nombre">${comentario.nombre}</span>
        <span class="comentario-fecha">${comentario.fecha}</span>
      </div>
      <div class="comentario-destino">${comentario.destino}</div>
      <div class="comentario-texto">${comentario.comentario}</div>
    </div>
  `).join('');
}

// Función para manejar el envío del formulario
async function manejarEnvio(e) {
  e.preventDefault();
  
  // Obtener valores del formulario
  const nombre = document.getElementById('nombre').value.trim();
  const destino = document.getElementById('destino').value.trim();
  const comentario = document.getElementById('comentario').value.trim();
  
  // Validación básica
  if (!nombre || !destino || !comentario) {
    mostrarMensaje('Por favor completa todos los campos', 'error');
    return;
  }
  
  // Deshabilitar botón mientras se envía
  const btnEnviar = document.querySelector('.btn-enviar');
  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando...';
  
  try {
    const response = await fetch(`${API_URL}/comentarios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, destino, comentario })
    });
    
    if (!response.ok) {
      throw new Error('Error al enviar el comentario');
    }
    
    const nuevoComentario = await response.json();
    
    // Mostrar mensaje de éxito
    mostrarMensaje('¡Gracias por compartir tu experiencia!', 'exito');
    
    // Limpiar formulario
    document.getElementById('formulario-comentario').reset();
    
    // Recargar comentarios
    cargarComentarios();
    
  } catch (error) {
    console.error('Error:', error);
    mostrarMensaje('Error al enviar el comentario. Intenta nuevamente.', 'error');
  } finally {
    // Rehabilitar botón
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Compartir Experiencia';
  }
}

// Función para mostrar mensajes al usuario
function mostrarMensaje(texto, tipo) {
  const mensajeDiv = document.getElementById('mensaje');
  mensajeDiv.textContent = texto;
  mensajeDiv.className = `mensaje ${tipo}`;
  
  // Ocultar mensaje después de 5 segundos
  setTimeout(() => {
    mensajeDiv.textContent = '';
    mensajeDiv.className = 'mensaje';
  }, 5000);
}

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Array para almacenar comentarios en memoria
let comentarios = [
  {
    id: 1,
    nombre: "María García",
    destino: "París, Francia",
    comentario: "La Torre Eiffel al atardecer es simplemente mágica. ¡Imperdible!",
    fecha: new Date().toLocaleDateString()
  },
  {
    id: 2,
    nombre: "Carlos Rodríguez",
    destino: "Cartagena, Colombia",
    comentario: "Las playas y la ciudad amurallada son espectaculares. Volveré pronto.",
    fecha: new Date().toLocaleDateString()
  }
];

// Ruta GET: Obtener todos los comentarios
app.get('/api/comentarios', (req, res) => {
  res.json(comentarios);
});

// Ruta POST: Agregar nuevo comentario
app.post('/api/comentarios', (req, res) => {
  const { nombre, destino, comentario } = req.body;
  
  // Validación básica
  if (!nombre || !destino || !comentario) {
    return res.status(400).json({ 
      error: 'Todos los campos son obligatorios' 
    });
  }
  
  // Crear nuevo comentario
  const nuevoComentario = {
    id: comentarios.length + 1,
    nombre: nombre.trim(),
    destino: destino.trim(),
    comentario: comentario.trim(),
    fecha: new Date().toLocaleDateString()
  };
  
  comentarios.push(nuevoComentario);
  res.status(201).json(nuevoComentario);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

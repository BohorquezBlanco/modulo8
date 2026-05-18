import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
// Usamos el puerto de las variables de entorno o el 3000 por defecto
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Configuramos la conexión a la base de datos usando las variables del docker-compose
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db', 
  user: process.env.DB_USER || 'usuario_node',
  password: process.env.DB_PASSWORD || 'usuario_password',
  database: process.env.DB_NAME || 'mi_base_datos',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get('/', (req, res) => {
  res.send('¡Backend conectado a la Base de Datos! Ve a /api/perfil');
});

app.get('/api/perfil', async (req, res) => {
  try {
    // 1. Hacemos la consulta a la tabla que creaste
    const [filas] = await pool.query('SELECT * FROM usuarios LIMIT 1');
    
    if (filas.length === 0) {
      return res.status(404).json({ error: "No se encontraron datos del usuario" });
    }

    const usuario = filas[0];

    // 2. Nos aseguramos de que formacion_academica sea un Array (para el .map del Frontend)
    let formacionArray = usuario.formacion_academica;
    
    // Si la base de datos lo devuelve como texto puro, lo convertimos a Array de JavaScript
    if (typeof formacionArray === 'string') {
      formacionArray = JSON.parse(formacionArray);
    }

    // 3. Enviamos el JSON estructurado exactamente como lo espera tu Frontend
    res.json({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      ciudad: usuario.ciudad,
      fotografia: usuario.fotografia,
      formacion_academica: formacionArray
    });

  } catch (error) {
    console.error("Error consultando la base de datos:", error);
    res.status(500).json({ error: 'Error interno del servidor al conectar con la BD' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en el puerto ${PORT}`);
});
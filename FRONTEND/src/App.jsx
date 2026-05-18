import { useState, useEffect } from 'react';

function App() {
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Consumimos los datos desde el contenedor del backend
    fetch('http://localhost:4000/api/perfil')
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error('No se pudo conectar al backend');
        return respuesta.json();
      })
      .then((datos) => setPerfil(datos))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div style={{ color: 'red', padding: '20px' }}>Error: {error}</div>;
  if (!perfil) return <div style={{ padding: '20px' }}>Cargando tus datos desde el backend... </div>;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <div style={{ textAlign: 'center' }}>
        <img 
          src={perfil.fotografia} 
          alt={`Foto de ${perfil.nombre}`} 
          style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover' }} 
        />
        <h1 style={{ color: '#333' }}>{perfil.nombre} {perfil.apellido}</h1>
        <p style={{ fontSize: '18px', color: '#666' }}> Ciudad: {perfil.ciudad}</p>
      </div>

      <hr style={{ margin: '20px 0' }} />

      <h2> Formación Académica</h2>
      <ul>
        {perfil.formacion_academica.map((estudio, index) => (
          <li key={index} style={{ marginBottom: '10px', fontSize: '16px' }}>
            {estudio}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
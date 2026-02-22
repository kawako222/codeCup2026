const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// --- CAPA DE DATOS SIMULADOS---
const zonasGDL = [
  { id: 1, nombre: "Estadio Akron", lat: 20.6811, lng: -103.4626, capacidad: 45000 },
  { id: 2, nombre: "Glorieta Minerva", lat: 20.6744, lng: -103.3873, capacidad: 5000 },
  { id: 3, nombre: "Paseo Chapultepec", lat: 20.6715, lng: -103.3686, capacidad: 8000 },
  { id: 4, nombre: "Centro Histórico", lat: 20.6770, lng: -103.3477, capacidad: 15000 }
];

//LÓGICA DE PREDICCIÓN 
const calcularSaturacion = (zona) => {
  const horaActual = new Date().getHours();
  let base = Math.random() * 30; // Ruido base de tráfico

  // Factor Hora Pico en GDL (8-10am y 6-8pm)
  if ((horaActual >= 8 && horaActual <= 10) || (horaActual >= 18 && horaActual <= 20)) {
    base += 40;
  }

  //Simulación para evento futuro web scrapper
  const hayEvento = Math.random() > 0.7; 
  if (hayEvento) base += 25;

  return Math.min(Math.round(base), 100); // No pasar de 100%
};

// --- RUTA API ---
app.get('/api/saturacion', (req, res) => {
  const reporte = zonasGDL.map(zona => ({
    ...zona,
    nivelSaturacion: calcularSaturacion(zona),
    ultimaActualizacion: new Date().toISOString()
  }));
  
  res.json(reporte);
});

app.listen(PORT, () => {
  console.log(` FlowCity Backend corriendo en http://localhost:${PORT}`);
});
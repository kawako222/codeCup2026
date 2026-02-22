import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';

const MapFlow = () => {
  const [zonas, setZonas] = useState([]);

  // Conexión con tu backend de Node
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/saturacion');
        const data = await response.json();
        setZonas(data);
      } catch (error) {
        console.error("Error cargando zonas:", error);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000); // Actualiza cada 5s para el efecto "Real Time"
    return () => clearInterval(interval);
  }, []);

  // Función para determinar el color según saturación
  const getColor = (nivel) => {
    if (nivel > 70) return '#ef4444'; // Rojo 
    if (nivel > 40) return '#f59e0b'; // Ámbar 
    return '#22c55e'; // Verde 
  };

  return (
    // CAMBIO 1: Forzamos la altura al 100% del viewport directo con CSS en línea
    <div className="relative" style={{ height: "100vh", width: "100vw" }}>
      
      {/* CAMBIO 2: Estilos inline directos al MapContainer y aseguramos el z-index */}
      <MapContainer 
        center={[20.6744, -103.3873]} 
        zoom={13} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {zonas.map(zona => (
          <Circle
            key={zona.id}
            center={[zona.lat, zona.lng]}
            pathOptions={{ 
              fillColor: getColor(zona.nivelSaturacion), 
              color: getColor(zona.nivelSaturacion),
              fillOpacity: 0.4, 
              weight: 2 
            }}
            radius={800} 
          >
            <Popup>
              <div className="text-black">
                <h3 className="font-bold">{zona.nombre}</h3>
                <p>Saturación: <span className="font-bold">{zona.nivelSaturacion}%</span></p>
                <p className="text-xs text-gray-500">Capacidad: {zona.capacidad} pax</p>
              </div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>

      {/* Overlay de información tipo Startup */}
      <div className="absolute top-4 right-4 z-[1000] bg-black/70 p-4 rounded-xl border border-white/20 backdrop-blur-md text-white">
        <h2 className="text-xl font-bold italic text-cyan-400">FlowCity Live</h2>
        <p className="text-xs opacity-70 italic">CodeCup 2027 GDL</p>
        <hr className="my-2 opacity-20" />
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-red-500 rounded-full"></span> Crítico (+70%)</div>
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-amber-500 rounded-full"></span> Moderado</div>
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-green-500 rounded-full"></span> Fluido</div>
        </div>
      </div>
    </div>
  );
};

export default MapFlow;
function TravelCard({ viaje, onSelect }) {
    return ( 
        <div className="">
            <img 
            src={viaje.imagen} 
            alt={viaje.destino}
            className="w-full h-50" />
            
            <h2 className="text-xl font-bold">{viaje.destino}</h2>

            <p>{viaje.descripcion}</p>

            <p>Desde ${viaje.preciosBase}</p>

            <button
            onClick={() => onSelect(viaje)}
            className="bg-blue-300 text-white px-4 py-2 rounded">
                Ver Opciones
            </button>
        
        </div>
        );
}

export default TravelCard
function SummaryPanel({ viaje, categoria, total}) {
    return (
        <div className="bg-green-150 border border-green-300">

            <h2 className="text-2xl font-bold"> resumen de compra</h2>

            <p>
                destino: {" "}
                <span>{viaje.destino}</span>
            </p>
            <p>
                categoria: {" "}
                <span>{categoria.nombre}</span>
            </p>
            <p>
                TOTAL A PAGAR: {" "}
                ${total}
            </p>
        </div>
    );
}

export default SummaryPanel
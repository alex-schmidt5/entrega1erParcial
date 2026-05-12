    function OptionCard({
    opcion,
    seleccionada,
    onSelect
    }) {
    return (
        <div
        onClick={() => onSelect(opcion)}
        className={`
            border rounded-xl p-5 cursor-pointer transition
            ${
            seleccionada
                ? "border-blue-600 bg-blue-100"
                : "border-gray-300 bg-white"
            }
        `}
        >
        <h3 className="text-xl font-bold mb-2">
            {opcion.nombre}
        </h3>

        <p className="mb-3">
            Incremento: {opcion.incremento}%
        </p>

        <ul className="list-disc pl-5">
            {opcion.incluye.map((item, index) => (
            <li key={index}>
                {item}
            </li>
            ))}
        </ul>
        </div>
    )
    }

    export default OptionCard
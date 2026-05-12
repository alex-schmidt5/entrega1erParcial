import { useState } from "react"

import Header from "./components/Header"
import Footer from "./components/Footer"
import TravelCard from "./components/TravelCard"
import OptionCard from "./components/OptionCard"
import SummaryPanel from "./components/SummaryPanel"

import viajesData from "./data/viajes.json"
import opcionesData from "./data/opciones.json"

function App() {

  const [viajeSeleccionado, setViajeSeleccionado] =
    useState(null)

  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState(null)

  const opcionesViaje =
    opcionesData.categorias.find(
      item =>
        item.viajeId === viajeSeleccionado?.id
    )

  const precioFinal =
    categoriaSeleccionada && viajeSeleccionado
      ? viajeSeleccionado.precioBase +
        (
          viajeSeleccionado.precioBase *
          categoriaSeleccionada.incremento
        ) / 100
      : 0

  return (
    <>
      <Header />

      <main className="p-6">

        {!viajeSeleccionado && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {viajesData.viajes.map((viaje) => (
              <TravelCard
                key={viaje.id}
                viaje={viaje}
                onSelect={(viaje) => {
                  setViajeSeleccionado(viaje)
                  setCategoriaSeleccionada(null)
                }}
              />
            ))}

          </section>
        )}

        {viajeSeleccionado && (
          <section className="flex flex-col gap-6">

            <button
              onClick={() => {
                setViajeSeleccionado(null)
                setCategoriaSeleccionada(null)
              }}
              className="bg-red-300 text-white px-4 py-2 rounded-lg w-fit"
            >
              Volver
            </button>

            <img
              src={viajeSeleccionado.imagen}
              alt={viajeSeleccionado.destino}
              className="w-full h-80 object-cover rounded-xl"
            />

            <h2 className="text-2xl font-bold">
              {viajeSeleccionado.destino}
            </h2>

            <p>
              {viajeSeleccionado.descripcion}
            </p>

            <ul className="list-disc pl-6">
              {viajeSeleccionado.itinerario.map(
                (dia, index) => (
                  <li key={index}>
                    {dia}
                  </li>
                )
              )}
            </ul>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {opcionesViaje?.opciones.map(
                (opcion) => (
                  <OptionCard
                    key={opcion.id}
                    opcion={opcion}
                    seleccionada={
                      categoriaSeleccionada?.id ===
                      opcion.id
                    }
                    onSelect={setCategoriaSeleccionada}
                  />
                )
              )}

            </section>

            {categoriaSeleccionada && (
              <SummaryPanel
                viaje={viajeSeleccionado}
                categoria={categoriaSeleccionada}
                total={precioFinal}
              />
            )}

          </section>
        )}

      </main>

      <Footer />
    </>
  )
}

export default App
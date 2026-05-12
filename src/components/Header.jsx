    import logo from "../assets/image.png"

    function Header() {
    return (
        <header className="bg-blue-200 text-blue-900 p-5 flex items-center justify-between">
            
        <img
            src={logo}
            alt="Logo"
            className="w-24 h-24 object-contain"
        />

        <h1 className="text-3xl font-bold">
            Cotizador de Paquetes Turísticos
        </h1>

        </header>
    )
    }

    export default Header
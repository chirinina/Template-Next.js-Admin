import React, { useContext, useState, useEffect } from "react";
import SidebarContext from "context/SidebarContext";
import {
  SearchIcon,
  MoonIcon,
  SunIcon,
  BellIcon,
  MenuIcon,
  OutlinePersonIcon,
  OutlineCogIcon,
  OutlineLogoutIcon,
} from "icons";
import {
  Avatar,
  Badge,
  Input,
  Dropdown,
  DropdownItem,
  WindmillContext,
} from "@roketid/windmill-react-ui";

function Header() {
  const { mode, toggleMode } = useContext(WindmillContext);
  const { toggleSidebar } = useContext(SidebarContext);

  const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Simulación de carga o scroll para efectos de sombra dinámicos
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`z-40 py-3 sticky top-0 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg"
          : "bg-white dark:bg-gray-800"
      }`}
    >
      <div className="container flex items-center justify-between h-full px-6 mx-auto">
        {/* Lado Izquierdo: Mobile Menu & Search */}
        <div className="flex items-center flex-1">
          <button
            className="p-2 mr-4 -ml-1 transition-colors rounded-lg lg:hidden hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            onClick={toggleSidebar}
            aria-label="Abrir Menú"
          >
            <MenuIcon className="w-6 h-6 text-gray-500" aria-hidden="true" />
          </button>

          {/* Search Input Modernizado */}
          <div className="relative w-full max-w-md group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <SearchIcon className="w-4 h-4 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
            </div>
            <input
              className="w-full py-2 pl-10 pr-12 text-sm text-gray-700 bg-gray-100 border-transparent rounded-xl dark:text-gray-200 dark:bg-gray-700/50 focus:bg-white dark:focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900/30 transition-all outline-none border"
              placeholder="Buscar recursos o comandos... (Ctrl + K)"
              type="text"
            />
            <div className="absolute inset-y-0 right-0 hidden items-center pr-3 lg:flex">
              <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-gray-400 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:border-gray-600">
                ⌘ K
              </kbd>
            </div>
          </div>
        </div>

        {/* Lado Derecho: Acciones de Usuario */}
        <ul className="flex items-center space-x-4">
          {/* Theme Toggler con Tooltip Simple */}
          <li>
            <button
              className="p-2 transition-all rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 focus:outline-none"
              onClick={toggleMode}
              title="Cambiar modo de color"
            >
              {mode === "dark" ? (
                <SunIcon className="w-5 h-5 transition-transform hover:rotate-45" />
              ) : (
                <MoonIcon className="w-5 h-5 transition-transform hover:-rotate-12" />
              )}
            </button>
          </li>

          {/* Notificaciones con Punto de Actividad Animado */}
          <li className="relative">
            <button
              className="p-2 transition-all rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 focus:outline-none"
              onClick={() =>
                setIsNotificationsMenuOpen(!isNotificationsMenuOpen)
              }
            >
              <BellIcon className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-gray-800 rounded-full">
                <span className="absolute inset-0 rounded-full bg-red-500 animate-ping"></span>
              </span>
            </button>

            <Dropdown
              align="right"
              isOpen={isNotificationsMenuOpen}
              onClose={() => setIsNotificationsMenuOpen(false)}
              className="mt-2 w-64 border-none shadow-xl ring-1 ring-black ring-opacity-5"
            >
              <div className="px-4 py-2 font-bold text-xs uppercase tracking-wider text-gray-400 border-b dark:border-gray-700">
                Notificaciones
              </div>
              <DropdownItem className="py-3 hover:bg-purple-50 dark:hover:bg-purple-900/20">
                <div className="flex flex-col">
                  <span className="font-medium">Nuevos mensajes</span>
                  <span className="text-xs text-gray-500">
                    Tienes 13 mensajes sin leer
                  </span>
                </div>
                <Badge type="danger" className="ml-auto">
                  13
                </Badge>
              </DropdownItem>
              <DropdownItem className="py-3 hover:bg-purple-50 dark:hover:bg-purple-900/20">
                <span className="font-medium text-sm">
                  Reporte de ventas listo
                </span>
                <Badge type="success" className="ml-auto">
                  Pro
                </Badge>
              </DropdownItem>
            </Dropdown>
          </li>

          {/* Perfil de Usuario Premium */}
          <li className="relative">
            <button
              className="flex items-center focus:outline-none group"
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            >
              <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 group-hover:scale-105 transition-transform">
                <Avatar
                  className="align-middle border-2 border-white dark:border-gray-800"
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop"
                  alt="User avatar"
                />
              </div>
            </button>

            <Dropdown
              align="right"
              isOpen={isProfileMenuOpen}
              onClose={() => setIsProfileMenuOpen(false)}
              className="mt-2 w-56 border-none shadow-2xl ring-1 ring-black ring-opacity-5 overflow-hidden"
            >
              <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50">
                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                  Alex Johnson
                </p>
                <p className="text-xs text-gray-500 mt-1 truncate">
                  alex.pro@empresa.com
                </p>
              </div>

              <div className="py-1">
                <DropdownItem
                  tag="a"
                  href="#"
                  className="flex items-center px-4 py-2.5 text-sm transition-colors hover:text-purple-600"
                >
                  <OutlinePersonIcon className="w-4 h-4 mr-3 opacity-70" />
                  <span>Mi Perfil</span>
                </DropdownItem>
                <DropdownItem
                  tag="a"
                  href="#"
                  className="flex items-center px-4 py-2.5 text-sm transition-colors hover:text-purple-600"
                >
                  <OutlineCogIcon className="w-4 h-4 mr-3 opacity-70" />
                  <span>Configuración</span>
                </DropdownItem>
              </div>

              <div className="border-t dark:border-gray-700 py-1">
                <DropdownItem
                  onClick={() => console.log("Logout")}
                  className="flex items-center px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <OutlineLogoutIcon className="w-4 h-4 mr-3" />
                  <span className="font-semibold">Cerrar Sesión</span>
                </DropdownItem>
              </div>
            </Dropdown>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;

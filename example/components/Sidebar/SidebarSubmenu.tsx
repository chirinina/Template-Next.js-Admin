import React, { useState, useContext, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { DropdownIcon, IIcon } from "icons";
import * as Icons from "icons";
import { Transition } from "@roketid/windmill-react-ui";
import { IRoute, routeIsActive } from "routes/sidebar";
import SidebarContext from "context/SidebarContext";

// Componente de Icono optimizado y tipado
function Icon({ icon, className }: { icon: string; className?: string }) {
  const IconComponent = (Icons as any)[icon];
  if (!IconComponent) return null;
  return <IconComponent className={className} aria-hidden="true" />;
}

interface ISidebarSubmenu {
  route: IRoute;
  linkClicked: () => void;
}

function SidebarSubmenu({ route, linkClicked }: ISidebarSubmenu) {
  const { pathname } = useRouter();

  // Forzamos que empiece cerrado (false) para un look más limpio al cargar
  const [isDropdownMenuOpen, setIsDropdownMenuOpen] = useState(false);

  function handleDropdownMenuClick() {
    setIsDropdownMenuOpen(!isDropdownMenuOpen);
  }

  return (
    <li className="relative px-4 py-1" key={route.name}>
      {/* Botón Principal del Menú */}
      <button
        className={`flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-xl group focus:outline-none ${
          isDropdownMenuOpen
            ? "text-purple-600 bg-purple-50/50 dark:bg-purple-900/10 dark:text-purple-400"
            : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100/50 dark:hover:bg-gray-800/50"
        }`}
        onClick={handleDropdownMenuClick}
        aria-haspopup="true"
        aria-expanded={isDropdownMenuOpen}
      >
        <span className="inline-flex items-center">
          <Icon
            className={`w-5 h-5 transition-transform duration-200 ${
              isDropdownMenuOpen
                ? "scale-110"
                : "opacity-70 group-hover:opacity-100"
            }`}
            icon={route.icon || ""}
          />
          <span className="ml-3 tracking-wide">{route.name}</span>
        </span>

        <DropdownIcon
          className={`w-3.5 h-3.5 transition-transform duration-300 ease-in-out ${
            isDropdownMenuOpen ? "rotate-180 text-purple-500" : "opacity-40"
          }`}
        />
      </button>

      {/* Submenú Desplegable */}
      <Transition
        show={isDropdownMenuOpen}
        enter="transition-[max-height,opacity] ease-in duration-300"
        enterFrom="max-h-0 opacity-0"
        enterTo="max-h-screen opacity-100"
        leave="transition-[max-height,opacity] ease-out duration-200"
        leaveFrom="max-h-screen opacity-100"
        leaveTo="max-h-0 opacity-0"
      >
        <ul
          className="relative mt-1 ml-4 space-y-1 border-l border-gray-100 dark:border-gray-800"
          aria-label="submenu"
        >
          {route.routes &&
            route.routes.map((r) => {
              const active = routeIsActive(pathname, r);
              return (
                <li key={r.name} className="relative group">
                  <Link href={r.path || ""} scroll={false}>
                    <a
                      className={`flex items-center w-full py-2 pl-6 pr-4 text-xs font-medium transition-all duration-200 rounded-r-lg ${
                        active
                          ? "text-purple-600 dark:text-purple-400 bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-900/10"
                          : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                      }`}
                      onClick={linkClicked}
                    >
                      {/* Indicador de Punto (Solo activo) */}
                      <span
                        className={`absolute left-0 w-1.5 h-1.5 rounded-full transition-all duration-300 -translate-x-1/2 ${
                          active
                            ? "bg-purple-500 scale-100 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                            : "bg-gray-300 dark:bg-gray-700 scale-0 group-hover:scale-75"
                        }`}
                      />
                      {r.name}
                    </a>
                  </Link>
                </li>
              );
            })}
        </ul>
      </Transition>
    </li>
  );
}

export default SidebarSubmenu;

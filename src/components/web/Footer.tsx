// components/Footer.tsx

import React from "react";
import Link from "next/link";
import { FaGithub, FaInstagram } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-neutral-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-8">
        {/* --- Sección Principal del Footer --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Columna 1: Logo y Descripción */}
          <div>
            <h3 className="font-bold text-xl text-white mb-4">Nexus</h3>
            <p className="text-neutral-400 text-sm">
              Soluciones de software a la medida para potenciar tu negocio.
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h4 className="font-semibold text-neutral-200 mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Servicios Clave */}
          <div>
            <h4 className="font-semibold text-neutral-200 mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li>
                <p className="text-neutral-400">Desarrollo Web</p>
              </li>
              <li>
                <p className="text-neutral-400">Apps Móviles</p>
              </li>
              <li>
                <p className="text-neutral-400">Diseño UI/UX</p>
              </li>
            </ul>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div>
            <h4 className="font-semibold text-neutral-200 mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <a
                href="https://github.com/LocalHostDiluk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* --- Barra Inferior con Copyright --- */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-neutral-400 text-sm">
            © {currentYear} Nexus. Todos los derechos reservados.
          </p>
          <p className="mt-4 md:mt-0 text-sm text-neutral-500">
            Creado con ❤️ por el equipo de Nexus.
          </p>
        </div>
      </div>
    </footer>
  );
}

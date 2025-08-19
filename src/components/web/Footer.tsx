// components/Footer.tsx

import React from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400">
          © {currentYear} Nexus. Todos los derechos reservados.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Creado con ❤️ por el equipo de Nexus.
        </p>
      </div>
    </footer>
  );
}

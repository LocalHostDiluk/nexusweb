// src/app/servicios/page.tsx

import { ServicesGrid } from "@/components/web/ServicesGrid";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { PricingTiers } from "@/components/web/PricingTiers";
import { DotBackgroundDemo } from "@/components/ui/dot-background";

export default function ServiciosPage() {
  const HeaderContent = () => (
    <div className="container mx-auto px-4 pt-32 pb-20">
      <h1 className="text-5xl md:text-7xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 mb-12">
        Nuestras Soluciones
      </h1>
      <p className="text-lg text-neutral-300 max-w-4xl mx-auto text-center mb-12 md:mb-20">
        En Nexus, transformamos ideas en realidad digital. Ofrecemos una gama
        completa de servicios de desarrollo de software diseñados para impulsar
        el crecimiento de pequeñas y medianas empresas.
      </p>
      <ServicesGrid />
    </div>
  );

  return (
    <div className="bg-black">
      {/* --- VERSIÓN PARA ESCRITORIO (CORREGIDA) --- */}
      {/* 1. Contenedor principal con posicionamiento relativo */}
      <div className="hidden md:block relative">
        {/* 2. Capa del fondo: se posiciona de forma absoluta para llenar el contenedor */}
        <AuroraBackground className="absolute inset-0 z-0 bg-black [--aurora-color:#06b6d4]">
          {" "}
        </AuroraBackground>

        {/* 3. Capa del contenido: se posiciona encima del fondo */}
        <div className="relative z-10">
          <HeaderContent />
        </div>
      </div>

      {/* --- VERSIÓN PARA MÓVIL (Sin cambios) --- */}
      <div className="block md:hidden">
        <DotBackgroundDemo>
          <HeaderContent />
        </DotBackgroundDemo>
      </div>

      {/* --- SECCIÓN DE PRECIOS (Sin cambios) --- */}
      <div className="py-20">
        <PricingTiers />
      </div>
    </div>
  );
}

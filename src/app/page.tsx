import { DotBackgroundDemo } from "@/components/ui/dot-background";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { HeroSection } from "@/components/web/HeroSection";
import { MobileHeroSection } from "@/components/web/MobileHeroSection";
import { ProjectsSection } from "@/components/web/ProjectsSection";
import { ServicesGrid } from "@/components/web/ServicesGrid";
import { TeamMembers } from "@/components/web/TeamMembers";

export default function HomePage() {
  const words = [
    {
      text: "Nuestros",
      className: "text-white dark:text-white",
    },
    {
      text: "Servicios.",
      className: "text-cyan-400 dark:text-cyan-400",
    },
  ];

  return (
    <>
      {/* --- LÓGICA DE HERO RESPONSIVO --- */}

      {/* 2. Versión para Escritorio (la que ya tenías) */}
      <div className="hidden md:block">
        <HeroSection />
      </div>

      {/* 3. Versión para Móvil (la nueva) */}
      <div className="block md:hidden">
        <MobileHeroSection />
      </div>

      <DotBackgroundDemo className="py-20 md:py-40">
        <TypewriterEffect words={words} className="text-4xl font-bold" />
        <div className="h-12"></div>
        <ServicesGrid limit={5} />
      </DotBackgroundDemo>

      <div className="py-20 bg-black">
        <h2 className="text-4xl font-bold text-center mb-4">Nuestro Trabajo</h2>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
          Damos un vistazo a algunos de los proyectos que hemos construido con
          pasión y tecnología de punta.
        </p>
        <div className="container mx-auto px-4">
          <ProjectsSection />
        </div>
      </div>

      <div className="py-20 bg-black">
        <h2 className="text-4xl font-bold text-center mb-4">
          Conoce a Nuestro Equipo
        </h2>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
          Somos un colectivo de mentes creativas y expertas en tecnología,
          unidas por la pasión de construir soluciones excepcionales.
        </p>
        <div className="container mx-auto px-10">
          <TeamMembers />
        </div>
      </div>
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { LampContainer } from "@/components/ui/lamp";
import { TeamMembers } from "@/components/web/TeamMembers";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";

const storyContent = [
  {
    title: "El Origen de Nexus",
    description:
      "Nexus nació de una visión compartida: democratizar el acceso a la tecnología de punta para las PYMES. Vimos una brecha en el mercado donde las soluciones de software personalizadas eran un lujo inalcanzable para muchos. Decidimos cambiar eso, fundando una empresa basada en la agilidad, la innovación y la colaboración directa con nuestros clientes.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] flex items-center justify-center text-white">
        <IconSignature className="h-20 w-20" />
      </div>
    ),
  },
  {
    title: "Crecimiento y Evolución",
    description:
      "Desde nuestro primer proyecto, hemos crecido no solo en tamaño, sino en experiencia. Cada desafío nos ha enseñado lecciones valiosas sobre escalabilidad, seguridad y diseño centrado en el usuario. Hemos evolucionado nuestras metodologías para adoptar las últimas tecnologías y ofrecer resultados que no solo cumplen, sino que superan las expectativas.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] flex items-center justify-center text-white">
        <IconArrowWaveRightUp className="h-20 w-20" />
      </div>
    ),
  },
  {
    title: "Mirando hacia el Futuro",
    description:
      "El futuro de la tecnología es emocionante y estamos en la vanguardia. Nuestro enfoque está en la inteligencia artificial, las soluciones en la nube y la creación de experiencias de usuario cada vez más inmersivas. Estamos comprometidos a seguir siendo los socios tecnológicos que ayudan a nuestros clientes a navegar y prosperar en el cambiante panorama digital.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--purple-500),var(--pink-500))] flex items-center justify-center text-white">
        <IconBoxAlignRightFilled className="h-20 w-20" />
      </div>
    ),
  },
];

export default function NosotrosPage() {
  return (
    <div className="bg-black">
      <LampContainer>
        <h1 className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl">
          Forjamos el Futuro <br /> del Software
        </h1>
      </LampContainer>

      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Nuestra Misión</h2>
        <p className="text-lg text-neutral-300 max-w-4xl mx-auto">
          Somos un equipo apasionado de desarrolladores, diseñadores y
          estrategas dedicados a crear tecnología intuitiva y potente. Nuestra
          misión es proporcionar a las PYMES las herramientas de software que
          necesitan para competir y triunfar en el mercado actual.
        </p>
      </div>

      <div className="py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Nuestra Historia
        </h2>
        <StickyScroll content={storyContent} />
      </div>

      <div className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Nuestros Valores
        </h2>
        <BentoGrid className="max-w-4xl mx-auto">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={i === 0 || i === 3 ? "md:col-span-2" : ""}
            />
          ))}
        </BentoGrid>
      </div>

      <div className="py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          El Equipo Detrás de Nexus
        </h2>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
          Somos un colectivo de mentes creativas y expertas en tecnología,
          unidas por la pasión de construir soluciones excepcionales.
        </p>
        <div className="container mx-auto px-4">
          <TeamMembers />
        </div>
      </div>

      <div className="py-20 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          ¿Listo para construir algo increíble?
        </h2>
        <p className="text-lg text-neutral-300 max-w-2xl mx-auto mb-8">
          Hablemos de tu proyecto. Estamos aquí para ayudarte a transformar tu
          visión en una realidad digital.
        </p>
        <Link
          href="/contacto"
          className="bg-cyan-400 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-300 transition-colors"
        >
          Contáctanos
        </Link>
      </div>
    </div>
  );
}

const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800"></div>
);
const items = [ 
  {
    title: "Innovación Constante",
    description:
      "Adoptamos las últimas tecnologías para crear soluciones a la vanguardia.",
    header: <Skeleton />,
    icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Calidad en el Código",
    description: "Escribimos software robusto, escalable y fácil de mantener.",
    header: <Skeleton />,
    icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Colaboración Transparente",
    description: "Trabajamos mano a mano contigo en cada paso del proyecto.",
    header: <Skeleton />,
    icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Enfoque en Resultados",
    description:
      "Entregamos soluciones que generan un impacto real en tu negocio.",
    header: <Skeleton />,
    icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
  },
];

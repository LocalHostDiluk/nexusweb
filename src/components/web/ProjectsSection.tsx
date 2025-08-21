// components/ProjectsSection.tsx

"use client";

import React, { useState, useEffect } from "react";
import { fetchProjects, Project } from "@/lib/api";
import Image from "next/image";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data.slice(0, 4)); // Mostramos solo los primeros 4 en la página principal
      } catch (err) {
        console.error(err);
      }
    };
    loadProjects();
  }, []);

  // Creamos un componente 'Header' para la imagen del proyecto
  const Header = ({ imageUrl }: { imageUrl: string }) => (
    // 1. Añadimos 'relative' aquí
    <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-dot-black-white/[0.2] overflow-hidden">
      <Image
        src={imageUrl}
        alt="Imagen del proyecto"
        fill // 2. Usamos la prop 'fill' moderna
        className="object-cover group-hover/bento:scale-105 transition-transform duration-300" // 3. Usamos la clase 'object-cover'
      />
    </div>
  );

  return (
    <BentoGrid className="max-w-4xl mx-auto">
      {projects.map((item, i) => (
        <BentoGridItem
          key={item.id}
          title={item.title}
          description={item.description}
          header={<Header imageUrl={item.imageUrl} />}
          link={item.liveUrl}
          className={i < 2 ? "md:col-span-2" : ""}
        />
      ))}
    </BentoGrid>
  );
}

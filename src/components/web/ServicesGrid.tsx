"use client";

import React, { useState, useEffect, createElement } from "react";
import { fetchServices, Service } from "@/lib/api";
import * as FaIcons from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { HoverEffect } from "../ui/card-hover-effect";
import Link from "next/link";
import { Carousel } from "../ui/carousel";

type IconMap = { [key: string]: React.ComponentType<{ className?: string }> };

// 1. Añadimos la nueva propiedad 'limit'
export function ServicesGrid({ limit }: { limit?: number }) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await fetchServices();
        setServices(data);
      } catch (err) {
        setError("No se pudieron cargar los servicios.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadServices();
  }, []);

  if (loading || !services) {
    return <div className="text-center">Cargando servicios...</div>;
  }
  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  // 2. Preparamos la lista de items a mostrar
  let itemsToDisplay = services.map((service) => {
    const IconComponent = (FaIcons as IconMap)[service.icon];
    return {
      icon: IconComponent
        ? createElement(IconComponent, {
            className: "w-8 h-8 md:w-10 md:h-10 text-neutral-300 mb-4",
          })
        : null,
      title: service.name,
      description: service.description,
      link: `/servicios/${service.id}`,
      tags: service.tags,
    };
  });

  // 3. Si se proporciona la propiedad 'limit', aplicamos la lógica de la página de inicio
  if (limit) {
    const displayedServices = itemsToDisplay.slice(0, limit);
    const seeMoreCard = {
      icon: createElement(FaArrowRight, {
        className: "w-8 h-8 md:w-10 md:h-10 text-cyan-400 mb-4",
      }),
      title: "Ver Todos los Servicios",
      description:
        "Explora la gama completa de soluciones que ofrecemos para potenciar tu negocio.",
      link: "/servicios",
      tags: [],
    };
    itemsToDisplay = [...displayedServices, seeMoreCard];
  }

  const carouselCards = itemsToDisplay.map((item, index) => (
    // CAMBIO AQUÍ: El div contenedor ahora tiene w-full y h-full
    <div key={index} className="w-full h-full p-1">
      <Link href={item.link} className="block h-full">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 h-full flex flex-col">
          {item.icon}
          <h4 className="text-lg font-bold text-white mt-2">{item.title}</h4>
          <p className="text-sm text-neutral-400 mt-2 flex-grow">
            {item.description}
          </p>
          <div className="flex flex-wrap mt-4">
            {item.tags?.map((tag) => (
              <span
                key={tag}
                className="inline-block bg-gray-800 text-cyan-400 rounded-full px-2 py-1 text-xs font-semibold mr-2 mb-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </div>
  ));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8">
      {/* --- Versión para Escritorio --- */}
      <div className="hidden md:block">
        <HoverEffect items={itemsToDisplay} />
      </div>

      {/* --- Versión para Móvil --- */}
      <div className="block md:hidden">
        {/* Ahora el carrusel recibe las tarjetas como 'children' */}
        <Carousel>{carouselCards}</Carousel>
      </div>
    </div>
  );
}

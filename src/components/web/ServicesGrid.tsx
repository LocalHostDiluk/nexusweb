"use client";

import React, { useState, useEffect, createElement } from "react";
import { fetchServices, Service } from "@/lib/api";
import * as FaIcons from "react-icons/fa";
import { HoverEffect } from "../ui/card-hover-effect";

type IconMap = { [key: string]: React.ComponentType<{ className?: string }> };

export function ServicesGrid() {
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

  if (loading) {
    return <div className="text-center">Cargando servicios...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-8">
      <HoverEffect
        items={services.map((service) => {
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
        })}
      />
    </div>
  );
}

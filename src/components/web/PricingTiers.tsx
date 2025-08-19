// components/PricingTiers.tsx

"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa"; // Importamos el ícono de check

// Un componente pequeño para cada "feature" de la lista
const Feature = ({ text }: { text: string }) => (
  <div className="flex items-start gap-3 mt-4">
    <FaCheckCircle className="text-cyan-400 mt-1 flex-shrink-0" />
    <span className="text-neutral-300">{text}</span>
  </div>
);

export function PricingTiers() {
  const tiers = [
    {
      name: "Starter Pack",
      subtitle: "Para Emprendedores y Startups",
      description: "Ideal para lanzar tu primera idea.",
      features: [
        "Desarrollo de MVP (Producto Mínimo Viable)",
        "Diseño UI/UX moderno y funcional",
        "Sitio web o App móvil básica",
        "Asesoramiento tecnológico inicial",
        "Despliegue en servidores",
        "Código limpio y mantenible",
      ],
      highlight: false,
    },
    {
      name: "Business Growth",
      subtitle: "Para PYMES Consolidadas",
      description: "Perfecto para escalar y optimizar tu negocio.",
      features: [
        "Todo lo del plan Starter, y además:",
        "Optimización de rendimiento y escalabilidad",
        "Desarrollo de funcionalidades avanzadas",
        "Integración con APIs de terceros",
        "Analítica de datos y reportes",
        "Paneles de administración a medida",
      ],
      highlight: true,
    },
    {
      name: "Enterprise Solutions",
      subtitle: "Para Empresas con Necesidades Complejas",
      description: "Soluciones robustas para operaciones a gran escala.",
      features: [
        "Todo lo del plan Business, y además:",
        "Integración con sistemas existentes (ERP, CRM)",
        "Arquitectura de microservicios",
        "Soporte prioritario y mantenimiento continuo",
        "Seguridad avanzada y pruebas de penetración",
        "Consultoría estratégica de alto nivel",
      ],
      highlight: false,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-white text-center mb-4">
        Un <span className="text-cyan-400">Plan</span> para Cada Visión
      </h2>
      <p className="text-lg text-neutral-300 max-w-2xl mx-auto text-center mb-16">
        Nos adaptamos a tus necesidades, desde el lanzamiento de una idea hasta
        la optimización de operaciones complejas.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tiers.map((tier, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`rounded-2xl p-8 border flex flex-col ${
              tier.highlight
                ? "border-cyan-400 bg-gray-900/50 scale-105 shadow-2xl shadow-cyan-500/10"
                : "border-gray-800 bg-black"
            }`}
          >
            <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
            <p className="text-sm text-neutral-400 mt-1">{tier.subtitle}</p>
            <p className="text-neutral-300 mt-6">{tier.description}</p>
            <div className="border-t border-gray-800 my-6"></div>
            <div className="flex-grow">
              {tier.features.map((feature, fIndex) => (
                <Feature key={fIndex} text={feature} />
              ))}
            </div>
            <a
              href="/contacto"
              className={`mt-8 w-full text-center font-semibold py-3 rounded-lg transition-colors ${
                tier.highlight
                  ? "bg-cyan-400 text-black hover:bg-cyan-300"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              Contáctanos
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

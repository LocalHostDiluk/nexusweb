// components/MobileHeroSection.tsx

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AuroraBackground } from "../ui/aurora-background";
import { TypewriterEffect } from "../ui/typewriter-effect";

export function MobileHeroSection() {
  const words = [
    { text: "Soluciones" },
    { text: "de" },
    { text: "Software" },
    { text: "a", className: "text-cyan-400 dark:text-cyan-400" },
    { text: "tu", className: "text-cyan-400 dark:text-cyan-400" },
    { text: "Medida.", className: "text-cyan-400 dark:text-cyan-400" },
  ];

  return (
    // Usamos AuroraBackground para un fondo elegante que no interfiere con el scroll
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4 h-screen"
      >
        <div className="text-3xl md:text-5xl font-bold dark:text-white text-center">
          <TypewriterEffect words={words} />
        </div>
        <div className="font-extralight text-base md:text-xl dark:text-neutral-200 py-4 text-center max-w-lg">
          Transformamos tus ideas en aplicaciones web y móviles robustas,
          intuitivas y escalables. Potenciamos tu negocio con tecnología de
          punta.
        </div>
        <Link href="/contacto">
          <button className="bg-cyan-400 dark:bg-cyan-400 dark:text-black text-black px-8 py-3 rounded-full font-semibold hover:bg-cyan-300 transition-colors text-lg">
            Hablemos de tu Proyecto
          </button>
        </Link>
      </motion.div>
    </AuroraBackground>
  );
}

// components/ui/carousel.tsx

"use client";

import React, { useState, Children, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconArrowNarrowLeft, IconArrowNarrowRight } from "@tabler/icons-react";

interface CarouselProps {
  children: ReactNode;
}

// 1. DEFINIMOS LAS VARIANTES DE LA ANIMACIÓN
// Esto le dice a Framer Motion cómo animar dependiendo de la dirección
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 200 : -200, // Entra desde la derecha si es positivo, desde la izquierda si es negativo
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 200 : -200, // Sale hacia la derecha si es negativo, hacia la izquierda si es positivo
    opacity: 0,
  }),
};

export function Carousel({ children }: CarouselProps) {
  const [index, setIndex] = useState(0);
  // 2. AÑADIMOS UN ESTADO PARA GUARDAR LA DIRECCIÓN
  const [direction, setDirection] = useState(0);

  const itemsArray = Children.toArray(children);
  const itemsCount = itemsArray.length;

  const paginate = (newDirection: number) => {
    setDirection(newDirection); // Guardamos la dirección del clic
    let newIndex = index + newDirection;
    if (newIndex < 0) {
      newIndex = itemsCount - 1;
    } else if (newIndex >= itemsCount) {
      newIndex = 0;
    }
    setIndex(newIndex);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto flex flex-col items-center">
      <div className="relative w-[85%] h-96 overflow-hidden">
        {/* 3. USAMOS LAS VARIANTES Y PASAMOS LA DIRECCIÓN */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            className="absolute w-full h-full"
            custom={direction} // Le pasamos la dirección a las variantes
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            {itemsArray[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controles de Navegación (Debajo de la tarjeta) */}
      <div className="flex justify-center items-center mt-6 space-x-4">
        <button
          onClick={() => paginate(-1)}
          className="p-2 bg-neutral-800/50 rounded-full hover:bg-neutral-700 transition-colors"
        >
          <IconArrowNarrowLeft className="w-6 h-6 text-white" />
        </button>
        <span className="text-sm text-neutral-400">
          {index + 1} / {itemsCount}
        </span>
        <button
          onClick={() => paginate(1)}
          className="p-2 bg-neutral-800/50 rounded-full hover:bg-neutral-700 transition-colors"
        >
          <IconArrowNarrowRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}

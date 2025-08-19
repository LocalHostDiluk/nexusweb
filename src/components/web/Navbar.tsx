"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FloatingNav } from "../ui/floating-navbar";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Inicio", link: "/" },
    { name: "Servicios", link: "/servicios" },
    { name: "Quiénes Somos", link: "/nosotros" },
  ];
  const ContactItem = { name: "Contáctanos", link: "/contacto" };

  return (
    <>
      <div className="hidden md:block">
        <FloatingNav navItems={navItems} />
      </div>

      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-4 right-4 z-50 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white"
        >
          {isOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black bg-opacity-90 backdrop-blur-lg flex flex-col items-center justify-center space-y-8"
            >
              {navItems.map((item) => (
                <Link
                  key={item.link}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl text-neutral-200 hover:text-cyan-400 transition-colors"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href={ContactItem.link}
                onClick={() => setIsOpen(false)}
                className="text-xl text-black bg-white px-6 py-2 rounded-full font-semibold"
              >
                {ContactItem.name}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

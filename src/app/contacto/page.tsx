// src/app/contacto/page.tsx
"use client";
import { BackgroundBeams } from "@/components/ui/background-beams";
import React, { useState } from "react";
import { FaGithub, FaWhatsapp } from "react-icons/fa"; // Para los iconos de redes

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const whatsappNumber = "526182690864";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("enviando...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("¡Mensaje enviado con éxito!");
        setFormData({
          name: "",
          email: "",
          company: "",
          service: "",
          message: "",
        });
      } else {
        const data = await response.json();
        setStatus(data.error || "Error al enviar el mensaje.");
      }
    } catch (error) {
      setStatus("Error de red. Intenta de nuevo.");
      console.log("Error al enviar el me  nsaje:", error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <div className="container mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Ponte en Contacto
          </h1>
          <p className="text-neutral-400 mb-8">
            ¿Listo para empezar tu próximo proyecto? Llena el formulario o
            contáctanos a través de nuestros otros canales. Estamos aquí para
            ayudarte.
          </p>
          <div className="space-y-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <FaWhatsapp className="text-green-500" size={32} />
              <div>
                <h3 className="font-semibold text-white group-hover:text-green-500 transition-colors">
                  WhatsApp
                </h3>
                <p className="text-neutral-400 text-sm">
                  La forma más rápida de chatear con nosotros.
                </p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-neutral-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <div>
                <h3 className="font-semibold text-white">Email</h3>
                <p className="text-neutral-400 text-sm">hola@nexus.com</p>
              </div>
            </div>
            <a href="#" className="flex items-center gap-4 group">
              <FaGithub size={28} />
              <div>
                <h3 className="font-semibold text-white hover:text-gray-300 transition-colors">
                  GitHub
                </h3>
                <p className="text-neutral-400 text-sm">
                  Conoce nuestro repositorio
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* --- COLUMNA DERECHA: FORMULARIO --- */}
        <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-lg">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* ... (el resto del formulario no cambia) ... */}
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
              className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-cyan-500 w-full p-3 bg-neutral-950 placeholder:text-neutral-700"
            />
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Tu correo electrónico"
              required
              className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-cyan-500 w-full p-3 bg-neutral-950 placeholder:text-neutral-700"
            />
            <input
              id="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Nombre de la Empresa (Opcional)"
              className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-cyan-500 w-full p-3 bg-neutral-950 placeholder:text-neutral-700"
            />
            <select
              id="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-cyan-500 w-full p-3 bg-neutral-950 placeholder:text-neutral-700"
            >
              <option value="">Selecciona un servicio de interés...</option>
              <option value="Desarrollo Web">Desarrollo Web</option>
              <option value="Aplicación Móvil">Aplicación Móvil</option>
              <option value="Diseño UI/UX">Diseño UI/UX</option>
              <option value="Consultoría">Consultoría</option>
              <option value="Otro">Otro</option>
            </select>
            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tu mensaje"
              rows={5}
              required
              className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-cyan-500 w-full p-3 bg-neutral-950 placeholder:text-neutral-700"
            />
            <button
              type="submit"
              disabled={status === "enviando..."}
              className="px-6 py-3 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300 disabled:bg-gray-400 transition-colors"
            >
              {status === "enviando..." ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </form>
          {status && <p className="text-center mt-4 text-sm">{status}</p>}
        </div>
      </div>

      {/* 4. Colocamos el componente de fondo al final. 
          Gracias al z-index, se renderizará por detrás del contenido. */}
      <BackgroundBeams />
    </div>
  );
}

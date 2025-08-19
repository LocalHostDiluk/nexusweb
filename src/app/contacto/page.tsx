// src/app/contacto/page.tsx
"use client";
import { BackgroundBeams } from "@/components/ui/background-beams";
import React, { useState } from "react";

export default function ContactoPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("enviando...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setStatus("¡Mensaje enviado con éxito!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        const data = await response.json();
        setStatus(data.error || "Error al enviar el mensaje.");
      }
    } catch (error) {
      setStatus("Error de red. Intenta de nuevo.");
    }
  };

  return (
    <div className="min-h-screen w-full rounded-md bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <div className="max-w-2xl mx-auto p-4 relative z-10">
        <h1 className="text-5xl md:text-7xl text-white text-center font-sans font-bold">
          Contáctanos
        </h1>
        <p className="text-neutral-500 max-w-lg mx-auto my-4 text-sm text-center">
          ¿Tienes una idea en mente? Nos encantaría escucharla. Llena el
          formulario y nos pondremos en contacto contigo lo antes posible.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-2 bg-neutral-950 placeholder:text-neutral-700"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo electrónico"
            className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-2 bg-neutral-950 placeholder:text-neutral-700"
            required
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tu mensaje"
            rows={5}
            className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-2 bg-neutral-950 placeholder:text-neutral-700"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-cyan-400 text-black font-medium hover:bg-cyan-300 disabled:bg-gray-400 transition-colors"
            disabled={status === "enviando..."}
          >
            {status === "enviando..." ? "Enviando..." : "Enviar Mensaje"}
          </button>
        </form>
        {status && <p className="text-center mt-4 text-sm">{status}</p>}
      </div>
      <BackgroundBeams />
    </div>
  );
}

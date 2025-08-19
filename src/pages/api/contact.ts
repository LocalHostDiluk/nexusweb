// src/pages/api/contact.ts

import type { NextApiRequest, NextApiResponse } from "next";
import { Resend } from "resend";
// 1. Importamos la plantilla desde su nueva ubicación correcta
import { ContactFormEmail } from "@/emails/ContactFormEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // 2. Extraemos los datos del formulario que nos envía el frontend
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Todos los campos son requeridos." });
  }

  try {
    await resend.emails.send({
      from: "Nexus Contact Form <onboarding@resend.dev>", // Usa tu dominio verificado
      to: "sebas.lozano.reyes@gmail.com", // El email donde recibirás los mensajes
      subject: `Nuevo Mensaje de ${name} desde Nexus`,
      react: ContactFormEmail({
        name: name,
        email: email,
        message: message,
      }),
    });

    res.status(200).json({ message: "Mensaje enviado con éxito." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al enviar el mensaje." });
  }
}

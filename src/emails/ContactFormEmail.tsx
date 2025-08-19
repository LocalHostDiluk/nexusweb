// src/emails/ContactFormEmail.tsx

import * as React from "react";

interface ContactFormEmailProps {
  name: string;
  email: string;
  message: string;
}

export function ContactFormEmail({
  name,
  email,
  message,
}: ContactFormEmailProps) {
  return (
    <div>
      <h1>Nuevo mensaje desde tu sitio Nexus</h1>
      <p>
        Has recibido un nuevo mensaje de <strong>{name}</strong> ({email}).
      </p>
      <h2>Mensaje:</h2>
      <p>{message}</p>
    </div>
  );
}

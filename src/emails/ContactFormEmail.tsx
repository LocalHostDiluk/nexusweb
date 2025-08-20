import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Link,
} from "@react-email/components";

// Tipos para los datos que recibirá la plantilla
interface ContactFormEmailProps {
  name: string;
  email: string;
  message: string;
  company?: string; // <-- AÑADIDO (opcional)
  service?: string; // <-- AÑADIDO (opcional)
}

// Color de acento de tu marca
const brandColor = "#06b6d4"; // cyan-500

export function ContactFormEmail({
  name,
  email,
  message,
  company,
  service,
}: ContactFormEmailProps) {
  const previewText = `Nuevo mensaje de ${name} para Nexus`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Heading style={heading}>
              <span style={{ color: brandColor }}>Nexus</span> Web Contacto
            </Heading>
            <Text style={paragraph}>
              Has recibido un nuevo mensaje de tu sitio web.
            </Text>

            <Hr style={hr} />

            {/* Mostramos los nuevos campos si existen */}
            <Text style={details}>
              <strong>De:</strong> {name}
            </Text>
            {company && (
              <Text style={details}>
                <strong>Empresa:</strong> {company}
              </Text>
            )}
            <Text style={details}>
              <strong>Email:</strong>{" "}
              <Link href={`mailto:${email}`} style={link}>
                {email}
              </Link>
            </Text>
            {service && (
              <Text style={details}>
                <strong>Servicio de Interés:</strong> {service}
              </Text>
            )}

            <Hr style={hr} />

            <Heading as="h2" style={subheading}>
              Mensaje:
            </Heading>
            <Section style={messageBox}>
              <Text style={messageText}>{message}</Text>
            </Section>

            <Hr style={hr} />

            <Text style={footer}>
              Enviado desde el formulario de contacto de tu sitio web.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// --- Estilos para el correo ---
// Nota: En los emails se usan estilos "inline" para máxima compatibilidad.

const main = {
  backgroundColor: "#0a0a0a", // Un negro ligeramente más suave que el puro
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#171717", // Un gris muy oscuro para el contenedor
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
  borderRadius: "8px",
  border: "1px solid #262626", // Borde sutil
};

const box = {
  padding: "0 48px",
};

const heading = {
  color: "#fafafa", // Blanco casi puro
  fontSize: "28px",
  fontWeight: "bold",
  textAlign: "center" as const,
};

const subheading = {
  color: "#e5e5e5", // Blanco un poco más suave
  fontSize: "18px",
  fontWeight: "bold",
  margin: "24px 0 8px 0",
};

const link = {
  color: brandColor, // Cian
  textDecoration: "none",
};

const hr = {
  borderColor: "#262626", // Separador oscuro
  margin: "20px 0",
};

const paragraph = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  textAlign: "left" as const,
  margin: "8px 0",
};

const details = {
  color: "#a3a3a3", // Gris claro para los detalles
  fontSize: "16px",
  lineHeight: "24px",
  margin: "8px 0",
};

const messageBox = {
  padding: "16px",
  backgroundColor: "#0a0a0a", // Fondo aún más oscuro para el mensaje
  borderRadius: "4px",
};

const messageText = {
  color: "#e5e5e5",
  fontSize: "15px",
  lineHeight: "22px",
  whiteSpace: "pre-wrap", // Preserva saltos de línea y espacios
};

const footer = {
  color: "#525252", // Gris oscuro para el pie de página
  fontSize: "12px",
  lineHeight: "16px",
  textAlign: "center" as const,
};

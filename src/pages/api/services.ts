// pages/api/services.ts

import type { NextApiRequest, NextApiResponse } from "next";
import admin from "firebase-admin";

// --- DEFINICIÓN DE TIPOS ---
interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
}

// --- CONFIGURACIÓN DE LA CONEXIÓN A FIREBASE ---
// Leemos la clave secreta desde las variables de entorno
const serviceAccount = JSON.parse(
  process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string
);

// Inicializamos la app de Firebase SOLO si no se ha hecho antes
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

// --- EL HANDLER DE LA API ---
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Service[] | { error: string }>
) {
  // Solo permitimos peticiones GET
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    const servicesSnapshot = await db.collection("services").get();
    const services: Service[] = [];
    servicesSnapshot.forEach((doc) => {
      services.push({
        id: doc.id,
        ...(doc.data() as Omit<Service, "id">),
      });
    });
    // Enviamos la respuesta exitosa
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

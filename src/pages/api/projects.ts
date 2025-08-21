// pages/api/projects.ts

import type { NextApiRequest, NextApiResponse } from "next";
import admin from "firebase-admin";
import { Project } from "@/lib/api"; // 1. Importamos la 'interface' que ya definimos

// Aseguramos que la respuesta sea un array de Proyectos o un objeto de error
type ResponseData = Project[] | { error: string };

// La inicialización de Firebase no cambia
if (!admin.apps.length) {
  const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string
  );
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData> // 2. Aplicamos el tipo a la respuesta
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const projectsSnapshot = await db.collection("projects").get();

    // 3. Declaramos el array con el tipo correcto, en lugar de any[]
    const projects: Project[] = [];

    projectsSnapshot.forEach((doc) => {
      projects.push({
        id: doc.id,
        ...(doc.data() as Omit<Project, "id">), // 4. Le decimos a TS que los datos coinciden con el tipo Project
      });
    });

    res.status(200).json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

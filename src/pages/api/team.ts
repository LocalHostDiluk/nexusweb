import type { NextApiRequest, NextApiResponse } from "next";
import admin from "firebase-admin";

// Definimos la "forma" de un miembro del equipo
interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  
}

// Reutilizamos la misma configuración de Firebase Admin
// No es necesario inicializarla de nuevo si ya se hizo en otro endpoint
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
  res: NextApiResponse<TeamMember[] | { error: string }>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    // Consultamos la colección 'team' en lugar de 'services'
    const teamSnapshot = await db.collection("team").get();
    const teamMembers: TeamMember[] = [];
    teamSnapshot.forEach((doc) => {
      teamMembers.push({
        id: doc.id,
        ...(doc.data() as Omit<TeamMember, "id">),
      });
    });

    res.status(200).json(teamMembers);
  } catch (error) {
    console.error("Error fetching team:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

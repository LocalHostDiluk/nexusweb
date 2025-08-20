// scripts/seed.mjs

import admin from "firebase-admin";
import dotenv from "dotenv";

// Carga las variables de entorno de tu archivo .env.local
dotenv.config({ path: ".env.local" });

// --- FUNCIÓN PARA BORRAR UNA COLECCIÓN COMPLETA ---
// Esto es útil para empezar de cero en cada prueba.
async function deleteCollection(db, collectionPath, batchSize = 100) {
  const collectionRef = db.collection(collectionPath);
  const query = collectionRef.orderBy("__name__").limit(batchSize);

  return new Promise((resolve, reject) => {
    deleteQueryBatch(db, query, resolve).catch(reject);
  });
}

async function deleteQueryBatch(db, query, resolve) {
  const snapshot = await query.get();

  if (snapshot.size === 0) {
    return resolve();
  }

  const batch = db.batch();
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  await batch.commit();

  process.nextTick(() => {
    deleteQueryBatch(db, query, resolve);
  });
}

try {
  // Inicializa la app de Firebase Admin
  if (!admin.apps.length) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }

  const db = admin.firestore();
  console.log("Conexión a Firebase exitosa.");

  // --- DATOS DE PRUEBA AMPLIADOS ---

  const newServices = [
    {
      name: "Desarrollo de App Web",
      description:
        "Desarrollo de aplicaciones web profesionales con tecnología de punta.",
      icon: "FaCode",
      tags: ["TypeScript", "Node Js", "NoSQL"],
    },
    {
      name: "Desarrollo de Apps Móviles",
      description:
        "Creamos aplicaciones nativas y multiplataforma para iOS y Android.",
      icon: "FaMobileAlt",
      tags: ["React Native", "Swift", "Kotlin"],
    },
    {
      name: "E-commerce a la Medida",
      description:
        "Creamos tiendas en línea rápidas, seguras y optimizadas para la conversión.",
      icon: "FaShoppingCart",
      tags: ["Shopify", "WooCommerce", "Stripe"],
    },
    {
      name: "Diseño UI/UX",
      description:
        "Diseñamos interfaces intuitivas y atractivas centradas en la experiencia del usuario.",
      icon: "FaPalette",
      tags: ["Figma", "User Research", "Prototipado"],
    },
    {
      name: "Soluciones Cloud",
      description:
        "Migramos y gestionamos tu infraestructura en la nube para máxima escalabilidad.",
      icon: "FaCloud",
      tags: ["AWS", "Google Cloud", "Docker"],
    },
    {
      name: "Integración de APIs",
      description:
        "Conectamos tus sistemas con servicios de terceros para automatizar procesos.",
      icon: "FaLink",
      tags: ["REST APIs", "GraphQL", "Webhooks"],
    },
    {
      name: "Consultoría Tecnológica",
      description:
        "Te ayudamos a elegir la mejor tecnología y arquitectura para tu proyecto.",
      icon: "FaLightbulb",
      tags: ["Estrategia", "Arquitectura", "MVP"],
    },
  ];

  const newTeamMembers = [
    {
      name: "Sebastian Lozano",
      role: "CEO/Desarrollador Full-Stack",
      imageUrl:
        "https://lh3.googleusercontent.com/a/ACg8ocLjwLck9ttEgGl_HwU4evOcLr7lNIY1C4h7cxm7ddWlp2fwRekV3w=s360-c-no",
      bio: "Apasionado por la creación de interfaces modernas. CEO de Nexus.",
      socials: { github: "diosbsd" },
    },
    {
      name: "Di Luca Reyes",
      role: "Desarrollador Junior",
      imageUrl:
        "https://lh3.googleusercontent.com/a/ACg8ocLjwLck9ttEgGl_HwU4evOcLr7lNIY1C4h7cxm7ddWlp2fwRekV3w=s360-c-no", // Reemplaza con una URL real
      bio: "Apasionado por el desarrollo web",
      socials: { github: "diosbsd" },
    },
    {
      name: "Ana García",
      role: "Diseñadora UI/UX Senior",
      imageUrl:
        "https://lh3.googleusercontent.com/a/ACg8ocLjwLck9ttEgGl_HwU4evOcLr7lNIY1C4h7cxm7ddWlp2fwRekV3w=s360-c-no", // Reemplaza con una URL real
      bio: "Especialista en crear experiencias de usuario que enamoran.",
      socials: { github: "anagarcia" },
    },
  ];

  // --- FUNCIÓN PARA INSERTAR LOS DATOS ---

  async function seedDatabase() {
    console.log("Limpiando colecciones de prueba...");
    await deleteCollection(db, "services");
    await deleteCollection(db, "team");
    console.log("Colecciones limpiadas.");

    console.log("Iniciando el sembrado de la base de datos...");

    const servicePromises = newServices.map((service) =>
      db.collection("services").add(service)
    );
    const teamPromises = newTeamMembers.map((member) =>
      db.collection("team").add(member)
    );

    await Promise.all([...servicePromises, ...teamPromises]);

    console.log("¡Base de datos poblada con éxito con los nuevos datos!");
  }

  // Ejecutamos la función
  seedDatabase();
} catch (error) {
  console.error("Error conectando o sembrando la base de datos:", error);
}

// para que el frontend sepa qué esperar.
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  socials: {
    github?: string;
  };
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  liveUrl?: string;
}

// Esta es nuestra función "mensajera".
// Es una función asíncrona que va a la URL de nuestra API,
// recoge los datos y nos los devuelve.

export const fetchServices = async (): Promise<Service[]> => {
  // Hacemos la petición a nuestra propia API.
  const response = await fetch("/api/services");

  // Si la respuesta no fue exitosa (ej. error 500), lanzamos un error.
  if (!response.ok) {
    throw new Error("Failed to fetch services");
  }

  // Si todo salió bien, convertimos la respuesta a JSON y la devolvemos.
  const data = await response.json();
  return data;
};

export const fetchTeam = async (): Promise<TeamMember[]> => {
  const response = await fetch("/api/team");
  if (!response.ok) {
    throw new Error("Failed to fetch team");
  }
  const data = await response.json();
  return data;
};

export const fetchProjects = async (): Promise<Project[]> => {
  const response = await fetch("/api/projects");
  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }
  return await response.json();
};

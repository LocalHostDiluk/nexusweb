
import React from "react";
import Image from "next/image";
import {FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";

type SocialLinks = {
  github?: string;
};

type TeamMemberCardProps = {
  imageUrl: string;
  name: string;
  role: string;
  bio: string;
  socials: SocialLinks;
  borderColor?: string;
};

export function TeamMemberCard({
  imageUrl,
  name,
  role,
  bio,
  socials,
  borderColor = "border-cyan-400",
}: TeamMemberCardProps) {
  return (
    <div className="w-full bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
      <Image
        src={imageUrl}
        alt={`Foto de ${name}`}
        width={128}
        height={128}
        className={cn("rounded-full object-cover mb-4 border-2", borderColor)}
      />
      <h3 className="text-xl font-bold text-white">{name}</h3>
      <p
        className={cn(
          "font-semibold",
          borderColor?.replace("border-", "text-")
        )}
      >
        {role}
      </p>
      <p className="text-neutral-400 mt-4 text-sm">{bio}</p>
      <div className="flex gap-4 mt-6">
        {socials.github && (
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 hover:text-white"
          >
            <FaGithub size={24} />
          </a>
        )}
      </div>
    </div>
  );
}

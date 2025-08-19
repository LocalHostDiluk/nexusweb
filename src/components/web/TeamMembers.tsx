"use client";
import React, { useState, useEffect } from "react";
import { fetchTeam, TeamMember } from "@/lib/api";
import { TeamMemberCard } from "./TeamMemberCard";

export function TeamMembers() {
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const loadTeam = async () => {
      try {
        const data = await fetchTeam();
        setMembers(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadTeam();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {members.map((member) => (
        <TeamMemberCard
          key={member.id}
          name={member.name}
          role={member.role}
          imageUrl={member.imageUrl}
          bio={member.bio}
          socials={member.socials}
        />
      ))}
    </div>
  );
}

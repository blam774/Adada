'use client';

import { familyTree, FamilyMember } from '@/data/family-tree';
import { FamilyCard } from './family-card';

export function FamilyTreeView() {
  const generations = [
    { num: 1, title: 'Avós' },
    { num: 2, title: 'Pais & Tios' },
    { num: 3, title: 'Sua Geração' },
  ];

  const getMembersByGeneration = (genNum: number): FamilyMember[] => {
    return familyTree.filter((member) => member.generation === genNum);
  };

  return (
    <div className="w-full space-y-20">
      {generations.map((gen) => {
        const members = getMembersByGeneration(gen.num);
        if (members.length === 0) return null;

        return (
          <section key={gen.num}>
            {/* Generation Header */}
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                {gen.title}
              </h2>
              <div className="h-px bg-border/50 mt-4"></div>
            </div>

            {/* Members Grid */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <FamilyCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

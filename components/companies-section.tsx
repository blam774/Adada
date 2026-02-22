'use client';

import { FamilyMember } from '@/data/family-tree';
import { Building2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CompaniesSectionProps {
  member: FamilyMember;
}

export function CompaniesSection({ member }: CompaniesSectionProps) {
  const [copiedCnpj, setCopiedCnpj] = useState<string | null>(null);

  if (!member.companies || member.companies.length === 0) {
    return null;
  }

  const handleCopyCnpj = (cnpj: string) => {
    navigator.clipboard.writeText(cnpj);
    setCopiedCnpj(cnpj);
    setTimeout(() => setCopiedCnpj(null), 2000);
  };

  return (
    <div className="mt-8 pt-8 border-t border-border/20">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="w-6 h-6 text-primary" />
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
          Participações Empresariais
        </h3>
        <div className="flex-1 h-px bg-border/20"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {member.companies.map((company, idx) => (
          <div
            key={idx}
            className="p-5 md:p-6 bg-card/30 border border-border/30 rounded-lg hover:bg-card/60 hover:border-primary/20 transition-all duration-300"
          >
            <div className="space-y-3">
              <div>
                <h4 className="font-serif text-lg md:text-xl font-bold text-foreground leading-snug">
                  {company.name}
                </h4>
                <p className="text-sm text-primary font-semibold mt-1.5">
                  {company.role}
                </p>
              </div>

              {company.description && (
                <p className="text-sm text-muted-foreground font-lora leading-relaxed">
                  {company.description}
                </p>
              )}

              <div className="flex items-center gap-3 pt-3 border-t border-border/20">
                <span className="text-xs text-muted-foreground font-mono tracking-wide">
                  {company.cnpj}
                </span>
                <button
                  onClick={() => handleCopyCnpj(company.cnpj)}
                  className="ml-auto p-1.5 hover:bg-border/20 rounded transition-colors"
                  title="Copiar CNPJ"
                >
                  {copiedCnpj === company.cnpj ? (
                    <Check className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Instagram, Linkedin, Twitter, Github, Globe } from 'lucide-react';
import { FamilyMember } from '@/data/family-tree';

interface LinksTabsProps {
  member: FamilyMember;
}

export function LinksTabs({ member }: LinksTabsProps) {
  const [activeTab, setActiveTab] = useState<string>('instagram');

  const links = [
    {
      id: 'instagram',
      label: 'Instagram',
      icon: Instagram,
      url: member.socials?.instagram 
        ? `https://instagram.com/${member.socials.instagram.replace('@', '')}`
        : null,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: Linkedin,
      url: member.socials?.linkedin
        ? `https://linkedin.com/in/${member.socials.linkedin}`
        : null,
    },
    {
      id: 'twitter',
      label: 'Twitter',
      icon: Twitter,
      url: member.socials?.twitter
        ? `https://twitter.com/${member.socials.twitter.replace('@', '')}`
        : null,
    },
  ].filter(link => link.url !== null);

  const activeLink = links.find(link => link.id === activeTab) || links[0];

  if (links.length === 0) return null;

  return (
    <div className="mt-12 pt-12 border-t border-border/30">
      <div className="space-y-8">
        {/* Tabs */}
        <div className="flex gap-1 md:gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-3 font-lora text-sm md:text-base font-medium transition-all duration-300 border-b-2 ${
                  activeTab === link.id
                    ? 'text-primary border-b-primary'
                    : 'text-muted-foreground border-b-transparent hover:text-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        {activeLink && (
          <a
            href={activeLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 md:p-8 bg-card/40 border border-border/50 rounded-lg hover:bg-card/70 hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {activeLink.icon && <activeLink.icon className="w-8 h-8 text-primary" />}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Siga-me em</p>
                  <p className="font-serif text-xl md:text-2xl font-bold text-foreground">
                    {activeLink.label}
                  </p>
                </div>
              </div>
              <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </a>
        )}
      </div>
    </div>
  );
}

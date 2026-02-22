'use client';

import { FamilyMember } from '@/data/family-tree';
import { ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';

interface MemberLinkCardProps {
  member: FamilyMember;
  onClick?: () => void;
}

export function MemberLinkCard({ member, onClick }: MemberLinkCardProps) {
  const socialLinks = member.socials;
  let href = '#';
  let icon = null;

  if (socialLinks?.instagram) {
    href = `https://instagram.com/${socialLinks.instagram.replace('@', '')}`;
    icon = <Instagram className="w-5 h-5" />;
  } else if (socialLinks?.linkedin) {
    href = `https://linkedin.com/in/${socialLinks.linkedin}`;
    icon = <Linkedin className="w-5 h-5" />;
  } else if (socialLinks?.twitter) {
    href = `https://twitter.com/${socialLinks.twitter.replace('@', '')}`;
    icon = <Twitter className="w-5 h-5" />;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group block"
    >
      <div className="flex items-center gap-4 p-4 md:p-5 bg-card/20 border border-border/20 rounded-lg transition-all duration-300 hover:bg-card/50 hover:border-primary/20">
        <img
          src={member.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'}
          alt={member.name}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0 border-2 border-primary/10"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-serif text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors truncate">
              {member.name}
            </h3>
            {icon && (
              <div className="text-muted-foreground/60 group-hover:text-primary transition-colors flex-shrink-0">
                {icon}
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground/70 font-lora">
            {member.relationship}
          </p>
        </div>

        <ArrowRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary transition-all flex-shrink-0 group-hover:translate-x-0.5" />
      </div>
    </a>
  );
}

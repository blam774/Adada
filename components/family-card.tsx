'use client';

import { FamilyMember } from '@/data/family-tree';
import { Instagram, Linkedin, Twitter, Link as LinkIcon } from 'lucide-react';

interface FamilyCardProps {
  member: FamilyMember;
}

export function FamilyCard({ member }: FamilyCardProps) {
  return (
    <div className="group">
      <div className="glass-card animated-border glow p-6 md:p-8">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={member.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'}
            alt={member.name}
            className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-primary/60 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2"
          />
        </div>

        {/* Content Section */}
        <div className="text-center space-y-3">
          <div>
            <h3 className="text-lg md:text-xl font-semibold fancy-title">
              {member.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {member.relationship}
            </p>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span>{member.location}</span>
          </div>

          {/* Bio */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {member.bio}
          </p>

          {/* Social Links */}
          {member.socials && (
            <div className="flex items-center justify-center gap-4 pt-3">
              {member.socials.instagram && (
                <a
                  href={`https://instagram.com/${member.socials.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-125 duration-300"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {member.socials.linkedin && (
                <a
                  href={`https://linkedin.com/in/${member.socials.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-125 duration-300"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {member.socials.twitter && (
                <a
                  href={`https://twitter.com/${member.socials.twitter.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-125 duration-300"
                  title="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { familyTree, ProofLink } from '@/data/family-tree';

import { CompaniesSection } from './companies-section';
import { PhotoGallery } from './photo-gallery';
import { ExternalLink, Images, Eye } from 'lucide-react';

function useViewCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    // Incrementa a cada page load (F5 ou navegacao)
    fetch('/api/views', { method: 'POST' })
      .then(res => res.json())
      .then(data => setViews(data.views))
      .catch(() => setViews(0));
  }, []);

  return views;
}

export function Header() {
  const joaoPedro = familyTree.find((member) => member.id === 'self');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const views = useViewCounter();
  // Sanitize bio text - fix any broken unicode characters (U+FFFD replacement chars)
  const sanitizeBio = (text: string): string => {
    // Replace U+FFFD (replacement character) sequences with correct Portuguese chars
    // The broken patterns come from encoding issues with accented characters
    let fixed = text;
    // Fix known broken patterns based on context
    fixed = fixed.replace(/j[\uFFFD]+\s*tinha/g, 'já tinha');
    fixed = fixed.replace(/frente\s*[\uFFFD]+\s*praia/g, 'frente à praia');
    fixed = fixed.replace(/car[\uFFFD]+ncia\s*emocio[\uFFFD]*nal/g, 'carência emocional');
    fixed = fixed.replace(/emocio[\uFFFD]+nal/g, 'emocional');
    fixed = fixed.replace(/car[\uFFFD]+ncia/g, 'carência');
    fixed = fixed.replace(/No\s*m[\uFFFD]+s\s/g, 'No mês ');
    fixed = fixed.replace(/psicol[\uFFFD]+gica/g, 'psicológica');
    fixed = fixed.replace(/come[\uFFFD]+ou/g, 'começou');
    fixed = fixed.replace(/dep[\uFFFD]+sito/g, 'depósito');
    fixed = fixed.replace(/depress[\uFFFD]+o/g, 'depressão');
    fixed = fixed.replace(/interrup[\uFFFD]+[\uFFFD]*o/g, 'interrupção');
    fixed = fixed.replace(/Vit[\uFFFD]+ria/g, 'Vitória');
    fixed = fixed.replace(/m[\uFFFD]+e/g, 'mãe');
    fixed = fixed.replace(/al[\uFFFD]+m/g, 'além');
    fixed = fixed.replace(/tr[\uFFFD]+s/g, 'trás');
    fixed = fixed.replace(/f[\uFFFD]+sico/g, 'físico');
    fixed = fixed.replace(/psicol[\uFFFD]+gico/g, 'psicológico');
    // Generic: remove any remaining U+FFFD characters
    fixed = fixed.replace(/\uFFFD/g, '');
    return fixed;
  };

  // Bio uses literal \n\n (backslash-n) in single-quoted strings, not actual newlines
  const rawBio = joaoPedro?.bio ? sanitizeBio(joaoPedro.bio) : '';
  const bioSections = rawBio.split(/\\n\\n|\n\n/).filter(Boolean);
  const proofLinks = joaoPedro?.proofLinks || [];

  // Funcao para realcar nomes e adicionar proof links - returns React elements
  const patterns = [
    { text: 'João Pedro Medeiros Morais', className: 'font-bold text-primary' },
    { text: 'José Antônio Pereira', className: 'font-bold text-primary' },
    { text: 'Adelino Pereira', className: 'font-bold text-accent' },
    { text: 'Marcos Cesar Pereira de Morais', className: 'font-bold text-accent' },
    { text: 'Antonio Carlos Tenórios de Medeiros', className: 'font-bold text-accent' },
    { text: 'Julio Cesar Pereira de Morais', className: 'font-bold text-primary' },
    { text: 'Lucilaine Aparecida Tenório de Medeiros', className: 'font-bold text-primary' },
    { text: 'Art e Som', className: 'font-semibold text-accent' },
    { text: 'Aegea Saneamento', className: 'font-semibold text-primary' },
    { text: 'Futura Eventos', className: 'font-semibold text-accent' },
    { text: 'Campo Grande', className: 'font-semibold text-primary' },
    { text: 'UCDB', className: 'font-semibold text-accent' },
    { text: 'UNIDERP', className: 'font-semibold text-accent' },
    { text: 'Clínica Bairral', className: 'font-semibold text-primary' },
    { text: 'Colégio Avanço', className: 'font-semibold text-accent' },
    { text: 'Califórnia', className: 'font-semibold text-primary' },
    { text: 'Austrália', className: 'font-semibold text-primary' },
    { text: 'Andre Kochi Advogados', className: 'font-semibold text-accent' },
  ];

  const highlightText = (text: string): React.ReactNode[] => {
    // Build a single regex that matches any of the patterns (longest first to avoid partial matches)
    const sortedPatterns = [...patterns].sort((a, b) => b.text.length - a.text.length);
    const escapedKeywords = sortedPatterns.map(p => p.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const combinedRegex = new RegExp(`(${escapedKeywords.join('|')})`, 'g');

    const patternMap = new Map(sortedPatterns.map(p => [p.text, p.className]));

    const parts = text.split(combinedRegex);
    return parts.map((part, i) => {
      const cls = patternMap.get(part);
      if (cls) {
        return <span key={i} className={cls}>{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const getProofLinksForSection = (section: string) => {
    return proofLinks.filter(link => section.includes(link.keyword));
  };

  return (
    <>
      {/* Hero */}
      <div className="relative flex items-center justify-center py-12 md:py-16">
        {/* View Counter */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 border border-primary/30 backdrop-blur-md shadow-lg">
          <Eye className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono font-semibold text-foreground">
            {views !== null ? views.toLocaleString('pt-BR') : '...'}
          </span>
        </div>
        <div className="w-full max-w-2xl px-4 sm:px-6 flex flex-col items-center text-center">
          <div className="relative group mb-8 md:mb-10">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-primary/60 via-yellow-600/40 to-amber-400/40 blur-lg opacity-60 group-hover:scale-110 group-hover:opacity-90 transition-all duration-500"></div>
            <img
              src={joaoPedro?.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'}
              alt="Profile"
              className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border-4 border-primary/40 shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2"
              style={{ zIndex: 1, position: 'relative' }}
            />
          </div>
          <div className="space-y-3 md:space-y-4">
            <div>
              <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight tracking-tight whitespace-nowrap">
                <span className="fancy-title animate-gradient-move">
                  {(() => {
                    const name = joaoPedro?.name || 'João Pedro Medeiros Morais';
                    const parts = name.split(' ');
                    const half = Math.ceil(parts.length / 2);
                    return parts.slice(0, half).join(' ');
                  })()}
                </span>
                <span className="text-gray-400">{' '}
                  {(() => {
                    const name = joaoPedro?.name || 'João Pedro Medeiros Morais';
                    const parts = name.split(' ');
                    const half = Math.ceil(parts.length / 2);
                    return parts.slice(half).join(' ');
                  })()}
                </span>
              </h1>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <div className="w-12 h-px bg-primary/30"></div>
              <p className="text-sm md:text-base font-lora italic text-muted-foreground">
                {joaoPedro?.location}
              </p>
              <div className="w-12 h-px bg-primary/30"></div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-5 pt-5">
              {/* Gallery */}
              <button
                onClick={() => setGalleryOpen(true)}
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-border/40 bg-card/40 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="Abrir galeria de fotos"
              >
                <Images className="w-5 h-5 transition-transform group-hover:scale-110" />
              </button>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/joaopedromedeiros"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-border/40 bg-card/40 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@joaopedromedeiros"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-border/40 bg-card/40 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.75a8.18 8.18 0 004.77 1.52V6.84a4.84 4.84 0 01-1-.15z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Gallery Lightbox */}
      <PhotoGallery open={galleryOpen} onClose={() => setGalleryOpen(false)} />

      {/* YouTube Player */}
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 pb-10">
        <div className="w-full aspect-video rounded-lg overflow-hidden border border-border/30 shadow-lg bg-black">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/JjHX6S8RTsE?modestbranding=1&rel=0"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Companies */}
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6">
        {joaoPedro && <CompaniesSection member={joaoPedro} />}
      </div>

      {/* Bio */}
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-20 border-t border-border/30">
        <div className="space-y-8">
          {bioSections.map((section, idx) => {
            const sectionLinks = getProofLinksForSection(section);

            return (
              <div key={idx} className="group/paragraph relative">
                {/* Paragrafo com proof links */}
                <div className="relative pl-0 md:pl-6 border-l-0 md:border-l-2 border-transparent group-hover/paragraph:border-primary/20 transition-colors">
                  <p className="text-base md:text-lg text-foreground leading-relaxed md:leading-8 font-lora text-justify">
                    {highlightText(section)}
                  </p>

                  {/* Proof links para este paragrafo */}
                  {sectionLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {sectionLinks.map((link, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-card/60 border border-border/50 rounded-md text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Espaco para imagem do extrato */}
                {section.includes('1.800.000') && (
                  <div className="my-10 w-full">
                    <div className="w-full bg-card/40 border border-border/30 rounded-lg overflow-hidden">
                      <img
                        src="/extrato.jpeg"
                        alt="Extrato Bancario"
                        className="w-full h-auto object-contain"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const placeholder = target.nextElementSibling as HTMLElement;
                          if (placeholder) placeholder.style.display = 'flex';
                        }}
                      />
                      <div className="hidden items-center justify-center min-h-64 p-8">
                        <div className="text-center space-y-3">
                          <div className="w-14 h-14 mx-auto rounded-full bg-muted/30 flex items-center justify-center">
                            <svg className="w-7 h-7 text-muted-foreground/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91M3.75 21h16.5a1.5 1.5 0 001.5-1.5V5.25a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v14.25a1.5 1.5 0 001.5 1.5z" />
                            </svg>
                          </div>
                          <p className="text-sm text-muted-foreground font-lora">Extrato Bancario</p>
                          <p className="text-xs text-muted-foreground/40">Adicione em /public/extrato.jpeg</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>


      </div>
    </>
  );
}

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Calendar, ExternalLink, ImageOff, X } from 'lucide-react';
import { ProjectItem } from '../types';
import { useSiteContent } from '../context/SiteContentContext';
import tradesProofImg from '../assets/images/trades_project_proof_1795719552482.jpg';
import restaurantProofImg from '../assets/images/restaurant_project_proof_1795719552823.jpg';

interface WorkGridProps {
  onBookSimilar?: (packageName: string, estimatedPrice: number) => void;
}

const LOCAL_PROJECT_IMAGES: Record<string, string> = {
  'trades-demo': tradesProofImg,
  'restaurant-demo': restaurantProofImg,
};

export const WorkGrid: React.FC<WorkGridProps> = ({ onBookSimilar }) => {
  const { content } = useSiteContent();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const projectsList = content.projects || [];

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const resolveImageSrc = (project: ProjectItem) => {
    if (LOCAL_PROJECT_IMAGES[project.id]) {
      return LOCAL_PROJECT_IMAGES[project.id];
    }
    if (project.image.includes('trades_project_proof')) return tradesProofImg;
    if (project.image.includes('restaurant_project_proof')) return restaurantProofImg;
    return project.image;
  };

  const getExternalUrl = (project: ProjectItem): string | null => {
    if (project.link && project.link.startsWith('http')) {
      return project.link;
    }
    if (project.id === 'neural-canvas') return 'https://bayviewmalldsn.netlify.app/';
    if (project.id === 'prism-experience') return 'https://rk-salon.netlify.app/';
    return null;
  };

  const handleBookFromProject = () => {
    if (onBookSimilar) {
      onBookSimilar('Basic Web Design Package (from $1,000)', 1000);
    }
    setSelectedProject(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="section relative z-10 container-custom">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="section-tag">Selected Work &amp; Industry Proof</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text)] text-balance">
            Hair, Salon, Trades &amp; Restaurants
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] font-light mt-3 max-w-2xl">
            Live client builds alongside Week 1 trades and restaurant demos built to book service calls, appointments, and table reservations.
          </p>
        </div>
      </div>

      {/* Projects Grid Layout (2x2 balanced proof grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsList.map((project) => {
          const imgSrc = resolveImageSrc(project);
          const hasFailed = !!failedImages[project.id];
          return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-xl overflow-hidden cursor-pointer bg-neutral-900 border border-[var(--glass-border)] hover:border-[var(--accent)]/40 transition-all duration-300 shadow-xl min-h-[340px] sm:min-h-[380px]"
            >
              {/* Background Image with fallback */}
              {!hasFailed ? (
                <img
                  src={imgSrc}
                  alt={project.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [project.id]: true }))}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 flex flex-col items-center justify-center p-6 text-center">
                  <ImageOff className="w-8 h-8 text-blue-400/70 mb-2" />
                  <span className="font-display text-lg font-semibold text-white">{project.name}</span>
                </div>
              )}

              {/* Measured Gradient Scrim for >=4.5:1 Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15 p-6 sm:p-8 flex flex-col justify-end transition-opacity duration-300">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-medium mb-1.5">
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span className="text-gray-300">{project.year}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {project.name}
                  </h3>
                  <div className="p-2.5 rounded-full bg-black/60 border border-white/20 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-black transition-all shrink-0">
                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                  </div>
                </div>
                {project.outcome && (
                  <p className="text-xs font-mono text-emerald-300 mt-1.5">
                    {project.outcome}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-gray-300 line-clamp-2 mt-2 font-light">
                  {project.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Portal Modal for Project Detail */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.name}
          >
            <div
              className="glass-card w-full max-w-3xl max-h-[90vh] flex flex-col p-6 sm:p-8 relative bg-[var(--bg-alt)] border border-[var(--accent)]/30 rounded-2xl shadow-2xl overflow-y-auto animate-scaleUp"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-[var(--accent)] hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-56 sm:h-72 w-full rounded-xl overflow-hidden mb-6 shrink-0 bg-neutral-900">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={resolveImageSrc(selectedProject)}
                    alt={selectedProject.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [selectedProject.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 to-blue-950 flex items-center justify-center">
                    <span className="font-display text-xl font-bold text-white">{selectedProject.name}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold">{selectedProject.name}</h3>
                  </div>
                  <span className="font-mono text-xs text-gray-300 tabular-nums">{selectedProject.year}</span>
                </div>
              </div>

              {selectedProject.outcome && (
                <div className="text-xs font-mono text-[var(--accent)] mb-3">
                  {selectedProject.outcome}
                </div>
              )}

              <p className="text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--text-dim)] mb-6">
                {selectedProject.tags.map((tag, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag}</span>
                  </React.Fragment>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[var(--glass)] border border-[var(--glass-border)] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="text-[var(--text-muted)]">
                  Built on our <strong className="text-[var(--text)]">Launch in 7 Days</strong> framework
                </span>
                <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
                  Basic Package: from $1,000 CAD
                </span>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-[var(--glass-border)] mt-auto gap-4 flex-wrap">
                <div className="flex flex-wrap items-center gap-3">
                  {getExternalUrl(selectedProject) ? (
                    <>
                      <a
                        href={getExternalUrl(selectedProject) as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[var(--bg)] bg-[var(--accent)] px-6 py-3 rounded-full hover:shadow-[0_0_20px_var(--accent-glow)] transition-all cursor-pointer font-bold whitespace-nowrap shrink-0"
                      >
                        <span>Visit Project Site</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={handleBookFromProject}
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[var(--text)] border border-[var(--glass-border)] hover:border-[var(--accent)] px-5 py-3 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Discovery Call</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={handleBookFromProject}
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[var(--bg)] bg-[var(--accent)] px-6 py-3 rounded-full hover:shadow-[0_0_20px_var(--accent-glow)] transition-all cursor-pointer font-bold whitespace-nowrap shrink-0"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book a Discovery Call (From $1,000)</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close Case Study"
                  className="px-5 py-2.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer rounded-lg hover:bg-white/10 border border-transparent hover:border-[var(--glass-border)] whitespace-nowrap shrink-0"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  INSTAGRAM_GALLERY,
  LANDMARK_PROJECTS,
  LandmarkProject,
} from '../data/newonData';
import {
  Reveal,
  SAMARA_EASE,
  SmartImage,
  StaggerGrid,
  staggerItemVariants,
  TextReveal,
} from './MotionPrimitives';

interface ProjectsAndJournalSectionProps {
  onSelectProject: (project: LandmarkProject) => void;
}

export function ProjectsAndJournalSection({
  onSelectProject,
}: ProjectsAndJournalSectionProps) {
  const [viewMode, setViewMode] = useState<'projects' | 'field'>('projects');

  return (
    <section
      id="projects"
      className="bg-[#fdfdf7] text-[#000000] py-16 sm:py-20 md:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header + Clean Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 md:mb-16">
          <div className="max-w-[640px]">
            <Reveal yOffset={10}>
              <p className="samara-caption text-[#666666] mb-3">
                Portfolio &amp; Architectural Journal
              </p>
            </Reveal>
            <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000]">
              Completed landmark projects across Pakistan.
            </TextReveal>
          </div>

          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Switch between Landmark Projects and Field Notes"
              className="self-start md:self-auto inline-flex items-center gap-1 p-1 rounded-[12px] bg-black/[0.04]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'projects'}
                onClick={() => setViewMode('projects')}
                className={`px-4 py-2 rounded-[9px] text-[13px] tracking-[-0.01em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'projects'
                    ? 'bg-[#fdfdf7] text-[#000000] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]'
                    : 'text-[#666666] hover:text-[#000000]'
                }`}
              >
                Landmark Projects
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'field'}
                onClick={() => setViewMode('field')}
                className={`px-4 py-2 rounded-[9px] text-[13px] tracking-[-0.01em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'field'
                    ? 'bg-[#fdfdf7] text-[#000000] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]'
                    : 'text-[#666666] hover:text-[#000000]'
                }`}
              >
                Field Notes (@newon.pk)
              </button>
            </div>
          </Reveal>
        </div>

        {/* Content Switch */}
        <AnimatePresence mode="wait">
          {viewMode === 'projects' ? (
            <motion.div
              key="projects-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: SAMARA_EASE }}
            >
              <StaggerGrid
                staggerDelay={0.06}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8"
              >
                {LANDMARK_PROJECTS.map((project) => (
                  <motion.article
                    key={project.id}
                    variants={staggerItemVariants}
                    className="group h-full flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left flex flex-col flex-1 cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-[#181818] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] mb-4 sm:mb-5">
                        <SmartImage
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.045]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666] mb-2">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="text-[20px] sm:text-[21px] leading-[1.2] tracking-[-0.025em] font-light text-[#000000] group-hover:text-[#179b46] transition-colors duration-150 mb-2.5">
                        {project.title}
                      </h3>

                      <p className="samara-caption text-[#666666] mb-4 flex-1">
                        {project.summary}
                      </p>

                      <span className="inline-flex items-center gap-1.5 text-[14px] text-[#179b46] tracking-[-0.01em]">
                        <span>Read project study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </motion.article>
                ))}
              </StaggerGrid>
            </motion.div>
          ) : (
            <motion.div
              key="field-notes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: SAMARA_EASE }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                {INSTAGRAM_GALLERY.map((shot) => (
                  <figure
                    key={shot.id}
                    className="group rounded-[12px] overflow-hidden bg-[#f7f7f0] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#181818]">
                      <SmartImage
                        src={shot.image}
                        alt={shot.caption}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="p-3.5 sm:p-4 text-[12px] sm:text-[13px] leading-[1.4] text-[#666666]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}

                {/* Editorial Follow Card */}
                <a
                  href="https://instagram.com/newon.pk"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[12px] bg-[#f5f2de] p-5 sm:p-6 flex flex-col justify-between shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] hover:shadow-[rgba(0,0,0,0.08)_0px_2px_10px_0px] transition-shadow"
                >
                  <div>
                    <p className="samara-caption text-[#666666] mb-2 sm:mb-3">Instagram</p>
                    <h3 className="text-[20px] sm:text-[26px] leading-[1.14] tracking-[-0.03em] font-light text-[#000000] mb-2 sm:mb-3">
                      @newon.pk
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-[1.45] text-[#666666]">
                      Live commissioning clips, stretch-ceiling installations, and
                      evening facade tests from our field engineers.
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] text-[#179b46]">
                    <span>Follow studio feed</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

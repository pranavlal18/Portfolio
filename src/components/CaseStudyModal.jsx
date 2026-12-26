import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ExternalLink, Lock, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ink-box rounded-lg w-full max-w-2xl max-h-[88vh] overflow-y-auto shadow-[8px_8px_0_#0E0E10]"
          >
            {project.image && (
              <div
                className={`relative h-48 sm:h-56 overflow-hidden border-b-2 border-[var(--ink)] ${
                  project.id === 'bingetime'
                    ? 'bg-[#F3F0E8] p-6'
                    : project.id === 'fridge'
                    ? 'bg-[#245C45] p-4'
                    : project.id === 'expense'
                    ? 'bg-[#F4FAF7] p-4'
                    : project.id === 'ssc-wall'
                    ? 'bg-[#1E54E7] p-6'
                    : project.id === 'focuslog'
                    ? 'bg-[#13161B] p-3'
                    : project.id === 'dudhwala'
                    ? 'bg-[#2C3B4D] p-3'
                    : 'bg-[#0E0E10]'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.isLogo ? 'object-contain' : 'object-cover'}`}
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0E0E10]/85 text-[#FAF8F2] border border-white/40 flex items-center justify-center cursor-pointer hover:bg-[#FF5719] hover:text-[#0E0E10] transition-colors focus-ring"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {(project.badges || project.tags)?.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-ui text-xs font-bold px-2 py-0.5 rounded bg-[#E3F545] text-[#0E0E10] border border-[#0E0E10]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 id="case-modal-title" className="font-display text-3xl sm:text-4xl leading-none">
                    {project.title}
                  </h3>
                </div>
                {!project.image && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="btn-outline-zine p-2 focus-ring"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-soft)]">
                {project.summary}
              </p>

              {project.pipeline && (
                <div>
                  <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
                    System Pipeline
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.pipeline.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1.5 max-w-full">
                        <span className="font-mono-ui text-xs px-2.5 py-1 rounded bg-[var(--paper-2)] border border-[var(--ink)]">
                          {step}
                        </span>
                        {i < project.pipeline.length - 1 && (
                          <ArrowRight size={13} className="text-[var(--orange)] shrink-0" />
                        )}
                      </span>
                    ))}
                  </div>
                  {project.pipelineBranch && (
                    <div className="mt-2.5 pl-3 border-l-2 border-dashed border-[var(--cobalt)] flex flex-wrap items-center gap-1.5 text-xs font-mono-ui">
                      <ArrowDownRight size={14} className="text-[var(--cobalt)] shrink-0" />
                      <span className="text-[var(--muted)]">from {project.pipelineBranch.from}:</span>
                      <span className="px-2.5 py-1 rounded bg-[var(--ai-tint)] text-[var(--ink)] border border-[var(--ink)] font-semibold">
                        {project.pipelineBranch.label}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {project.highlights && (
                <div>
                  <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5 text-sm leading-relaxed">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[var(--orange)] font-bold">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.stack && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-ui text-xs px-2 py-0.5 rounded border border-[var(--rule)] bg-[var(--paper-2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--rule)]">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-zine focus-ring"
                  >
                    <FaGithub size={15} />
                    View GitHub Repo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono-ui text-xs font-bold px-3.5 py-2.5 rounded border-[1.5px] border-[var(--ink)] bg-[var(--paper-2)] text-[var(--muted)]">
                    <Lock size={13} />
                    Private Repository
                  </span>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-zine focus-ring"
                  >
                    <ExternalLink size={15} />
                    Open Live App
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

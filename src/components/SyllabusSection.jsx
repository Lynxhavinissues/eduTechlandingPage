import React, { useEffect, useRef } from 'react'
import './SyllabusSection.css'

const SYLLABUS_BOOKS = [
  { id: 'python', title: 'Python Programming', paper: '#f97316', ink: '#18181b', height: 292 },
  { id: 'dbms', title: 'Database Management Systems', paper: '#1c1c1e', ink: '#f4f4f5', height: 292 },
  { id: 'system-design', title: 'System Design', paper: '#10346e', ink: '#f8fafc', height: 292 },
  { id: 'fastapi', title: 'Backend Engineering with FastAPI', paper: '#581c87', ink: '#faf5ff', height: 292 },
  { id: 'intro-ai', title: 'Introduction to Artificial Intelligence', paper: '#6d28d9', ink: '#f5f3ff', height: 292 },
  { id: 'ml', title: 'Machine Learning', paper: '#7f1d28', ink: '#fff1f2', height: 292 },
  { id: 'deep-learning', title: 'Deep Learning', paper: '#5c1919', ink: '#fef2f2', height: 292 },
  { id: 'llm', title: 'Large Language Models', paper: '#0f5c24', ink: '#f0fdf4', height: 292 },
  { id: 'prompt-eng', title: 'Prompt Engineering & LLM Integration', paper: '#065252', ink: '#f0fdfa', height: 292 },
  { id: 'rag', title: 'Retrieval-Augmented Generation (RAG)', paper: '#59371e', ink: '#fef3c7', height: 292 },
  { id: 'agentic-ai', title: 'Agentic AI', paper: '#0f766e', ink: '#f0fdfa', height: 292 },
  { id: 'mlops', title: 'Deployment, MLOps & LLMOps', paper: '#1b2969', ink: '#eff6ff', height: 292 },
  { id: 'ai-security', title: 'AI Security & Quality Engineering', paper: '#631545', ink: '#fdf2f8', height: 292 },
  { id: 'git', title: 'Version Control with Git & GitHub', paper: '#272578', ink: '#eef2ff', height: 292 },
]

export default function SyllabusSection() {
  const shelfRef = useRef(null)

  useEffect(() => {
    const el = shelfRef.current
    if (!el) return
    let destroyed = false
    let initialized = false

    const boot = () => {
      if (initialized || destroyed) return
      initialized = true
      import('../grokipedia/most-read-shelf.astro_astro_type_script_index_0_lang.CNJkIQxx.js')
        .then(({ initMostReadShelf }) => {
          if (destroyed) return
          return initMostReadShelf(el)
        })
        .catch(() => {
          if (!destroyed) el.removeAttribute('data-gl')
        })
    }

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                io.disconnect()
                boot()
              }
            },
            { rootMargin: '600px 0px' }
          )
        : null

    if (io) {
      io.observe(el)
    } else {
      boot()
    }

    return () => {
      destroyed = true
      io?.disconnect()
      try {
        el.shelfBook?.destroy()
      } catch {
        // ignore
      }
    }
  }, [])

  return (
    <section className="syllabus-section" id="syllabus">
      <div className="syllabus-card">
        <div className="syllabus-header">
          <h2 className="syllabus-title">See What You&apos;ll Learn</h2>
          <p className="syllabus-subtitle">
            Get a quick overview of course modules, topics, and learning outcomes
          </p>
        </div>

        <div ref={shelfRef} className="most-read-shelf syllabus-shelf">
          <div className="shelf-navigation sr-only" aria-hidden="true">
            <button type="button" className="shelf-nav" data-shelf-prev aria-label="Previous books">
              ←
            </button>
            <button type="button" className="shelf-nav" data-shelf-next aria-label="Next books">
              →
            </button>
          </div>

          <p className="sr-only" id="shelf-instructions">
            Select a book to present its cover. Use the arrow keys to browse, or Escape to put a book back.
          </p>

          <div className="shelf-viewport">
            <div className="shelf-wrap" tabIndex={0} aria-label="Course curriculum books">
              <ol className="shelf-row" role="list">
                {SYLLABUS_BOOKS.map((book, idx) => (
                  <li
                    key={book.id}
                    className="shelf-item"
                    style={{
                      '--d': '42px',
                      '--h': `${book.height}px`,
                      '--paper': book.paper,
                      '--ink': book.ink,
                    }}
                  >
                    <a
                      className="shelf-link"
                      href={`#module-${book.id}`}
                      aria-label={book.title}
                      data-title={book.title}
                      data-reads=""
                      data-rank={String(idx + 1).padStart(2, '0')}
                      data-paper={book.paper}
                      data-ink={book.ink}
                      data-material="woven-cloth"
                      data-depth="42"
                      data-height={String(book.height)}
                    >
                      <span className="shelf-spine" aria-hidden="true">
                        <span className="shelf-spine-title">{book.title}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="shelf-plank" aria-hidden="true" />
            </div>
          </div>

          <div className="shelf-label" aria-live="polite">
            <div className="shelf-label-stage">
              <div className="shelf-label-copy">
                <span className="shelf-label-rank" data-label-rank />
                <span className="shelf-label-title" data-label-title />
                <span className="shelf-label-reads sr-only" data-label-reads />
              </div>
            </div>
            <div className="shelf-label-actions" aria-hidden="true">
              <a className="shelf-label-cta" data-label-cta>
                View module
              </a>
              <button type="button" className="shelf-return" data-shelf-return>
                Put back
              </button>
            </div>
          </div>

          <div className="sr-only" role="status" aria-live="polite" data-shelf-announcement />
        </div>

        <div className="syllabus-footer">
          <a
            href="/assets/Gen%20AI%20Cohort%20Syllabus.pdf"
            download="Gen AI Cohort Syllabus.pdf"
            className="syllabus-cta"
          >
            Download full Syllabus
          </a>
        </div>
      </div>
    </section>
  )
}

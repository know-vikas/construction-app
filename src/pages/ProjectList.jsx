import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS, STATUS_FILTERS, STATUS_CONFIG } from '../constants'

export default function ProjectList() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const navigate = useNavigate()

  const filtered = PROJECTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    return matchSearch && matchStatus
  })

  const counts = {
    all: PROJECTS.length,
    active: PROJECTS.filter(p => p.status === 'active').length,
    'on-hold': PROJECTS.filter(p => p.status === 'on-hold').length,
    completed: PROJECTS.filter(p => p.status === 'completed').length,
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-7 bg-brand-500 rounded-full" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-concrete-900 dark:text-white">
              Projects
            </h1>
          </div>
          <p className="text-concrete-500 dark:text-concrete-400 ml-4 text-sm">
            {PROJECTS.length} active construction sites
          </p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-concrete-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search projects or locations..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Status filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {STATUS_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                  statusFilter === f
                    ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30'
                    : 'bg-concrete-100 dark:bg-concrete-800 text-concrete-600 dark:text-concrete-400 hover:bg-concrete-200 dark:hover:bg-concrete-700'
                }`}
              >
                {f === 'all' ? 'All' : STATUS_CONFIG[f]?.label} 
                <span className="ml-1.5 opacity-70">({counts[f]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-16 h-16 bg-concrete-100 dark:bg-concrete-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-concrete-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="font-display font-semibold text-concrete-700 dark:text-concrete-300">No projects found</p>
            <p className="text-sm text-concrete-400 mt-1">Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); setStatusFilter('all') }} className="btn-secondary mt-4 text-sm py-2">
              Clear filters
            </button>
          </div>
        )}

        {/* FAB - New DPR */}
        <button
          onClick={() => navigate('/dpr')}
          className="fixed bottom-6 right-6 btn-primary flex items-center gap-2 shadow-xl shadow-brand-500/30"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">New DPR</span>
        </button>
      </main>
    </div>
  )
}

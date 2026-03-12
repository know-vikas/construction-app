import { useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Toast from '../components/Toast'
import { PROJECTS, WEATHER_OPTIONS } from '../constants'
import { validateDPRForm } from '../utils/validation'

const today = new Date().toISOString().split('T')[0]

export default function DPRForm() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const fileInputRef = useRef()

  const [form, setForm] = useState({
    projectId: projectId || '',
    date: today,
    weather: '',
    description: '',
    workerCount: '',
  })
  const [errors, setErrors] = useState({})
  const [photos, setPhotos] = useState([]) // [{file, preview}]
  const [toast, setToast] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: null }))
  }

  const handlePhotoSelect = (e) => {
    const files = Array.from(e.target.files)
    const remaining = 3 - photos.length
    if (remaining <= 0) return

    const selected = files.slice(0, remaining)
    const newPhotos = selected.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }))
    setPhotos(prev => [...prev, ...newPhotos])
    e.target.value = ''
  }

  const removePhoto = (index) => {
    setPhotos(prev => {
      URL.revokeObjectURL(prev[index].preview)
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validateDPRForm(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      // Scroll to first error
      const firstErrKey = Object.keys(errs)[0]
      document.getElementById(firstErrKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubmitting(false)

    setToast({ message: 'DPR submitted successfully! Report saved.', type: 'success' })

    // Reset form
    setTimeout(() => {
      setForm({ projectId: '', date: today, weather: '', description: '', workerCount: '' })
      setPhotos([])
    }, 400)
  }

  const selectedProject = PROJECTS.find(p => String(p.id) === String(form.projectId))

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Back button + header */}
        <div className="mb-6 animate-slide-up">
          <button
            onClick={() => navigate('/projects')}
            className="flex items-center gap-1.5 text-sm text-concrete-500 hover:text-brand-500 transition-colors mb-4 group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </button>
          <div className="flex items-center gap-3">
            <div className="w-1 h-7 bg-brand-500 rounded-full" />
            <div>
              <h1 className="font-display text-2xl font-bold text-concrete-900 dark:text-white">
                Daily Progress Report
              </h1>
              {selectedProject && (
                <p className="text-sm text-concrete-500 dark:text-concrete-400 mt-0.5">
                  {selectedProject.name}
                </p>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="card p-6 space-y-6">

            {/* Project Select */}
            <div>
              <label className="label" htmlFor="projectId">Project *</label>
              <select
                id="projectId"
                name="projectId"
                value={form.projectId}
                onChange={handleChange}
                className={`input-field ${errors.projectId ? 'error' : ''}`}
              >
                <option value="">Select a project...</option>
                {PROJECTS.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              {errors.projectId && <p className="error-msg">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                {errors.projectId}
              </p>}
            </div>

            {/* Date + Weather Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label" htmlFor="date">Date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  max={today}
                  className={`input-field ${errors.date ? 'error' : ''}`}
                />
                {errors.date && <p className="error-msg">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {errors.date}
                </p>}
              </div>

              <div>
                <label className="label" htmlFor="weather">Weather Condition *</label>
                <select
                  id="weather"
                  name="weather"
                  value={form.weather}
                  onChange={handleChange}
                  className={`input-field ${errors.weather ? 'error' : ''}`}
                >
                  <option value="">Select weather...</option>
                  {WEATHER_OPTIONS.map(w => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
                {errors.weather && <p className="error-msg">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {errors.weather}
                </p>}
              </div>
            </div>

            {/* Work Description */}
            <div>
              <label className="label" htmlFor="description">Work Description *</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Describe the work carried out today in detail..."
                value={form.description}
                onChange={handleChange}
                className={`input-field resize-none ${errors.description ? 'error' : ''}`}
              />
              <div className="flex justify-between items-start mt-1">
                {errors.description ? (
                  <p className="error-msg">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                    {errors.description}
                  </p>
                ) : <span />}
                <span className={`text-xs ml-auto ${form.description.length < 10 ? 'text-concrete-400' : 'text-emerald-500'}`}>
                  {form.description.length} chars
                </span>
              </div>
            </div>

            {/* Worker Count */}
            <div>
              <label className="label" htmlFor="workerCount">Worker Count *</label>
              <div className="relative">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-concrete-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  id="workerCount"
                  name="workerCount"
                  type="number"
                  min="1"
                  max="1000"
                  placeholder="Number of workers on site"
                  value={form.workerCount}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.workerCount ? 'error' : ''}`}
                />
              </div>
              {errors.workerCount && <p className="error-msg">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                {errors.workerCount}
              </p>}
            </div>

            {/* Photo Upload */}
            <div>
              <label className="label">
                Site Photos
                <span className="font-normal text-concrete-400 ml-1">(up to 3 images)</span>
              </label>

              {/* Thumbnails */}
              {photos.length > 0 && (
                <div className="flex gap-3 mb-3 flex-wrap">
                  {photos.map((photo, idx) => (
                    <div key={idx} className="relative group">
                      <img
                        src={photo.preview}
                        alt={photo.name}
                        className="w-24 h-24 object-cover rounded-xl border-2 border-concrete-200 dark:border-concrete-700"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(idx)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <p className="text-xs text-concrete-400 mt-1 w-24 truncate">{photo.name}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload zone */}
              {photos.length < 3 && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoSelect}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-concrete-200 dark:border-concrete-700 hover:border-brand-400 dark:hover:border-brand-500 rounded-xl p-6 flex flex-col items-center gap-2 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-concrete-100 dark:bg-concrete-800 group-hover:bg-brand-50 dark:group-hover:bg-brand-900/20 rounded-xl flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5 text-concrete-400 group-hover:text-brand-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-concrete-500 dark:text-concrete-400">
                      <span className="text-brand-500 font-semibold">Click to upload</span> photos
                    </p>
                    <p className="text-xs text-concrete-400">
                      PNG, JPG, WEBP up to 10MB · {3 - photos.length} slot{3 - photos.length !== 1 ? 's' : ''} remaining
                    </p>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-5">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Submit DPR
                </>
              )}
            </button>
          </div>
        </form>
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

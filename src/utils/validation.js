export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email) return 'Email is required'
  if (!re.test(email)) return 'Please enter a valid email address'
  return null
}

export const validatePassword = (password) => {
  if (!password) return 'Password is required'
  if (password.length < 6) return 'Password must be at least 6 characters'
  return null
}

export const validateDPRForm = (data) => {
  const errors = {}

  if (!data.projectId) errors.projectId = 'Please select a project'
  if (!data.date) errors.date = 'Date is required'
  if (!data.weather) errors.weather = 'Please select weather condition'
  if (!data.description || data.description.trim().length < 10)
    errors.description = 'Work description must be at least 10 characters'
  if (!data.workerCount || data.workerCount < 1)
    errors.workerCount = 'Worker count must be at least 1'
  if (data.workerCount > 1000)
    errors.workerCount = 'Worker count seems too high — please verify'

  return errors
}

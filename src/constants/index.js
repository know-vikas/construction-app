export const PROJECTS = [
  {
    id: 1,
    name: 'Horizon Tower – Phase 2',
    status: 'active',
    startDate: '2025-11-01',
    location: 'Bandra Kurla Complex, Mumbai',
    contractor: 'BuildRight Pvt Ltd',
    budget: '₹4.2 Cr',
    progress: 68,
  },
  {
    id: 2,
    name: 'Metro Link Bridge – Sector 7',
    status: 'active',
    startDate: '2025-09-15',
    location: 'Navi Mumbai, Maharashtra',
    contractor: 'InfraCore Engineers',
    budget: '₹11.8 Cr',
    progress: 42,
  },
  {
    id: 3,
    name: 'Green Valley Residential Complex',
    status: 'on-hold',
    startDate: '2025-07-01',
    location: 'Thane West, Maharashtra',
    contractor: 'Sunrise Constructions',
    budget: '₹6.5 Cr',
    progress: 25,
  },
  {
    id: 4,
    name: 'City Hospital Expansion Wing',
    status: 'completed',
    startDate: '2024-03-10',
    location: 'Dadar, Mumbai',
    contractor: 'MedBuild Associates',
    budget: '₹8.9 Cr',
    progress: 100,
  },
  {
    id: 5,
    name: 'Smart Warehouse – Industrial Park',
    status: 'active',
    startDate: '2026-01-20',
    location: 'Bhiwandi, Maharashtra',
    contractor: 'LogiConstruct Ltd',
    budget: '₹2.1 Cr',
    progress: 12,
  },
]

export const STATUS_CONFIG = {
  active: { label: 'Active', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' },
  'on-hold': { label: 'On Hold', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' },
  completed: { label: 'Completed', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' },
}

export const WEATHER_OPTIONS = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Stormy', 'Foggy']

export const STATUS_FILTERS = ['all', 'active', 'on-hold', 'completed']

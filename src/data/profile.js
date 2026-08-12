/**
 * Single source of truth for every personal detail on the site.
 * Edit this file to update the portfolio — no component changes needed.
 */

export const profile = {
  firstName: 'Uzair',
  lastName: 'Tasawar',
  fullName: 'Uzair Tasawar',
  initials: 'UT',
  birthDate: '2001-04-10',
  birthDateDisplay: '10/04/2001',

  phone: '+33 7 74 74 26 93',
  phoneHref: 'tel:+33774742693',
  whatsapp: '+33 7 74 74 26 93',
  whatsappHref: 'https://wa.me/33774742693',
  email: 'uzairtasawar123@gmail.com',
  emailHref: 'mailto:uzairtasawar123@gmail.com',

  /**
   * Only the city is shown publicly. The full street address lives here for
   * your own reference — set `showFullAddress` to true if you want it rendered.
   */
  city: 'Villeurbanne',
  postalCode: '69100',
  country: 'France',
  fullAddress: '3 Av. Albert Einstein, 69100 Villeurbanne, France',
  showFullAddress: false,

  /** Portrait: drop a photo at `public/images/profile.jpg` and it appears automatically. */
  photo: '/images/profile.jpg',

  /** Optional — fill in and they show up in the footer + contact card. */
  socials: {
    linkedin: '',
    instagram: '',
  },
}

export const workplace = {
  name: 'Côté Sushi',
  city: 'Lyon',
  address: '50 Cr Vitton, 69006 Lyon, France',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=C%C3%B4t%C3%A9+Sushi+50+Cours+Vitton+69006+Lyon',
  startDate: '2025-11-01',
  startDateDisplay: '01/11/2025',
}

/**
 * Dishes he prepares daily. Images are remote by default; drop a file at the
 * `local` path and it takes priority (see README).
 */
export const specialties = [
  {
    id: 'california',
    local: '/images/california.jpg',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80',
    accent: 'salmon',
    tag: 'sushi',
  },
  {
    id: 'maki',
    local: '/images/maki.jpg',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1000&q=80',
    accent: 'ink',
    tag: 'sushi',
  },
  {
    id: 'poke',
    local: '/images/poke.jpg',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
    accent: 'matcha',
    tag: 'bowl',
  },
  {
    id: 'pokeMaracuja',
    local: '/images/poke-maracuja.jpg',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
    accent: 'gold',
    tag: 'bowl',
  },
  {
    id: 'gyoza',
    local: '/images/gyoza.jpg',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1000&q=80',
    accent: 'matcha',
    tag: 'chaud',
  },
  {
    id: 'donburi',
    local: '/images/donburi.jpg',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80',
    accent: 'salmon',
    tag: 'chaud',
  },
  {
    id: 'rice',
    local: '/images/rice.jpg',
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1000&q=80',
    accent: 'ink',
    tag: 'base',
  },
  {
    id: 'veggies',
    local: '/images/veggies.jpg',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
    accent: 'matcha',
    tag: 'base',
  },
]

/** Craft skills with a self-assessed level (0–100) driving the meters. */
export const skills = [
  { id: 'sushiRolling', level: 92, icon: 'utensils' },
  { id: 'knifeWork', level: 88, icon: 'knife' },
  { id: 'riceCooking', level: 90, icon: 'wheat' },
  { id: 'pokeAssembly', level: 94, icon: 'salad' },
  { id: 'hygiene', level: 96, icon: 'sparkles' },
  { id: 'speed', level: 89, icon: 'timer' },
  { id: 'teamwork', level: 93, icon: 'users' },
  { id: 'organisation', level: 90, icon: 'listChecks' },
]

export const languages = [
  { id: 'urdu', level: 100 },
  { id: 'english', level: 90 },
  { id: 'french', level: 70 },
  { id: 'punjabi', level: 100 },
]

export const stats = [
  { id: 'dishes', value: 20, suffix: '+' },
  { id: 'rolls', value: 1000, suffix: '+' },
  { id: 'hygiene', value: 100, suffix: '%' },
  { id: 'team', value: 1, prefix: '#' },
]

export const education = [
  {
    id: 'master',
    startDisplay: '08/09/2025',
    ongoing: true,
    icon: 'graduation',
  },
  {
    id: 'bachelor',
    startDisplay: '15/10/2019',
    endDisplay: '25/05/2023',
    ongoing: false,
    icon: 'code',
  },
]

/** Section ids used by the nav + scroll-spy, in document order. */
export const navSections = ['home', 'about', 'specialties', 'experience', 'skills', 'education', 'contact']

// Sample content for the landing page and design system gallery.
// Photos are Unsplash stock images used as placeholders, not real Mockova experts.
import arjun from '../assets/photos/expert-arjun.jpg'
import meera from '../assets/photos/expert-meera.jpg'
import daniel from '../assets/photos/expert-daniel.jpg'
import rosa from '../assets/photos/expert-rosa.jpg'
import kabir from '../assets/photos/expert-kabir.jpg'
import amara from '../assets/photos/expert-amara.jpg'
import study from '../assets/photos/scene-study-table.jpg'
import library from '../assets/photos/scene-library.jpg'
import talk from '../assets/photos/scene-conversation.jpg'

export const photos = { arjun, meera, daniel, rosa, kabir, amara, study, library, talk }

export const experts = [
  { photo: arjun, name: 'Arjun Mehta', role: 'Senior software engineer', company: 'a product company', years: 7, verified: true, rating: 4.8, reviews: 42, price: 90, nextSlot: 'Thu 12 Dec, 6:00 PM', tags: ['SDE', 'DSA', 'System design'] },
  { photo: meera, name: 'Meera Iyer', role: 'Data analyst', company: 'a fintech', years: 5, verified: true, rating: 4.9, reviews: 31, price: 80, nextSlot: 'Fri 13 Dec, 7:30 PM', tags: ['SQL', 'Excel', 'Case rounds'] },
  { photo: daniel, name: 'Daniel Fernandes', role: 'Product manager', company: 'a consumer app', years: 6, verified: true, rating: 4.6, reviews: 18, price: 100, nextSlot: null, tags: ['Product sense', 'Metrics'] },
]

export const slotDays = [
  { label: 'Thu', date: '12 Dec', slots: [{ time: '9:00 AM', state: 'soon' }, { time: '11:00 AM', state: 'booked' }, { time: '6:00 PM' }, { time: '7:30 PM' }] },
  { label: 'Fri', date: '13 Dec', slots: [{ time: '10:00 AM' }, { time: '1:00 PM', state: 'held' }, { time: '7:30 PM' }] },
  { label: 'Sat', date: '14 Dec', slots: [{ time: '9:00 AM' }, { time: '11:00 AM' }, { time: '3:00 PM' }, { time: '5:00 PM' }, { time: '8:00 PM' }] },
  { label: 'Sun', date: '15 Dec', slots: [{ time: '4:00 PM' }] },
]

export const orbitExperts = [arjun, meera, daniel, rosa, kabir, amara].map((photo) => ({ photo }))

export const navLinks = [
  { label: 'Find experts', href: '#/', current: true },
  { label: 'Resume check', href: '#resume' },
  { label: 'How it works', href: '#how' },
  { label: 'Become an expert', href: '#experts' },
]

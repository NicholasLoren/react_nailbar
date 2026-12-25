// Shared lists used by the page templates.
import { getClip } from './videos.js'

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Book Now' },
]

export const socials = [
  { href: 'https://www.instagram.com/the_nail_bar_ug', label: 'Instagram', icon: 'instagram' },
  { href: 'https://www.tiktok.com/@thenailbarug1', label: 'TikTok', icon: 'tiktok' },
  { href: 'https://wa.me/256772054361', label: 'WhatsApp', icon: 'whatsapp' },
]

export const footerPhotos = [
  '/images/gold-charm-nude-nails-01.webp',
  '/images/gold-charm-nude-nails-social.webp',
  '/images/red-french-tip-chrome-05.webp',
  '/images/red-stiletto-3d-flower-nails.webp',
  '/images/white-french-3d-flower-03.webp',
  '/images/burgundy-pink-floral-nails.webp',
  '/images/green-gold-chrome-nails.webp',
  '/images/white-glitter-french-ombre-02.webp',
  '/images/french-white-gold-floral-02.webp',
]

export const marquee = ['Manicures', 'Pedicures', 'Acrylic Nails', 'Nail Art', 'Gel Nails', 'Lash Extensions', 'Eyebrow Shaping', 'Ombre Nails']

export const heroSlides = [
  '/images/gold-charm-nude-nails-01.webp',
  '/images/red-french-tip-chrome-01.webp',
  '/images/white-glitter-french-ombre-01.webp',
  '/images/burgundy-pink-floral-nails.webp',
  '/images/green-gold-chrome-nails.webp',
  '/images/red-stiletto-3d-flower-nails.webp',
  '/images/french-white-gold-floral-01.webp',
  '/images/nude-gold-outline-heart-nails.webp',
  '/images/blush-pink-dotted-ombre-nails.webp',
  '/images/white-french-3d-flower-01.webp',
]

export const featuredServices = [
  { title: 'Manicures', subtitle: 'Beauty Bliss', image: '/images/gold-charm-nude-nails-02.webp', to: '/services/manicures' },
  { title: 'Pedicures', subtitle: 'Glamour Touch', image: '/images/42.webp', to: '/services/pedicures' },
  { title: 'Acrylic Nails', subtitle: 'Luxury Extensions', image: '/images/red-french-tip-chrome-05.webp', to: '/services/acrylic-nails' },
]

export const galleryPreview = [
  '/images/orange-pink-aura-nails-02.webp', '/images/teal-white-swirl-nails-02.webp', '/images/pink-french-red-floral-nails-02.webp',
  '/images/pastel-tropical-floral-nails-02.webp', '/images/white-french-daisy-nails-01.webp', '/images/black-white-swirl-stiletto-nails-02.webp',
]

// Homepage: featured reel in the middle, a clip either side
export const featureClip = getClip('manicure-pedicure-process')
export const sideClips = [getClip('red-french-almond-nails'), getClip('burgundy-marble-gold-nails')]

// Services page: one clip per kind of service
export const actionClips = ['milky-french-manicure', 'manicure-pedicure-process', 'red-french-almond-nails', 'burgundy-marble-gold-nails'].map(getClip)

export const values = [
  { title: 'Excellence', desc: 'The highest standards in every stroke, every finish, every detail.' },
  { title: 'Creativity', desc: 'Your nails are a canvas. We push boundaries with innovative artistry.' },
  { title: 'Luxury', desc: 'Premium products, serene atmosphere, an experience beyond ordinary.' },
  { title: 'Hygiene', desc: 'Strict sterilisation protocols. Your health is always the priority.' },
  { title: 'Personalization', desc: 'Every client is unique. We tailor every service to your vision.' },
  { title: 'Relaxation', desc: 'Step away from the hustle into a sanctuary designed for you.' },
]

export const whyUs = [
  ['Premium Products', 'Only the finest brands, carefully curated for quality and safety.'],
  ['Expert Technicians', 'Highly trained artists who are passionate about their craft.'],
  ['Hygiene Standards', 'Strict sterilisation protocols, clean tools, every time.'],
  ['Relaxing Environment', 'A calm, beautiful space designed for your total comfort.'],
  ['Affordable Luxury', 'Premium experiences at prices that welcome everyone.'],
  ['Custom Designs', 'From timeless classics to bold avant-garde, we make it yours.'],
]

export const pricingFeatures = [
  { title: 'Transparent Pricing', desc: 'No hidden fees: all prices clearly communicated before we begin.' },
  { title: 'Package Deals', desc: 'Save more with combo bundles. Mani + pedi packages for the full treat.' },
  { title: 'Loyalty Rewards', desc: 'Earn points with every visit, redeemable for free services and upgrades.' },
]

// Booking form
export const serviceOptions = ['Manicure', 'Pedicure', 'Acrylic Nails', 'Artificial Nails', 'Gel Builder Nails', 'Ombre Nails', 'Eyelashes', 'Eyebrow Shaping', 'Consultation']
export const timeOptions = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']
export const contactInfo = [
  { icon: 'pin', label: 'Location', value: 'The Cube, First Floor\nKampala, Uganda' },
  { icon: 'phone', label: 'Phone', value: '+256 772 054 361', href: 'tel:+256772054361' },
  { icon: 'mail', label: 'Email', value: 'info@thenailbarug.com', href: 'mailto:info@thenailbarug.com' },
  { icon: 'clock', label: 'Hours', value: 'Mon – Sat · 9:00 AM – 9:00 PM\nSun · 9:00 AM – 7:00 PM' },
]

// Alt text for photos that appear in no gallery or service list
export const extraAlts = {
  '/images/gold-charm-nude-nails-02.webp': 'Nude nails with gold charms',
  '/images/gold-charm-nude-nails-03.webp': 'Nude manicure with gold charm accents',
  '/images/gold-charm-nude-nails-05.webp': 'Nude nail set with gold charm details',
  '/images/gold-charm-nude-nails-social.webp': 'Nude nails with celestial gold charms',
  '/images/red-french-tip-chrome-03.webp': 'Red chrome French tip nails',
  '/images/white-french-3d-flower-03.webp': 'White French nails with a 3D flower accent',
  '/images/french-white-gold-floral-02.webp': 'White French manicure with gold floral detail',
  '/images/leopard-print-french-tips-01.webp': 'Leopard print French tip nails',
  '/images/white-french-daisy-nails-02.webp': 'White French nails with hand-painted daisies',
  '/images/pink-french-red-floral-nails-01.webp': 'Pink French nails with red flowers',
  '/images/pastel-tropical-floral-nails-01.webp': 'Pastel nails with tropical flowers',
}

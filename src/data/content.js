import { IMG } from './images.js';

export const NAV_LINKS = [
  { label: 'Shop', href: '#drop' },
  { label: 'Artists', href: '#artists' },
  { label: 'Scholarships', href: '#roots' },
  { label: 'Events', href: '#find-us' },
  { label: 'Gallery', href: '#familia' },
  { label: 'About', href: '#story' },
];

export const FOOTER_SHOP = [
  { label: 'The Drop', href: '#drop' },
  { label: 'Tiles', href: '#mercado' },
  { label: 'Tees & Sweatshirts', href: '#mercado' },
  { label: 'Leather', href: '#mercado' },
  { label: 'Aprons', href: '#mercado' },
];

export const FOOTER_COMMUNITY = [
  { label: 'Scholarships', href: '#roots' },
  { label: 'Artists', href: '#artists' },
  { label: 'Events', href: '#find-us' },
  { label: 'Wholesale', href: '#find-us' },
];

export const CONTACT = {
  email: 'goodliferoots@gmail.com',
  phoneDisplay: '(213) 214-0420',
  phoneHref: 'tel:+12132140420',
  instagram: 'https://instagram.com/goodliferoots',
  facebook: 'https://facebook.com/goodliferoots',
  etsy: 'https://etsy.com/shop/goodliferoots',
};

export const HERO_PRODUCTS = ['tree-tee', 'loteria-apron', 'casa-tile', 'leather-clutch', 'coasters'];

export const MARQUEE_TOP = ['Hand-painted tiles', 'Screen-printed tees', 'Tooled leather', 'Sarape aprons', 'Calavera coasters'];
export const MARQUEE_BOTTOM = ['hecho a mano', 'one of a kind', 'hecho en LA', 'since 1998'];

export const COLLECTIONS = [
  { id: 'tiles', label: 'Tiles', line: 'Hand-painted · Square, Lotería, Framed', image: IMG.tilesWall, accent: '#FF9E1B', span: 'lg:col-span-4 lg:row-span-2', height: 'min-h-[280px] lg:min-h-[440px]' },
  { id: 'aprons', label: 'Aprons', line: 'Sarape panels · Lotería pockets', image: IMG.apron, accent: '#E4007C', span: 'lg:col-span-2 lg:row-span-2', height: 'min-h-[280px] lg:min-h-[440px]' },
  { id: 'tees', label: 'Tees & Sweatshirts', line: 'Printed in the USA', image: IMG.treeTee, accent: '#10A5A3', span: 'lg:col-span-2', height: 'min-h-[220px]' },
  { id: 'leather', label: 'Leather', line: 'Purses & clutches', image: IMG.clutch, accent: '#FF9E1B', span: 'lg:col-span-2', height: 'min-h-[220px]' },
  { id: 'coasters', label: 'Coasters', line: 'Calavera sets', image: IMG.coasters, accent: '#E4007C', span: 'lg:col-span-1', height: 'min-h-[220px]' },
  { id: 'ornaments', label: 'Ornaments', line: 'Small works', image: IMG.ornament, accent: '#10A5A3', span: 'lg:col-span-1', height: 'min-h-[220px]' },
];

export const SPOTLIGHT_SLIDES = [
  { src: IMG.clutch, focalX: 0.5, focalY: 0.5 },
  { src: IMG.craftLeather, focalX: 0.5, focalY: 0.5 },
  { src: IMG.clutch, focalX: 0.38, focalY: 0.42 },
];

export const ARTISTS = [
  { id: 'frank', name: 'Frank Cruz', craft: 'Screen print & design', hands: IMG.craftScreen, portrait: IMG.portrait1, bio: 'Frank has been pulling ink since before Goodlife Roots had a name. His tree is on every shirt we print.', pieces: ['tree-tee', 'roots-sweatshirt'] },
  { id: 'ceramics', name: 'The Ceramics Bench', craft: 'Hand-painted tiles & coasters', hands: IMG.craftTile, portrait: IMG.portrait2, bio: 'Tiny brushes, steady hands, a whole table of pigment. Every tile is painted one at a time.', pieces: ['casa-tile', 'loteria-tile', 'coasters'] },
  { id: 'leather', name: 'The Leather Bench', craft: 'Tooled leather', hands: IMG.craftLeather, portrait: IMG.portrait3, bio: 'Stamped, cut and stitched by hand. No two pieces carry the same tooling marks.', pieces: ['leather-clutch'] },
  { id: 'sewing', name: 'The Sewing Room', craft: 'Sarape aprons & cloth', hands: IMG.craftSew, portrait: IMG.portrait4, bio: 'Old machines, new cloth. The aprons are cut from sarape panels the crew picks out together.', pieces: ['loteria-apron'] },
  { id: 'paint', name: 'The Paint Table', craft: 'Ornaments & small works', hands: IMG.ornament, portrait: IMG.portrait2, bio: 'Marigolds, calaveras and whatever the night asks for. The smallest pieces take the longest.', pieces: ['marigold-ornament'] },
  { id: 'frames', name: 'The Frame Shop', craft: 'Reclaimed wood', hands: IMG.tilesWall, portrait: IMG.portrait3, bio: 'Frames cut from salvaged pine, sanded by hand so the grain reads like a fingerprint.', pieces: ['casa-tile'] },
  { id: 'studio', name: 'The Studio', craft: 'Print & dye', hands: IMG.craftScreen, portrait: IMG.portrait1, bio: 'Where the screens dry, the shirts cure, and the whole familia argues about color.', pieces: ['roots-sweatshirt', 'tree-tee'] },
  { id: 'crew', name: 'The Market Crew', craft: 'Booths & festivals', hands: IMG.booth, portrait: IMG.portrait4, bio: 'The ones who load the van at 5am and keep the lights on until the last visitor goes home.', pieces: ['loteria-apron', 'coasters'] },
];

export const ROOT_SCENES = [
  { title: 'Every purchase…', note: 'one piece at a time' },
  { title: '…feeds our roots…', note: 'underground, out of sight' },
  { title: '…and grows futures.', note: 'books, tuition, a way forward' },
];

export const STOCKISTS = [
  { city: 'Los Angeles', x: 76, y: 104, note: 'Eastside stockists' },
  { city: 'Santa Ana', x: 80, y: 110, note: 'Orange County' },
  { city: 'San Diego', x: 88, y: 122, note: 'South county' },
  { city: 'Santa Barbara', x: 70, y: 96, note: 'Central coast' },
  { city: 'Fresno', x: 64, y: 72, note: 'Central valley' },
  { city: 'Sacramento', x: 50, y: 30, note: 'North state' },
  { city: 'San Francisco', x: 40, y: 46, note: 'Bay Area' },
];

export const CA_PATH = 'M20 10 L62 10 L66 16 L78 30 L84 52 L90 74 L97 96 L104 116 L110 134 L104 138 L92 130 L82 116 L72 102 L62 88 L50 70 L38 50 L28 30 Z';

export const GALLERY = [
  { src: IMG.booth, rot: -7, x: 1, y: 6, w: 25 },
  { src: IMG.customers, rot: 5, x: 26, y: 0, w: 23 },
  { src: IMG.craftTile, rot: -4, x: 49, y: 8, w: 22 },
  { src: IMG.craftScreen, rot: 8, x: 71, y: 2, w: 25 },
  { src: IMG.student, rot: 4, x: 5, y: 44, w: 21 },
  { src: IMG.tilesWall, rot: -6, x: 28, y: 48, w: 24 },
  { src: IMG.craftSew, rot: 6, x: 54, y: 42, w: 19 },
  { src: IMG.portrait1, rot: -5, x: 75, y: 46, w: 21 },
];

// Form definitions (fields, copy) for the three inquiry modals.
export const FORMS = {
  apply: {
    title: 'Apply or nominate',
    description: 'Tell us about the student. We read every note.',
    submitLabel: 'Send nomination',
    successTitle: '¡Gracias!',
    successBody: 'Your nomination is in. We’ll be in touch at the email you shared.',
    fields: [
      { name: 'student', label: 'Student name', placeholder: 'First and last name', required: true },
      { name: 'contact', label: 'Your name', placeholder: 'Who’s writing to us?', required: true },
      { name: 'email', label: 'Email', placeholder: 'you@email.com', type: 'email', required: true },
      { name: 'message', label: 'Why this student?', placeholder: 'A few lines is plenty', textarea: true },
    ],
  },
  sponsor: {
    title: 'Sponsor a scholarship',
    description: 'Fund a full award or chip in toward the next one.',
    submitLabel: 'Start the conversation',
    successTitle: '¡Gracias!',
    successBody: 'Frank will reach out personally to talk about sponsoring.',
    fields: [
      { name: 'contact', label: 'Your name', placeholder: 'First and last name', required: true },
      { name: 'email', label: 'Email', placeholder: 'you@email.com', type: 'email', required: true },
      { name: 'amount', label: 'Amount you have in mind', placeholder: '$500' },
      { name: 'message', label: 'Anything we should know?', placeholder: 'Optional', textarea: true },
    ],
  },
  wholesale: {
    title: 'Wholesale inquiry',
    description: 'Handmade, small runs, made in LA. Tell us about your shop.',
    submitLabel: 'Send inquiry',
    successTitle: '¡Gracias!',
    successBody: 'Frank will send the line sheet and wholesale pricing to your inbox.',
    fields: [
      { name: 'store', label: 'Store name', placeholder: 'Your shop', required: true },
      { name: 'contact', label: 'Contact', placeholder: 'First and last name', required: true },
      { name: 'email', label: 'Email', placeholder: 'you@yourshop.com', type: 'email', required: true },
      { name: 'city', label: 'City', placeholder: 'Los Angeles', required: true },
      { name: 'message', label: 'Message', placeholder: 'What are you interested in?', textarea: true },
    ],
  },
};

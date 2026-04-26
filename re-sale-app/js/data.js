/* ============================================================
   Re.Sale – Mock Data (properties, executives, leads)
   All data is seeded into localStorage on first load so the
   admin and customer faces share one source of truth.
   ============================================================ */

const STORAGE_KEYS = {
  PROPERTIES: 'resale.properties',
  LEADS: 'resale.leads',
  SHORTLIST: 'resale.shortlist',
  SEEDED: 'resale.seeded.v1'
};

const EXECUTIVES = [
  { id: 'e1', initials: 'RS', name: 'Rahul Sharma', title: 'Sales Executive', phone: '+91 98765 43210', color: '#0D1B2A' },
  { id: 'e2', initials: 'PM', name: 'Priya Mehta', title: 'Sales Executive', phone: '+91 98765 43211', color: '#243B55' },
  { id: 'e3', initials: 'AK', name: 'Amit Kumar', title: 'Senior Sales Executive', phone: '+91 98765 43212', color: '#1A2E42' },
  { id: 'e4', initials: 'ND', name: 'Neha Desai', title: 'Sales Executive', phone: '+91 98765 43213', color: '#243B55' },
  { id: 'e5', initials: 'VJ', name: 'Varun Joshi', title: 'Sales Executive', phone: '+91 98765 43214', color: '#162130' },
  { id: 'e6', initials: 'SP', name: 'Sneha Patil', title: 'Senior Sales Executive', phone: '+91 98765 43215', color: '#1A2E42' }
];

const AMENITY_LIBRARY = [
  'Clubhouse','Swimming Pool','Gymnasium','Children Play Area','Landscaped Garden',
  '24x7 Security','Power Backup','Covered Parking','Lift','CCTV Surveillance',
  'Jogging Track','Indoor Games','Multipurpose Hall','Rainwater Harvesting',
  'Yoga / Meditation','Pet Friendly'
];

const LOCATIONS = [
  'Hinjewadi Phase 1','Hinjewadi Phase 2','Hinjewadi Phase 3',
  'Baner','Balewadi','Wakad','Aundh','Kothrud','Viman Nagar',
  'Kharadi','Keshav Nagar, Mundhwa','Undri','NIBM','Kondhwa',
  'Magarpatta','Hadapsar','Wagholi'
];

const PROPERTY_TYPES = ['Apartment','Penthouse','Villa','Row House','Studio'];
const FURNISHING = ['Unfurnished','Semi-Furnished','Fully Furnished'];
const FACING = ['East','West','North','South','North-East','North-West','South-East','South-West'];
const AVAILABILITY = ['Ready to Move','Immediate','Within 1 Month','Within 3 Months'];

/* Seed properties — mix of 2/3 BHK in Pune hot micro-markets */
const SEED_PROPERTIES = [
  {
    id: 'p1',
    projectName: 'Kohinoor Highlands',
    title: 'Kohinoor Highlands – 3 BHK',
    bhk: 3, type: 'Apartment',
    locality: 'Hinjewadi Phase 1', city: 'Pune',
    address: 'Kohinoor Highlands, Hinjewadi Phase 1, Pune – 411057',
    carpetArea: 1450, builtUpArea: 1620,
    bathrooms: 3, balconies: 2, floor: 12, totalFloors: 22,
    facing: 'East', builtYear: 2019, furnishing: 'Semi-Furnished',
    askingPrice: 11500000, pricePerSqft: 7931, maintenance: 4500, negotiable: true,
    rating: 'A+', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-02-10', exclusivityEnds: '2026-05-10',
    badge: 'Ready to Move',
    heroColor: '#1E3A5F',
    images: ['img1','img2','img3','img4','img5'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/alma.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Covered Parking','24x7 Security','Lift','Power Backup','Landscaped Garden','Children Play Area'],
    description: 'Spacious 3 BHK in Kohinoor Highlands with a sweeping east-facing balcony overlooking the Hinjewadi skyline. The unit is semi-furnished with modular kitchen, wardrobes in all bedrooms, and premium flooring throughout.',
    ownerName: 'Mr. Sandeep Kulkarni',
    ownerPhone: '+91 98220 11001',
    ownerEmail: 'sandeep.k@email.com',
    reraNumber: 'P52100012345',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e1'
  },
  {
    id: 'p2',
    projectName: 'Rohan Leher IV',
    title: 'Rohan Leher IV – 2 BHK',
    bhk: 2, type: 'Apartment',
    locality: 'Baner', city: 'Pune',
    address: 'Rohan Leher IV, Baner Road, Pune – 411045',
    carpetArea: 1050, builtUpArea: 1180,
    bathrooms: 2, balconies: 2, floor: 8, totalFloors: 14,
    facing: 'North-East', builtYear: 2021, furnishing: 'Semi-Furnished',
    askingPrice: 8800000, pricePerSqft: 8381, maintenance: 3200, negotiable: true,
    rating: 'A', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-03-05', exclusivityEnds: '2026-06-03',
    badge: 'Semi-Furnished',
    heroColor: '#1E3A5F',
    images: ['img1','img2','img3','img4'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/bma-1.jpg',
    amenities: ['Clubhouse','Gymnasium','Covered Parking','24x7 Security','Lift','Power Backup','Landscaped Garden'],
    description: 'Bright 2 BHK in one of Baner\'s most sought-after towers. Corner unit with cross ventilation, modular kitchen, and quick access to Mumbai-Bangalore Highway and IT parks.',
    ownerName: 'Ms. Ritika Joshi',
    ownerPhone: '+91 98220 11002',
    ownerEmail: 'ritika.j@email.com',
    reraNumber: 'P52100023456',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e2'
  },
  {
    id: 'p3',
    projectName: 'Marvel Frio',
    title: 'Marvel Frio – 3 BHK',
    bhk: 3, type: 'Apartment',
    locality: 'Wakad', city: 'Pune',
    address: 'Marvel Frio, Wakad, Pune – 411057',
    carpetArea: 1600, builtUpArea: 1810,
    bathrooms: 3, balconies: 3, floor: 15, totalFloors: 20,
    facing: 'West', builtYear: 2020, furnishing: 'Fully Furnished',
    askingPrice: 14500000, pricePerSqft: 9062, maintenance: 5200, negotiable: false,
    rating: 'A+', availability: 'Within 1 Month', status: 'active',
    listedOn: '2026-01-22', exclusivityEnds: '2026-04-22',
    badge: 'Fully Furnished',
    heroColor: '#162130',
    images: ['img1','img2','img3','img4','img5','img6'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/jfk.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Indoor Games','Covered Parking','24x7 Security','Lift','Power Backup','Multipurpose Hall','Jogging Track'],
    description: 'Premium fully-furnished 3 BHK with imported fixtures, Italian marble flooring, and a private balcony. Marvel Frio offers a clubhouse, rooftop deck, and lap pool. Move-in ready.',
    ownerName: 'Mr. Arjun Kapadia',
    ownerPhone: '+91 98220 11003',
    ownerEmail: 'arjun.k@email.com',
    reraNumber: 'P52100034567',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e3'
  },
  {
    id: 'p4',
    projectName: 'Bramha Avenue',
    title: 'Bramha Avenue – 2 BHK',
    bhk: 2, type: 'Apartment',
    locality: 'Undri', city: 'Pune',
    address: 'Bramha Avenue, Undri, Pune – 411060',
    carpetArea: 980, builtUpArea: 1100,
    bathrooms: 2, balconies: 1, floor: 5, totalFloors: 11,
    facing: 'South-East', builtYear: 2018, furnishing: 'Unfurnished',
    askingPrice: 7200000, pricePerSqft: 7346, maintenance: 2800, negotiable: true,
    rating: 'B+', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-03-18', exclusivityEnds: '2026-06-16',
    badge: 'Ready to Move',
    heroColor: '#0F2535',
    images: ['img1','img2','img3'],
    has360: false,
    panoramaUrl: '',
    amenities: ['Gymnasium','Covered Parking','24x7 Security','Lift','Power Backup','Children Play Area'],
    description: 'Well-maintained 2 BHK in a quiet Undri neighbourhood. Close to Amanora, NIBM, and the upcoming Pune ring road. Ideal for first-time homebuyers.',
    ownerName: 'Mr. Nitin Pawar',
    ownerPhone: '+91 98220 11004',
    ownerEmail: 'nitin.p@email.com',
    reraNumber: 'P52100045678',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e4'
  },
  {
    id: 'p5',
    projectName: 'Kolte Patil Life Republic',
    title: 'Kolte Patil Life Republic – 3 BHK',
    bhk: 3, type: 'Apartment',
    locality: 'Hinjewadi Phase 3', city: 'Pune',
    address: 'Kolte Patil Life Republic, Marunji, Hinjewadi, Pune – 411057',
    carpetArea: 1320, builtUpArea: 1500,
    bathrooms: 2, balconies: 2, floor: 9, totalFloors: 18,
    facing: 'North', builtYear: 2022, furnishing: 'Semi-Furnished',
    askingPrice: 10500000, pricePerSqft: 7954, maintenance: 4000, negotiable: true,
    rating: 'A', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-02-28', exclusivityEnds: '2026-05-28',
    badge: 'Investor Pick',
    heroColor: '#1C3145',
    images: ['img1','img2','img3','img4','img5'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/from-tree.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Jogging Track','Covered Parking','24x7 Security','Lift','Power Backup','Landscaped Garden','Yoga / Meditation','Pet Friendly'],
    description: 'Integrated township living in Life Republic. Smart-home ready 3 BHK with dedicated study nook, large living-dining, and balcony overlooking landscaped courtyards.',
    ownerName: 'Dr. Meera Rao',
    ownerPhone: '+91 98220 11005',
    ownerEmail: 'meera.r@email.com',
    reraNumber: 'P52100056789',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e5'
  },
  {
    id: 'p6',
    projectName: 'Godrej Infinity',
    title: 'Godrej Infinity – 2 BHK',
    bhk: 2, type: 'Apartment',
    locality: 'Keshav Nagar, Mundhwa', city: 'Pune',
    address: 'Godrej Infinity, Keshav Nagar, Mundhwa, Pune – 411036',
    carpetArea: 1120, builtUpArea: 1260,
    bathrooms: 2, balconies: 2, floor: 11, totalFloors: 19,
    facing: 'East', builtYear: 2021, furnishing: 'Semi-Furnished',
    askingPrice: 9500000, pricePerSqft: 8482, maintenance: 3600, negotiable: true,
    rating: 'A+', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-03-12', exclusivityEnds: '2026-06-10',
    badge: 'Ready to Move',
    heroColor: '#112030',
    images: ['img1','img2','img3','img4'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/cerro-toco-0.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Covered Parking','24x7 Security','Lift','Power Backup','Landscaped Garden','Indoor Games'],
    description: '2 BHK east-facing home with uninterrupted river-side views. Godrej Infinity offers an expansive clubhouse, infinity pool, and riverside promenade.',
    ownerName: 'Mr. Ashish Iyer',
    ownerPhone: '+91 98220 11006',
    ownerEmail: 'ashish.i@email.com',
    reraNumber: 'P52100067890',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e6'
  },
  {
    id: 'p7',
    projectName: 'Amanora Future Towers',
    title: 'Amanora Future Towers – 3 BHK',
    bhk: 3, type: 'Apartment',
    locality: 'Hadapsar', city: 'Pune',
    address: 'Amanora Park Town, Hadapsar, Pune – 411028',
    carpetArea: 1380, builtUpArea: 1560,
    bathrooms: 3, balconies: 2, floor: 17, totalFloors: 28,
    facing: 'South-West', builtYear: 2020, furnishing: 'Fully Furnished',
    askingPrice: 13200000, pricePerSqft: 8462, maintenance: 4800, negotiable: false,
    rating: 'A+', availability: 'Immediate', status: 'active',
    listedOn: '2026-02-14', exclusivityEnds: '2026-05-14',
    badge: 'Fully Furnished',
    heroColor: '#0F2535',
    images: ['img1','img2','img3','img4','img5'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/tocopilla.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Jogging Track','Indoor Games','Multipurpose Hall','Covered Parking','24x7 Security','Lift','Power Backup'],
    description: 'Skyline 3 BHK with panoramic city views. Fully furnished with premium brand appliances, smart lighting, and centrally air-conditioned living area.',
    ownerName: 'Mr. Kunal Shetty',
    ownerPhone: '+91 98220 11007',
    ownerEmail: 'kunal.s@email.com',
    reraNumber: 'P52100078901',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e1'
  },
  {
    id: 'p8',
    projectName: 'Panchshil Towers',
    title: 'Panchshil Towers – 4 BHK Penthouse',
    bhk: 4, type: 'Penthouse',
    locality: 'Kharadi', city: 'Pune',
    address: 'Panchshil Towers, Kharadi, Pune – 411014',
    carpetArea: 2400, builtUpArea: 2800,
    bathrooms: 4, balconies: 3, floor: 24, totalFloors: 24,
    facing: 'North-East', builtYear: 2022, furnishing: 'Fully Furnished',
    askingPrice: 32500000, pricePerSqft: 11607, maintenance: 9500, negotiable: false,
    rating: 'A+', availability: 'Ready to Move', status: 'active',
    listedOn: '2026-01-05', exclusivityEnds: '2026-04-05',
    badge: 'Luxury',
    heroColor: '#0D1B2A',
    images: ['img1','img2','img3','img4','img5','img6','img7'],
    has360: true,
    panoramaUrl: 'https://pannellum.org/images/alma.jpg',
    amenities: ['Clubhouse','Swimming Pool','Gymnasium','Jogging Track','Indoor Games','Multipurpose Hall','Covered Parking','24x7 Security','Lift','Power Backup','Rainwater Harvesting','Yoga / Meditation','Pet Friendly'],
    description: 'Sky-high penthouse with private terrace, jacuzzi, and uninterrupted 360° views of Pune. Designed by award-winning interiors firm. Private lift access.',
    ownerName: 'Mr. Vikram Nair',
    ownerPhone: '+91 98220 11008',
    ownerEmail: 'vikram.n@email.com',
    reraNumber: 'P52100089012',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e3'
  },
  {
    id: 'p9',
    projectName: 'Kalpataru Jade Residences',
    title: 'Kalpataru Jade – 2 BHK',
    bhk: 2, type: 'Apartment',
    locality: 'Baner', city: 'Pune',
    address: 'Kalpataru Jade Residences, Baner, Pune – 411045',
    carpetArea: 990, builtUpArea: 1120,
    bathrooms: 2, balconies: 1, floor: 6, totalFloors: 15,
    facing: 'West', builtYear: 2019, furnishing: 'Unfurnished',
    askingPrice: 8100000, pricePerSqft: 8182, maintenance: 3100, negotiable: true,
    rating: 'A', availability: 'Within 1 Month', status: 'active',
    listedOn: '2026-03-25', exclusivityEnds: '2026-06-23',
    badge: 'Ready to Move',
    heroColor: '#1A2E42',
    images: ['img1','img2','img3'],
    has360: false,
    panoramaUrl: '',
    amenities: ['Clubhouse','Gymnasium','Covered Parking','24x7 Security','Lift','Power Backup','Children Play Area'],
    description: 'Quiet 2 BHK tucked behind Baner\'s main strip. Compact but efficient layout, natural light in every room, walking distance to Balewadi High Street.',
    ownerName: 'Ms. Swati Bhosale',
    ownerPhone: '+91 98220 11009',
    ownerEmail: 'swati.b@email.com',
    reraNumber: 'P52100090123',
    loanEligible: true, titleClear: true, ocReceived: true,
    executiveId: 'e2'
  }
];

/* Seed some leads */
const SEED_LEADS = [
  { id: 'l1', propertyId: 'p1', buyerName: 'Rohit Kale', phone: '+91 99220 55001', email: 'rohit.k@email.com', source: 'Landing form', status: 'New', createdAt: '2026-04-18', visitDate: null, notes: 'Interested in 3 BHK Hinjewadi. Budget 1.2 Cr.' },
  { id: 'l2', propertyId: 'p3', buyerName: 'Ananya Gupta', phone: '+91 99220 55002', email: 'ananya.g@email.com', source: 'Property page', status: 'Visit Scheduled', createdAt: '2026-04-16', visitDate: '2026-04-22 16:00', notes: 'Looking for fully furnished. Amit to accompany.' },
  { id: 'l3', propertyId: 'p2', buyerName: 'Harsh Shah', phone: '+91 99220 55003', email: 'harsh.s@email.com', source: 'Phone call', status: 'Contacted', createdAt: '2026-04-15', visitDate: null, notes: 'First-time buyer. Needs loan guidance.' },
  { id: 'l4', propertyId: 'p5', buyerName: 'Sakshi Rane', phone: '+91 99220 55004', email: 'sakshi.r@email.com', source: 'Landing form', status: 'Visited', createdAt: '2026-04-10', visitDate: '2026-04-14 11:00', notes: 'Liked unit. Awaiting family approval.' },
  { id: 'l5', propertyId: 'p8', buyerName: 'Dr. Reyansh Mehra', phone: '+91 99220 55005', email: 'reyansh.m@email.com', source: 'Referral', status: 'Negotiating', createdAt: '2026-04-08', visitDate: '2026-04-11 15:00', notes: 'Final round. 3.1 Cr counter-offer on the table.' }
];

/* ─────── seeding ─────── */
function seedIfNeeded() {
  if (!localStorage.getItem(STORAGE_KEYS.SEEDED)) {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(SEED_PROPERTIES));
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(SEED_LEADS));
    localStorage.setItem(STORAGE_KEYS.SEEDED, '1');
  }
}
seedIfNeeded();

/* ─────── accessors ─────── */
function getProperties() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROPERTIES) || '[]');
}
function saveProperties(list) {
  localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(list));
}
function getPropertyById(id) {
  return getProperties().find(p => p.id === id);
}
function getExecutiveById(id) {
  return EXECUTIVES.find(e => e.id === id);
}
function getLeads() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LEADS) || '[]');
}
function saveLeads(list) {
  localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(list));
}
function addLead(lead) {
  const all = getLeads();
  all.unshift(lead);
  saveLeads(all);
}
function getShortlist() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.SHORTLIST) || '[]');
}
function toggleShortlist(propertyId) {
  const list = getShortlist();
  const i = list.indexOf(propertyId);
  if (i >= 0) list.splice(i, 1);
  else list.push(propertyId);
  localStorage.setItem(STORAGE_KEYS.SHORTLIST, JSON.stringify(list));
  return i < 0; // true if now added
}
function isShortlisted(propertyId) {
  return getShortlist().includes(propertyId);
}

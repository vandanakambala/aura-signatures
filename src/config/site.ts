// Central configuration for AURA SIGNATURES.
// Update contact details, WhatsApp number, and email here in one place.

export const siteConfig = {
  brand: 'AURA SIGNATURES',
  tagline: 'Every Journey, A Signature Experience.',
  location: 'Ramavarappadu, Vijayawada, Andhra Pradesh, India',
  locationShort: 'Vijayawada, Andhra Pradesh',
  // Placeholder WhatsApp number — replace with the actual business number.
  // Use international format without leading + or zeros (e.g. 91XXXXXXXXXX).
  whatsappNumber: '919494900314',
  // Placeholder phone for display — replace with the actual business number.
  phoneDisplay: '+91 94949 00314',
  // Placeholder email — replace with the actual business email.
  email: 'aurasignatures00@gmail.com',
  // Placeholder Google Maps link — replace with the real business location link.
  mapsLink: 'https://maps.google.com/?q=Ramavarappadu+Vijayawada+Andhra+Pradesh',
  managementContacts: [
    { name: 'Nandu', role: 'Founder', phone: '+91 94949 00314', tel: '9494900314', whatsapp: '919494900314' },
    { name: 'Vandana', role: 'Manager', phone: '+91 96529 90994', tel: '9652990994', whatsapp: '919652990994' },
    { name: 'Khagan', role: 'Management Partner', phone: '+91 90002 75984', tel: '9000275984', whatsapp: '919000275984' },
  ],
  social: {
    // Add real profile URLs when available. Left as placeholders intentionally.
    instagram: '',
    facebook: '',
  },
} as const;

export type TripType = 'One Way' | 'Round Trip' | 'Local' | 'Airport Transfer';

export type EnquiryContext = {
  vehicle?: string;
  package?: string;
  hotelDestination?: string;
  destination?: string;
  tripType?: TripType;
};

export const tripTypes: TripType[] = ['One Way', 'Round Trip', 'Local', 'Airport Transfer'];

export const vehicles = [
  {
    id: '5-seater',
    name: '5-Seater Premium Cars',
    image:
      'https://images.pexels.com/photos/13331881/pexels-photo-13331881.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Refined sedans for executive travel, daily errands, and intimate journeys across the city and beyond.',
    passengers: 5,
    luggage: '2–3 bags',
    rate: '₹12/km',
    rateNote: 'Starting rate',
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    image:
      'https://images.pexels.com/photos/4906932/pexels-photo-4906932.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'A versatile 7-seater that balances comfort and economy for small families and group outings.',
    passengers: 7,
    luggage: '3–4 bags',
    rate: '₹16/km',
    rateNote: 'Starting rate',
  },
  {
    id: 'innova',
    name: 'Toyota Innova',
    image:
      'https://images.pexels.com/photos/36548466/pexels-photo-36548466.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Spacious and refined, the Innova is our signature choice for long outstation drives and family travel.',
    passengers: 7,
    luggage: '4–5 bags',
    rate: '₹18/km',
    rateNote: 'Starting rate',
  },
] as const;

export const destinations = [
  {
    name: 'Araku Valley',
    region: 'Andhra Pradesh',
    image:
      'https://images.pexels.com/photos/12908086/pexels-photo-12908086.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    blurb: 'Misty hills, coffee plantations and winding ghat roads a few hours from Vijayawada.',
  },
  {
    name: 'Tirupati',
    region: 'Andhra Pradesh',
    image:
      'https://images.pexels.com/photos/764250/pexels-photo-764250.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    blurb: 'One of India’s most revered spiritual destinations, reached in comfort and privacy.',
  },
  {
    name: 'Hyderabad',
    region: 'Telangana',
    image:
      'https://images.pexels.com/photos/39341980/pexels-photo-39341980.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    blurb: 'The city of Nizams — palaces, biryani and old-world charm, a smooth drive away.',
  },
  {
    name: 'Vizag Coast',
    region: 'Andhra Pradesh',
    image:
      'https://images.pexels.com/photos/12931170/pexels-photo-12931170.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    blurb: 'Golden beaches and the Bay of Bengal — a refreshing coastal escape from the city.',
  },
] as const;

export const hotelDestinations = [
  {
    name: 'Jaipur',
    image:
      'https://images.pexels.com/photos/18238386/pexels-photo-18238386.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
  },
  {
    name: 'Madurai',
    image:
      'https://images.pexels.com/photos/39341970/pexels-photo-39341970.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
  },
  {
    name: 'Hampi',
    image:
      'https://images.pexels.com/photos/18331991/pexels-photo-18331991.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
  },
  {
    name: 'Goa',
    image:
      'https://images.pexels.com/photos/7368344/pexels-photo-7368344.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
  },
] as const;

export type TourPackage = {
  id: string;
  category: string;
  title: string;
  image: string;
  description: string;
};

export const tourPackages: TourPackage[] = [
  {
    id: 'family-holidays',
    category: 'Family Holidays',
    title: 'Family Holidays',
    image:
      'https://images.pexels.com/photos/33270802/pexels-photo-33270802.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Curated multi-day itineraries designed for families — comfortable stays, safe travel and experiences for every age.',
  },
  {
    id: 'weekend-getaways',
    category: 'Weekend Getaways',
    title: 'Weekend Getaways',
    image:
      'https://images.pexels.com/photos/12958053/pexels-photo-12958053.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Quick, refreshing escapes to nearby hills, beaches and heritage towns — perfect for a two-day break.',
  },
  {
    id: 'outstation-trips',
    category: 'Outstation Trips',
    title: 'Outstation Trips',
    image:
      'https://images.pexels.com/photos/33576899/pexels-photo-33576899.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Long-distance intercity travel in chauffeur-driven comfort, with transparent per-kilometre rates.',
  },
  {
    id: 'spiritual-trips',
    category: 'Spiritual Trips',
    title: 'Spiritual Trips',
    image:
      'https://images.pexels.com/photos/10390191/pexels-photo-10390191.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Pilgrimage journeys to temples and holy sites across South India, planned with care and reverence.',
  },
  {
    id: 'couple-trips',
    category: 'Couple Trips',
    title: 'Couple Trips',
    image:
      'https://images.pexels.com/photos/30747571/pexels-photo-30747571.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Romantic getaways and honeymoon escapes to scenic, intimate destinations — private and unhurried.',
  },
  {
    id: 'customized-holidays',
    category: 'Customized Packages',
    title: 'Customized Holiday Packages',
    image:
      'https://images.pexels.com/photos/33797768/pexels-photo-33797768.jpeg?auto=compress&cs=tinysrgb&h=750&w=1200',
    description:
      'Tell us where you want to go and we will design a bespoke itinerary around your dates, group and budget.',
  },
];

export const faqs = [
  {
    q: 'How are trip charges calculated?',
    a: 'Our starting rates are quoted per kilometre (₹12/km for 5-seater cars, ₹16/km for the Maruti Ertiga, and ₹18/km for the Toyota Innova). Final charges depend on the route, trip type (one-way, round, local or airport transfer), distance, driver allowance, tolls and applicable taxes. Our team will share a detailed, transparent quote once you submit your enquiry.',
  },
  {
    q: 'Do you offer chauffeur-driven cars?',
    a: 'Yes. All our rentals are driven by experienced, professional chauffeurs. Self-drive options can be discussed with our team based on availability and eligibility.',
  },
  {
    q: 'Are the rates shown final?',
    a: 'The rates shown are starting rates per kilometre and are illustrative. Actual trip charges vary based on the journey details and applicable terms. We confirm the final fare before your trip begins.',
  },
  {
    q: 'Can I book a car for an airport transfer?',
    a: 'Absolutely. Select "Airport Transfer" as the trip type in the enquiry form and share your flight timing. We will arrange a punctual pickup or drop at Vijayawada and nearby airports.',
  },
  {
    q: 'How do I confirm a booking?',
    a: 'Submit the enquiry form on this page or message us on WhatsApp. Our team will contact you to discuss availability, confirm the itinerary and finalise the booking. No booking is treated as confirmed until our team has responded.',
  },
  {
    q: 'Do you arrange hotel rooms and full tour packages too?',
    a: 'Yes. Beyond car rentals, we assist with hotel and room reservations, family holidays, outstation tours, spiritual trips and fully customised holiday packages. Use the relevant enquiry form to tell us your preferences.',
  },
];

export const enquiryTypes = [
  'Car Rental',
  'Hotel Booking',
  'Tour Package',
  'Airport Transfer',
  'General Enquiry',
];

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  tag?: string;
}

export interface Brand {
  id: string;
  name: string;
  label: string;
  description: string;
  hero: string;
  products: Product[];
}

export const BRANDS: Brand[] = [
  {
    id: 'livfast',
    name: 'Livfast',
    label: 'Car Batteries',
    description:
      'Long-lasting, maintenance-free batteries for every type of vehicle — from hatchbacks to heavy commercial fleets.',
    hero: 'https://images.pexels.com/photos/37177070/pexels-photo-37177070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    products: [
      {
        id: 'livfast-car-battery',
        name: 'Livfast Car Battery',
        category: 'Batteries',
        description:
          'High performance battery suitable for all types of vehicles. Reliable, long-lasting and completely maintenance-free.',
        image:
          'https://images.pexels.com/photos/37177070/pexels-photo-37177070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Most popular',
      },
      {
        id: 'livfast-suv-battery',
        name: 'Livfast SUV Battery',
        category: 'Batteries',
        description:
          'Extra-capacity battery built for SUVs and big vehicles — strong cranking power in every season.',
        image:
          'https://images.pexels.com/photos/32282232/pexels-photo-32282232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'livfast-ecodeluxe',
        name: 'Livfast Eco Series',
        category: 'Batteries',
        description:
          'Low-maintenance battery range designed for everyday city cars with long service life.',
        image:
          'https://images.pexels.com/photos/37177072/pexels-photo-37177072.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'livfast-commercial',
        name: 'Livfast Commercial Battery',
        category: 'Batteries',
        description:
          'Heavy-duty battery for trucks, tempos and commercial fleets that face long hours on the road.',
        image:
          'https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'livfast-checkup',
        name: 'Free Battery Check-up',
        category: 'Service',
        description:
          'Bring your vehicle in and we will test your battery health, charging system and terminals for free.',
        image:
          'https://images.pexels.com/photos/13065689/pexels-photo-13065689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'In-store',
      },
      {
        id: 'livfit-installation',
        name: 'Battery Fitting & Old Buyback',
        category: 'Service',
        description:
          'Quick replacement with professional fitting. We also buy back your old battery on the spot.',
        image:
          'https://images.pexels.com/photos/8478225/pexels-photo-8478225.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'castrol',
    name: 'Castrol',
    label: 'Engine Oils',
    description:
      'Premium engine oils trusted worldwide — for petrol, diesel and high-performance engines alike.',
    hero: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    products: [
      {
        id: 'castrol-petrol-oil',
        name: 'Castrol Petrol Engine Oil',
        category: 'Engine Oils',
        description:
          'Enhanced performance and protection for petrol engines, keeping the engine clean between services.',
        image:
          'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Most popular',
      },
      {
        id: 'castrol-diesel-oil',
        name: 'Castrol Diesel Engine Oil',
        category: 'Engine Oils',
        description:
          'Heavy-duty diesel oil formulated for trucks, tractors and commercial fleets under tough conditions.',
        image:
          'https://images.pexels.com/photos/13065691/pexels-photo-13065691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'castrol-synthetic',
        name: 'Castrol Fully Synthetic',
        category: 'Engine Oils',
        description:
          'Top-grade fully synthetic oil for smooth cold starts, less wear and longer engine life.',
        image:
          'https://images.pexels.com/photos/13065697/pexels-photo-13065697.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Premium',
      },
      {
        id: 'castrol-oil-change',
        name: 'Oil Change Service',
        category: 'Service',
        description:
          'Fast oil top-up and complete oil change with a fresh filter — done while you wait.',
        image:
          'https://images.pexels.com/photos/13065696/pexels-photo-13065696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'castrol-workshop',
        name: 'Workshop & Fleet Supply',
        category: 'Bulk Supply',
        description:
          'Bulk oil supply for garages, service centres and transport companies at special rates.',
        image:
          'https://images.pexels.com/photos/38264273/pexels-photo-38264273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Bulk',
      },
      {
        id: 'castrol-dipstick-check',
        name: 'Free Oil Level Check',
        category: 'Service',
        description:
          'Not sure if your engine needs oil? Stop by and we will check the level and condition for free.',
        image:
          'https://images.pexels.com/photos/41253516/pexels-photo-41253516.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'servo',
    name: 'Servo',
    label: 'Lubricants & Greases',
    description:
      'India\'s own lubricant brand — gear oils, greases and lubricants for cars, bikes and machines.',
    hero: 'https://images.pexels.com/photos/4116171/pexels-photo-4116171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    products: [
      {
        id: 'servo-lubricant',
        name: 'Servo Multipurpose Lubricant',
        category: 'Lubricants',
        description:
          'Superior lubricant for cars and commercial vehicles. Ensures smooth operation and longer engine life.',
        image:
          'https://images.pexels.com/photos/4116171/pexels-photo-4116171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Most popular',
      },
      {
        id: 'servo-gear-oil',
        name: 'Servo Gear Oil',
        category: 'Lubricants',
        description:
          'High-performance gear oil that protects transmissions and differentials for smoother, quieter driving.',
        image:
          'https://images.pexels.com/photos/28721763/pexels-photo-28721763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'servo-grease',
        name: 'Servo Multi-Purpose Grease',
        category: 'Greases',
        description:
          'Long-lasting grease for bearings, joints and chassis parts — stays put even in heavy loads.',
        image:
          'https://images.pexels.com/photos/7568428/pexels-photo-7568428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'servo-bike-oil',
        name: 'Servo Bike Engine Oil',
        category: 'Lubricants',
        description:
          'Engine oil made for two-wheelers — protects clutch, gear and engine in one fill.',
        image:
          'https://images.pexels.com/photos/5111324/pexels-photo-5111324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'servo-tractor',
        name: 'Servo Tractor & Farm Oils',
        category: 'Lubricants',
        description:
          'Oils and fluids for tractors and farm equipment that work long days in dust and heat.',
        image:
          'https://images.pexels.com/photos/34185303/pexels-photo-34185303.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'servo-workbench',
        name: 'Workshop Consumables',
        category: 'Bulk Supply',
        description:
          'Greases, sprays and workshop lubricants in bulk packs for garages and service centres.',
        image:
          'https://images.pexels.com/photos/7565174/pexels-photo-7565174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Bulk',
      },
    ],
  },
];

export const STORE = {
  name: 'Jay Petroleum',
  tagline: 'Batteries. Oils. Lubricants.',
  headline: 'Genuine auto products that keep your vehicle running strong.',
  lead: 'Jay Petroleum is your trusted local supplier at Vasad Chowkdi — top brands like Livfast, Servo and Castrol, expert advice, and prompt service for every car owner and commercial client.',
  phone: '9825359303',
  whatsapp: '919825359303',
  email: 'jaypetroleum62@gmail.com',
  address: 'Vasad chaukdi, Brosad, Gujarat 388540',
  mapUrl: 'https://maps.app.goo.gl/xjAsuySEA2Pau5BR9',
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
};

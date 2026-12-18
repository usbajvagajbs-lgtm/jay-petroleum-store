export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  brand_id: string;
  name: string;
  category: string;
  tag: string;
  description: string;
  details: string;
  image_url: string;
  gallery: string[];
  specs: Spec[];
  sort_order: number;
  is_active: boolean;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  label: string;
  description: string;
  hero_url: string;
  sort_order: number;
  is_active: boolean;
  products: Product[];
}

export type Settings = Record<string, string>;

/** Every editable piece of site info / photo. Drives both the admin form and the defaults. */
export const SETTING_FIELDS: {
  key: string;
  label: string;
  type: 'image' | 'text' | 'textarea';
  group: 'Photos' | 'Store info' | 'Opening hours';
  default: string;
}[] = [
  { key: 'hero_image', label: 'Home page main photo', type: 'image', group: 'Photos', default: 'https://images.pexels.com/photos/4489776/pexels-photo-4489776.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { key: 'tagline', label: 'Tagline (small text above headline)', type: 'text', group: 'Store info', default: 'Batteries. Oils. Lubricants.' },
  { key: 'lead', label: 'Intro paragraph on home page', type: 'textarea', group: 'Store info', default: 'Jay Petroleum is your trusted local supplier at Vasad Chowkdi — top brands like Livfast, Servo and Castrol, expert advice, and prompt service for every car owner and commercial client.' },
  { key: 'phone', label: 'Phone number (10 digits)', type: 'text', group: 'Store info', default: '9825359303' },
  { key: 'whatsapp', label: 'WhatsApp number (with 91, no + or spaces)', type: 'text', group: 'Store info', default: '919825359303' },
  { key: 'email', label: 'Email', type: 'text', group: 'Store info', default: 'jaypetroleum62@gmail.com' },
  { key: 'address', label: 'Shop address', type: 'text', group: 'Store info', default: 'Vasad chaukdi, Borsad, Gujarat 388540' },
  { key: 'map_url', label: 'Google Maps link', type: 'text', group: 'Store info', default: 'https://maps.app.goo.gl/xjAsuySEA2Pau5BR9' },
  { key: 'hours_1_day', label: 'Hours line 1 – days', type: 'text', group: 'Opening hours', default: 'Monday – Saturday' },
  { key: 'hours_1_time', label: 'Hours line 1 – time', type: 'text', group: 'Opening hours', default: '9:00 AM – 7:00 PM' },
  { key: 'hours_2_day', label: 'Hours line 2 – days', type: 'text', group: 'Opening hours', default: 'Sunday' },
  { key: 'hours_2_time', label: 'Hours line 2 – time', type: 'text', group: 'Opening hours', default: 'Closed' },
];

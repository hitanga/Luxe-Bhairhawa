export interface Room {
  id: string;
  name: string;
  tagline: string;
  startingPrice: number;
  description: string;
  image: string;
  gallery: string[];
  size: string; // e.g., "38 m²"
  capacity: string; // e.g., "2 Adults, 1 Child"
  bedType: string; // e.g., "1 King Bed"
  amenities: string[];
  icons: string[]; // icon names from lucide-react
  popular?: boolean;
}

export interface AmenityDetail {
  id: string;
  name: string;
  category: string;
  iconName: string;
  description: string;
  hours?: string;
  highlight?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  avatar: string;
  text: string;
  date: string;
}

export interface Attraction {
  id: string;
  name: string;
  description: string;
  distance: string;
  timeAway: string;
  type: 'flight' | 'drive' | 'walk';
  image: string;
  link: string;
}

export interface InquiryFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
}

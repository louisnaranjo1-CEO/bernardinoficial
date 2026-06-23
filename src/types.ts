export interface Machine {
  id: string;
  name: string;
  category: string;
  model?: string;
  engine?: string;
  power?: string;
  capacity?: string;
  width?: string;
  benefitText?: string;
  productivityMetric?: string;
  imageUrl: string;
  description: string;
  specs?: Record<string, string>;
  isNew?: boolean;
  priceVariants?: { name: string; price: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  crop: string;
  quote: string;
  rating: number;
  machineUsed: string;
  avatarUrl: string;
}

export interface DealerBranch {
  id: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  manager: string;
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  state: string;
  machineId: string;
  hectares: number;
  message?: string;
}

export interface TrustClient {
  name: string;
  logo?: string;
}

export interface TrustTestimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
}

export interface TrustCredential {
  name: string;
  issuer?: string;
}

export interface TrustTeamMember {
  name: string;
  role: string;
  bio?: string;
}

export interface TrustConfig {
  googleRating: {
    score: number;
    reviews: number;
    url: string;
  };
  clients: TrustClient[];
  testimonials: TrustTestimonial[];
  credentials: TrustCredential[];
  team: TrustTeamMember[];
}

export const trust: TrustConfig = {
  googleRating: {
    score: 4.6,
    reviews: 10,
    url: "[TODO: Google reviews link]",
  },
  clients: [],
  testimonials: [],
  credentials: [],
  team: [],
};

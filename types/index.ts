export { UserRole } from '@/generated/prisma';

// export type UserRole = "USER" | "ADMIN";


export interface RoleRedirectConfig {
  USER: string;
  ADMIN: string;
  default?: string;
}

export type Wreck = {
  id: string;
  vehicleType: string;
  brand: string;
  model?: string;
  color: string;
  location: {
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  condition: string;
  reportedDate: string;
  reportedBy: string;
  status: string;
  description: string;
}
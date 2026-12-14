export type LocationType = 'service-center' | 'flight-school' | 'both';

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  contact?: string;
  phone?: string;
  email?: string;
  website?: string;
  description?: string;
}


export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
}

export interface Appointment {
  date: Date;
  time: string;
  serviceId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface SalonImage {
  url: string;
  title: string;
}

export interface Hairdresser {
  id: string;
  name: string;
}

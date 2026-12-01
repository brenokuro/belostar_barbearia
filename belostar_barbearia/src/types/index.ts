export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'BARBER';
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  duration: number;
  price: number;
  active: boolean;
}

export interface Barber {
  id: string;
  name: string;
  bio?: string;
  photo?: string;
  active: boolean;
  services?: Service[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  birthDate?: string;
  notes?: string;
  points?: number;
  lastVisit?: string | null;
}

export interface Appointment {
  id: string;
  customerId: string;
  customer: Customer;
  barberId: string;
  barber: Barber;
  serviceId: string;
  service: Service;
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  notes?: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  description: string;
  amount: number;
  date: string;
  appointmentId?: string;
  appointment?: Appointment;
}

export interface Commission {
  id: string;
  barberId: string;
  barber: Barber;
  appointmentId: string;
  appointment: Appointment;
  percentage: number;
  amount: number;
  createdAt: string;
}

export interface LoyaltyTransaction {
  id: string;
  customerId: string;
  points: number;
  description: string;
  createdAt: string;
}

export interface DashboardMetrics {
  dailyRevenue: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
  monthlyProfit: number;
  completedCount: number;
  averageTicket: number;
  newCustomersCount: number;
  recurrentCustomersCount: number;
  cancellationsCount: number;
  noShowsCount: number;
  topService: { name: string; count: number } | null;
  topBarber: { name: string; revenue: number } | null;
}

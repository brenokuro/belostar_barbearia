import { create } from 'zustand';
import api from '../services/api';
import { Barber, Service } from '../types';

interface BookingState {
  // Dados selecionados no fluxo
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string; // YYYY-MM-DD
  selectedTime: string; // HH:MM
  clientName: string;
  clientPhone: string;
  clientEmail: string;

  // Listagens carregadas da API
  services: Service[];
  barbers: Barber[];
  availableSlots: string[];

  // Estados de carregamento
  isLoading: boolean;
  isSubmitting: boolean;

  // Ações
  setSelectedService: (service: Service | null) => void;
  setSelectedBarber: (barber: Barber | null) => void;
  setSelectedDate: (date: string) => void;
  setSelectedTime: (time: string) => void;
  setClientDetails: (details: { name: string; phone: string; email: string }) => void;

  // Métodos de chamada de API
  fetchServices: () => Promise<void>;
  fetchBarbers: () => Promise<void>;
  fetchAvailableSlots: () => Promise<void>;
  submitBooking: () => Promise<any>;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedService: null,
  selectedBarber: null,
  selectedDate: '',
  selectedTime: '',
  clientName: '',
  clientPhone: '',
  clientEmail: '',

  services: [],
  barbers: [],
  availableSlots: [],

  isLoading: false,
  isSubmitting: false,

  setSelectedService: (service) => {
    set({
      selectedService: service,
      // Resetar passos posteriores se mudar o serviço
      selectedTime: '',
      availableSlots: [],
    });
  },

  setSelectedBarber: (barber) => {
    set({
      selectedBarber: barber,
      selectedTime: '',
      availableSlots: [],
    });
  },

  setSelectedDate: (date) => {
    set({
      selectedDate: date,
      selectedTime: '',
      availableSlots: [],
    });
    // Buscar horários automaticamente quando a data for selecionada
    get().fetchAvailableSlots();
  },

  setSelectedTime: (time) => {
    set({ selectedTime: time });
  },

  setClientDetails: ({ name, phone, email }) => {
    set({ clientName: name, clientPhone: phone, clientEmail: email });
  },

  fetchServices: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/services');
      set({ services: response.data.data.services, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error('Erro ao buscar serviços:', error);
    }
  },

  fetchBarbers: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/barbers');
      set({ barbers: response.data.data.barbers, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error('Erro ao buscar barbeiros:', error);
    }
  },

  fetchAvailableSlots: async () => {
    const { selectedBarber, selectedDate, selectedService } = get();
    if (!selectedBarber || !selectedDate || !selectedService) return;

    set({ isLoading: true });
    try {
      const response = await api.get('/availability', {
        params: {
          barberId: selectedBarber.id,
          date: selectedDate,
          serviceId: selectedService.id,
        },
      });
      set({ availableSlots: response.data.data.slots, isLoading: false });
    } catch (error) {
      set({ availableSlots: [], isLoading: false });
      console.error('Erro ao buscar horários disponíveis:', error);
    }
  },

  submitBooking: async () => {
    const {
      selectedService,
      selectedBarber,
      selectedDate,
      selectedTime,
      clientName,
      clientPhone,
      clientEmail,
    } = get();

    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime || !clientName || !clientPhone) {
      throw new Error('Todos os campos obrigatórios do agendamento não foram preenchidos.');
    }

    set({ isSubmitting: true });
    try {
      const response = await api.post('/appointments', {
        customer: {
          name: clientName,
          phone: clientPhone,
          email: clientEmail,
        },
        barberId: selectedBarber.id,
        serviceId: selectedService.id,
        date: selectedDate,
        startTime: selectedTime,
      });
      set({ isSubmitting: false });
      return response.data.data.appointment;
    } catch (error) {
      set({ isSubmitting: false });
      throw error;
    }
  },

  resetBooking: () => {
    set({
      selectedService: null,
      selectedBarber: null,
      selectedDate: '',
      selectedTime: '',
      clientName: '',
      clientPhone: '',
      clientEmail: '',
      availableSlots: [],
    });
  },
}));

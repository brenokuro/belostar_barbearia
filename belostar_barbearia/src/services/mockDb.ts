// Banco de dados simulado no LocalStorage para rodar 100% no Frontend
import { parseISO, subDays, addDays, format } from 'date-fns';

// --- Interfaces de Tipos ---
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'BARBER';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  active: boolean;
}

export interface Barber {
  id: string;
  name: string;
  bio: string;
  photo: string;
  active: boolean;
  userId: string;
  serviceIds?: string[]; // Simplificado para mock
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthDate?: string;
  notes?: string;
  points: number; // Histórico de pontos de fidelidade
}

export interface Appointment {
  id: string;
  customerId: string;
  barberId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  description: string;
  amount: number;
  date: string;
  appointmentId?: string | null;
}

export interface Commission {
  id: string;
  barberId: string;
  appointmentId: string;
  percentage: number;
  amount: number;
  createdAt: string;
}

export interface BusinessHour {
  id: string;
  dayOfWeek: number; // 0-6
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

// --- Funções Auxiliares do LocalStorage ---
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(item);
};

const setStorageItem = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// --- Seed Inicial do Banco Local ---
export const initializeMockDb = () => {
  const isSeeded = localStorage.getItem('belostar_db_seeded');
  if (isSeeded) return;

  console.log('Semeando Banco de Dados local no LocalStorage...');

  // 1. Horários de funcionamento
  const defaultHours: BusinessHour[] = [
    { id: 'h0', dayOfWeek: 0, openTime: '09:00', closeTime: '20:00', isOpen: false },
    { id: 'h1', dayOfWeek: 1, openTime: '09:00', closeTime: '20:00', isOpen: true },
    { id: 'h2', dayOfWeek: 2, openTime: '09:00', closeTime: '20:00', isOpen: true },
    { id: 'h3', dayOfWeek: 3, openTime: '09:00', closeTime: '20:00', isOpen: true },
    { id: 'h4', dayOfWeek: 4, openTime: '09:00', closeTime: '20:00', isOpen: true },
    { id: 'h5', dayOfWeek: 5, openTime: '09:00', closeTime: '20:00', isOpen: true },
    { id: 'h6', dayOfWeek: 6, openTime: '09:00', closeTime: '20:00', isOpen: true },
  ];
  setStorageItem('belostar_hours', defaultHours);

  // 2. Usuários
  const defaultUsers = [
    { id: 'u_admin', name: 'Belostar Admin', email: 'admin@belostar.com.br', role: 'ADMIN' },
    { id: 'u_bruno', name: 'Bruno Belostar', email: 'bruno@belostar.com.br', role: 'BARBER' },
    { id: 'u_thiago', name: 'Thiago Belostar', email: 'thiago@belostar.com.br', role: 'BARBER' },
  ];
  setStorageItem('belostar_users', defaultUsers);

  // 3. Serviços
  const defaultServices: Service[] = [
    { id: 's1', name: 'Corte masculino', description: 'Corte tradicional ou moderno, lavagem e finalização.', duration: 30, price: 60.00, active: true },
    { id: 's2', name: 'Fade / Degradê', description: 'Corte degradê preciso, lateral raspada e acabamento premium.', duration: 45, price: 70.00, active: true },
    { id: 's3', name: 'Barba', description: 'Barba alinhada com toalha quente e produtos de barbearia premium.', duration: 30, price: 45.00, active: true },
    { id: 's4', name: 'Corte na tesoura', description: 'Corte clássico feito inteiramente na tesoura.', duration: 45, price: 80.00, active: true },
    { id: 's5', name: 'Luzes', description: 'Descoloração global ou mechas para estilo destacado.', duration: 90, price: 120.00, active: true },
    { id: 's6', name: 'Tingimento', description: 'Cobertura de fios brancos ou pigmentação de cabelo/barba.', duration: 60, price: 100.00, active: true },
    { id: 's7', name: 'Design de sobrancelhas', description: 'Alinhamento de sobrancelha masculina na navalha.', duration: 15, price: 30.00, active: true },
  ];
  setStorageItem('belostar_services', defaultServices);

  // 4. Barbeiros
  const defaultBarbers: Barber[] = [
    { id: 'b1', name: 'Bruno Belostar', bio: 'Especialista em Fade e cortes urbanos modernos. 8 anos de experiência.', photo: '/assets/belostar_1.png', active: true, userId: 'u_bruno', serviceIds: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'] },
    { id: 'b2', name: 'Thiago Belostar', bio: 'Mestre da tesoura clássica e barboterapia. Especialista em visagismo.', photo: '/assets/belostar_2.png', active: true, userId: 'u_thiago', serviceIds: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'] },
  ];
  setStorageItem('belostar_barbers', defaultBarbers);

  // 5. Clientes
  const defaultCustomers: Customer[] = [
    { id: 'c1', name: 'Gabriel Pires', phone: '(47) 99988-7766', email: 'gabriel@gmail.com', birthDate: '1998-05-15', notes: 'Cliente prefere café expresso. Gosta de fade médio.', points: 150 },
    { id: 'c2', name: 'Lucas Silveira', phone: '(47) 99112-2334', email: 'lucas@gmail.com', birthDate: '1995-10-22', notes: 'Gosta de alinhamento com toalha fria.', points: 80 },
    { id: 'c3', name: 'Matheus Costa', phone: '(47) 98877-6655', email: 'matheus@gmail.com', birthDate: '2000-01-05', notes: 'Corta com a tesoura clássica.', points: 200 },
  ];
  setStorageItem('belostar_customers', defaultCustomers);

  // 6. Agendamentos e Financeiro
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const yesterdayStr = format(subDays(new Date(), 1), 'yyyy-MM-dd');
  const tomorrowStr = format(addDays(new Date(), 1), 'yyyy-MM-dd');

  const defaultAppointments: Appointment[] = [
    // Ontem (Completados)
    { id: 'a1', customerId: 'c1', barberId: 'b1', serviceId: 's1', date: yesterdayStr, startTime: '14:00', endTime: '14:30', status: 'COMPLETED', notes: 'Corte finalizado com pomada mate.', createdAt: subDays(new Date(), 1).toISOString() },
    { id: 'a2', customerId: 'c2', barberId: 'b2', serviceId: 's3', date: yesterdayStr, startTime: '15:30', endTime: '16:00', status: 'COMPLETED', notes: 'Barba clássica com pós barba refrescante.', createdAt: subDays(new Date(), 1).toISOString() },
    // Hoje
    { id: 'a3', customerId: 'c3', barberId: 'b1', serviceId: 's2', date: todayStr, startTime: '10:00', endTime: '10:45', status: 'COMPLETED', notes: 'Fade médio navalhado.', createdAt: new Date().toISOString() },
    { id: 'a4', customerId: 'c1', barberId: 'b2', serviceId: 's1', date: todayStr, startTime: '17:00', endTime: '17:30', status: 'CONFIRMED', notes: 'Conversado por Whatsapp.', createdAt: new Date().toISOString() },
    // Amanhã
    { id: 'a5', customerId: 'c2', barberId: 'b1', serviceId: 's2', date: tomorrowStr, startTime: '11:00', endTime: '11:45', status: 'CONFIRMED', createdAt: new Date().toISOString() },
  ];
  setStorageItem('belostar_appointments', defaultAppointments);

  // 7. Transações (Receitas do ontem e hoje, mais despesas)
  const defaultTransactions: Transaction[] = [
    // Receitas
    { id: 't1', type: 'INCOME', description: 'Serviço Corte masculino - Cliente Gabriel Pires', amount: 60.00, date: subDays(new Date(), 1).toISOString(), appointmentId: 'a1' },
    { id: 't2', type: 'INCOME', description: 'Serviço Barba - Cliente Lucas Silveira', amount: 45.00, date: subDays(new Date(), 1).toISOString(), appointmentId: 'a2' },
    { id: 't3', type: 'INCOME', description: 'Serviço Fade / Degradê - Cliente Matheus Costa', amount: 70.00, date: new Date().toISOString(), appointmentId: 'a3' },
    // Despesas
    { id: 't4', type: 'EXPENSE', description: 'Aluguel do ponto comercial', amount: 1500.00, date: subDays(new Date(), 5).toISOString() },
    { id: 't5', type: 'EXPENSE', description: 'Produtos de cabelo e pomadas (Lote)', amount: 350.00, date: subDays(new Date(), 3).toISOString() },
    { id: 't6', type: 'EXPENSE', description: 'Energia Elétrica', amount: 180.00, date: subDays(new Date(), 10).toISOString() },
  ];
  setStorageItem('belostar_transactions', defaultTransactions);

  // 8. Comissões (50% do valor do serviço para o barbeiro em serviços COMPLETED)
  const defaultCommissions: Commission[] = [
    { id: 'co1', barberId: 'b1', appointmentId: 'a1', percentage: 50.00, amount: 30.00, createdAt: subDays(new Date(), 1).toISOString() },
    { id: 'co2', barberId: 'b2', appointmentId: 'a2', percentage: 50.00, amount: 22.50, createdAt: subDays(new Date(), 1).toISOString() },
    { id: 'co3', barberId: 'b1', appointmentId: 'a3', percentage: 50.00, amount: 35.00, createdAt: new Date().toISOString() },
  ];
  setStorageItem('belostar_commissions', defaultCommissions);

  localStorage.setItem('belostar_db_seeded', 'true');
  console.log('Banco de dados local semeado com sucesso!');
};

// --- Manipulador de Requisições Mockadas ---
export async function handleMockRequest(config: any): Promise<any> {
  initializeMockDb();

  const url = config.url || '';
  const method = (config.method || 'get').toLowerCase();
  const data = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : (config.data || {});
  const params = config.params || {};

  // Extrair ID de rotas do tipo /services/:id, /barbers/:id, /appointments/:id, etc.
  const servicesRegex = /^\/services\/([a-zA-Z0-9_-]+)$/;
  const barbersRegex = /^\/barbers\/([a-zA-Z0-9_-]+)$/;
  const appointmentsRegex = /^\/appointments\/([a-zA-Z0-9_-]+)$/;
  const appointmentsStatusRegex = /^\/appointments\/([a-zA-Z0-9_-]+)\/status$/;
  const customersRegex = /^\/customers\/([a-zA-Z0-9_-]+)$/;
  const loyaltyRegex = /^\/loyalty\/([a-zA-Z0-9_-]+)$/;
  const loyaltyActionRegex = /^\/loyalty\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)$/; // customerId/action

  // --- Rotas de Autenticação (/auth) ---
  if (url === '/auth/login' && method === 'post') {
    const { email, password } = data;
    if (email === 'admin@belostar.com.br' && password === 'BelostarAdmin2026!') {
      return {
        status: 'success',
        data: {
          user: { id: 'u_admin', name: 'Belostar Admin', email: 'admin@belostar.com.br', role: 'ADMIN' },
          token: 'mock-jwt-token-admin',
          refreshToken: 'mock-jwt-refresh-token-admin'
        }
      };
    } else if (email === 'bruno@belostar.com.br' && password === 'BrunoBelostar2026!') {
      return {
        status: 'success',
        data: {
          user: { id: 'u_bruno', name: 'Bruno Belostar', email: 'bruno@belostar.com.br', role: 'BARBER' },
          token: 'mock-jwt-token-bruno',
          refreshToken: 'mock-jwt-refresh-token-bruno'
        }
      };
    } else if (email === 'thiago@belostar.com.br' && password === 'ThiagoBelostar2026!') {
      return {
        status: 'success',
        data: {
          user: { id: 'u_thiago', name: 'Thiago Belostar', email: 'thiago@belostar.com.br', role: 'BARBER' },
          token: 'mock-jwt-token-thiago',
          refreshToken: 'mock-jwt-refresh-token-thiago'
        }
      };
    }
    throw { status: 401, message: 'E-mail ou senha incorretos.' };
  }

  if (url === '/auth/logout') {
    return { status: 'success', message: 'Desconectado com sucesso.' };
  }

  if (url === '/auth/me') {
    const authHeader = config.headers?.Authorization || '';
    if (authHeader.includes('mock-jwt-token-admin')) {
      return { status: 'success', data: { user: { id: 'u_admin', name: 'Belostar Admin', email: 'admin@belostar.com.br', role: 'ADMIN' } } };
    } else if (authHeader.includes('mock-jwt-token-bruno')) {
      return { status: 'success', data: { user: { id: 'u_bruno', name: 'Bruno Belostar', email: 'bruno@belostar.com.br', role: 'BARBER' } } };
    } else if (authHeader.includes('mock-jwt-token-thiago')) {
      return { status: 'success', data: { user: { id: 'u_thiago', name: 'Thiago Belostar', email: 'thiago@belostar.com.br', role: 'BARBER' } } };
    }
    throw { status: 401, message: 'Não autorizado.' };
  }

  // --- Rotas de Serviços (/services) ---
  if (url.startsWith('/services')) {
    let services = getStorageItem<Service[]>('belostar_services', []);

    if (method === 'get') {
      const match = url.match(servicesRegex);
      if (match) {
        const s = services.find(x => x.id === match[1]);
        if (!s) throw { status: 404, message: 'Serviço não encontrado' };
        return { status: 'success', data: { service: s } };
      }
      // Filtrar ativos por padrão, a menos que all=true
      const all = params.all === 'true' || url.includes('all=true');
      if (!all) {
        services = services.filter(x => x.active);
      }
      return { status: 'success', data: { services } };
    }

    if (method === 'post') {
      const newService: Service = {
        id: 's_' + Math.random().toString(36).substr(2, 9),
        name: data.name,
        description: data.description,
        duration: Number(data.duration),
        price: Number(data.price),
        active: data.active !== undefined ? data.active : true,
      };
      services.push(newService);
      setStorageItem('belostar_services', services);
      return { status: 'success', data: { service: newService } };
    }

    if (method === 'put') {
      const match = url.match(servicesRegex);
      if (match) {
        const idx = services.findIndex(x => x.id === match[1]);
        if (idx === -1) throw { status: 404, message: 'Serviço não encontrado' };
        services[idx] = {
          ...services[idx],
          name: data.name ?? services[idx].name,
          description: data.description ?? services[idx].description,
          duration: data.duration !== undefined ? Number(data.duration) : services[idx].duration,
          price: data.price !== undefined ? Number(data.price) : services[idx].price,
          active: data.active !== undefined ? data.active : services[idx].active,
        };
        setStorageItem('belostar_services', services);
        return { status: 'success', data: { service: services[idx] } };
      }
    }

    if (method === 'delete') {
      const match = url.match(servicesRegex);
      if (match) {
        services = services.filter(x => x.id !== match[1]);
        setStorageItem('belostar_services', services);
        return { status: 'success', message: 'Serviço removido com sucesso' };
      }
    }
  }

  // --- Rotas de Barbeiros (/barbers) ---
  if (url.startsWith('/barbers')) {
    let barbers = getStorageItem<Barber[]>('belostar_barbers', []);

    if (method === 'get') {
      const match = url.match(barbersRegex);
      if (match) {
        const b = barbers.find(x => x.id === match[1]);
        if (!b) throw { status: 404, message: 'Barbeiro não encontrado' };
        return { status: 'success', data: { barber: b } };
      }
      // Filtrar ativos por padrão, a menos que all=true
      const all = params.all === 'true' || url.includes('all=true');
      if (!all) {
        barbers = barbers.filter(x => x.active);
      }
      return { status: 'success', data: { barbers } };
    }

    if (method === 'post') {
      const newBarber: Barber = {
        id: 'b_' + Math.random().toString(36).substr(2, 9),
        name: data.name,
        bio: data.bio,
        photo: data.photo || '/assets/belostar_1.png',
        active: data.active !== undefined ? data.active : true,
        userId: 'u_' + Math.random().toString(36).substr(2, 9),
        serviceIds: data.serviceIds || ['s1', 's2', 's3'],
      };
      barbers.push(newBarber);
      setStorageItem('belostar_barbers', barbers);
      return { status: 'success', data: { barber: newBarber } };
    }

    if (method === 'put') {
      const match = url.match(barbersRegex);
      if (match) {
        const idx = barbers.findIndex(x => x.id === match[1]);
        if (idx === -1) throw { status: 404, message: 'Barbeiro não encontrado' };
        barbers[idx] = {
          ...barbers[idx],
          name: data.name ?? barbers[idx].name,
          bio: data.bio ?? barbers[idx].bio,
          photo: data.photo ?? barbers[idx].photo,
          active: data.active !== undefined ? data.active : barbers[idx].active,
          serviceIds: data.serviceIds ?? barbers[idx].serviceIds,
        };
        setStorageItem('belostar_barbers', barbers);
        return { status: 'success', data: { barber: barbers[idx] } };
      }
    }

    if (method === 'delete') {
      const match = url.match(barbersRegex);
      if (match) {
        barbers = barbers.filter(x => x.id !== match[1]);
        setStorageItem('belostar_barbers', barbers);
        return { status: 'success', message: 'Barbeiro deletado com sucesso' };
      }
    }
  }

  // --- Disponibilidade (/availability) ---
  if (url.startsWith('/availability') && method === 'get') {
    const { barberId, date } = params;
    const appointments = getStorageItem<Appointment[]>('belostar_appointments', []);

    // Horários de funcionamento
    const businessHours = getStorageItem<BusinessHour[]>('belostar_hours', []);
    const dateObj = parseISO(date);
    const dayOfWeek = dateObj.getDay();
    const configDay = businessHours.find(x => x.dayOfWeek === dayOfWeek);

    if (!configDay || !configDay.isOpen) {
      return { status: 'success', data: { slots: [] } };
    }

    // Criar slots de 30 em 30 min entre openTime e closeTime
    const slots: string[] = [];
    let currentHour = parseInt(configDay.openTime.split(':')[0]);
    let currentMin = parseInt(configDay.openTime.split(':')[1]);
    const endHour = parseInt(configDay.closeTime.split(':')[0]);
    const endMin = parseInt(configDay.closeTime.split(':')[1]);

    while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
      const hourStr = currentHour.toString().padStart(2, '0');
      const minStr = currentMin.toString().padStart(2, '0');
      slots.push(`${hourStr}:${minStr}`);

      currentMin += 30;
      if (currentMin >= 60) {
        currentHour += 1;
        currentMin = 0;
      }
    }

    // Filtrar horários ocupados por agendamentos CONFIRMED ou COMPLETED na mesma data para o mesmo barbeiro
    const occupiedSlots = appointments
      .filter(x => x.barberId === barberId && x.date === date && (x.status === 'CONFIRMED' || x.status === 'COMPLETED'))
      .map(x => x.startTime);

    const availableSlots = slots.filter(s => !occupiedSlots.includes(s));

    return { status: 'success', data: { slots: availableSlots } };
  }

  // --- Rotas de Clientes (/customers) ---
  if (url.startsWith('/customers')) {
    let customers = getStorageItem<Customer[]>('belostar_customers', []);

    if (method === 'get') {
      const match = url.match(customersRegex);
      if (match) {
        const c = customers.find(x => x.id === match[1]);
        if (!c) throw { status: 404, message: 'Cliente não encontrado' };
        return { status: 'success', data: { customer: c } };
      }
      return { status: 'success', data: { customers } };
    }

    if (method === 'put') {
      const match = url.match(customersRegex);
      if (match) {
        const idx = customers.findIndex(x => x.id === match[1]);
        if (idx === -1) throw { status: 404, message: 'Cliente não encontrado' };
        customers[idx] = {
          ...customers[idx],
          name: data.name ?? customers[idx].name,
          phone: data.phone ?? customers[idx].phone,
          email: data.email ?? customers[idx].email,
          birthDate: data.birthDate ?? customers[idx].birthDate,
          notes: data.notes ?? customers[idx].notes,
        };
        setStorageItem('belostar_customers', customers);
        return { status: 'success', data: { customer: customers[idx] } };
      }
    }

    if (method === 'delete') {
      const match = url.match(customersRegex);
      if (match) {
        customers = customers.filter(x => x.id !== match[1]);
        setStorageItem('belostar_customers', customers);
        return { status: 'success', message: 'Cliente deletado com sucesso' };
      }
    }
  }

  // --- Rotas de Agendamentos (/appointments) ---
  if (url.startsWith('/appointments')) {
    let appointments = getStorageItem<Appointment[]>('belostar_appointments', []);
    let customers = getStorageItem<Customer[]>('belostar_customers', []);
    const services = getStorageItem<Service[]>('belostar_services', []);
    const barbers = getStorageItem<Barber[]>('belostar_barbers', []);

    if (method === 'get') {
      // Filtragem por data, barbeiro, etc.
      let filtered = [...appointments];

      if (params.date) {
        filtered = filtered.filter(x => x.date === params.date);
      }
      if (params.barberId) {
        filtered = filtered.filter(x => x.barberId === params.barberId);
      }
      if (params.status) {
        filtered = filtered.filter(x => x.status === params.status);
      }

      // Popular relacionamentos
      const populated = filtered.map(app => {
        const customer = customers.find(c => c.id === app.customerId) || { name: 'Cliente Desconhecido', phone: '', email: '' };
        const service = services.find(s => s.id === app.serviceId) || { name: 'Serviço Desconhecido', price: 0, duration: 30 };
        const barber = barbers.find(b => b.id === app.barberId) || { name: 'Barbeiro Desconhecido' };
        return {
          ...app,
          customer,
          service,
          barber,
        };
      });

      // Ordenação: mais antigos primeiro na agenda diária, ou decrescente de criação
      populated.sort((a, b) => (a.startTime > b.startTime ? 1 : -1));

      return { status: 'success', data: { appointments: populated } };
    }

    if (method === 'post') {
      // Registrar agendamento (Fluxo rápido no admin ou fluxo de reserva do cliente)
      const { customer, barberId, serviceId, date, startTime } = data;

      // 1. Procurar ou Criar Cliente pelo telefone/email
      let client = customers.find(c => c.phone === customer.phone || c.email === customer.email);
      if (!client) {
        client = {
          id: 'c_' + Math.random().toString(36).substr(2, 9),
          name: customer.name,
          phone: customer.phone,
          email: customer.email || '',
          points: 10, // Pontuação inicial de fidelidade
        };
        customers.push(client);
        setStorageItem('belostar_customers', customers);
      } else {
        // Acumular pontos por agendamento
        client.points += 10;
        setStorageItem('belostar_customers', customers);
      }

      // Buscar serviço para calcular duração
      const service = services.find(s => s.id === serviceId);
      if (!service) throw { status: 404, message: 'Serviço não cadastrado' };

      // Calcular término
      const duration = service.duration;
      let endHour = parseInt(startTime.split(':')[0]);
      let endMin = parseInt(startTime.split(':')[1]) + duration;
      while (endMin >= 60) {
        endHour += 1;
        endMin -= 60;
      }
      const endTime = `${endHour.toString().padStart(2, '0')}:${endMin.toString().padStart(2, '0')}`;

      const newApp: Appointment = {
        id: 'a_' + Math.random().toString(36).substr(2, 9),
        customerId: client.id,
        barberId,
        serviceId,
        date,
        startTime,
        endTime,
        status: 'CONFIRMED',
        notes: data.notes || '',
        createdAt: new Date().toISOString(),
      };

      appointments.push(newApp);
      setStorageItem('belostar_appointments', appointments);

      return { status: 'success', data: { appointment: newApp } };
    }

    if (method === 'patch') {
      // Alterar status: COMPLETED, CANCELLED
      const match = url.match(appointmentsStatusRegex);
      if (match) {
        const idx = appointments.findIndex(x => x.id === match[1]);
        if (idx === -1) throw { status: 404, message: 'Agendamento não encontrado' };

        const oldStatus = appointments[idx].status;
        const newStatus = data.status;

        appointments[idx].status = newStatus;
        setStorageItem('belostar_appointments', appointments);

        // Se completado, gerar receita e comissão
        if (newStatus === 'COMPLETED' && oldStatus !== 'COMPLETED') {
          const app = appointments[idx];
          const service = services.find(s => s.id === app.serviceId)!;
          const customer = customers.find(c => c.id === app.customerId)!;

          let transactions = getStorageItem<Transaction[]>('belostar_transactions', []);
          const newTx: Transaction = {
            id: 't_' + Math.random().toString(36).substr(2, 9),
            type: 'INCOME',
            description: `Serviço ${service.name} - Cliente ${customer.name}`,
            amount: service.price,
            date: new Date().toISOString(),
            appointmentId: app.id,
          };
          transactions.push(newTx);
          setStorageItem('belostar_transactions', transactions);

          // Comissão (50%)
          let commissions = getStorageItem<Commission[]>('belostar_commissions', []);
          const newComm: Commission = {
            id: 'co_' + Math.random().toString(36).substr(2, 9),
            barberId: app.barberId,
            appointmentId: app.id,
            percentage: 50.00,
            amount: service.price * 0.5,
            createdAt: new Date().toISOString(),
          };
          commissions.push(newComm);
          setStorageItem('belostar_commissions', commissions);
        }

        return { status: 'success', data: { appointment: appointments[idx] } };
      }
    }

    if (method === 'delete') {
      const match = url.match(appointmentsRegex);
      if (match) {
        appointments = appointments.filter(x => x.id !== match[1]);
        setStorageItem('belostar_appointments', appointments);
        return { status: 'success', message: 'Agendamento removido' };
      }
    }
  }

  // --- Rota de Fidelidade (/loyalty) ---
  if (url.startsWith('/loyalty')) {
    let customers = getStorageItem<Customer[]>('belostar_customers', []);

    const matchAction = url.match(loyaltyActionRegex);
    if (matchAction && method === 'post') {
      const customerId = matchAction[1];
      const action = matchAction[2]; // 'stamps' ou 'redeem'
      const idx = customers.findIndex(x => x.id === customerId);
      if (idx === -1) throw { status: 404, message: 'Cliente não encontrado' };

      if (action === 'stamps') {
        const count = Number(data.count || 1);
        customers[idx].points += count * 10;
        setStorageItem('belostar_customers', customers);
        return { status: 'success', data: { customer: customers[idx] } };
      }

      if (action === 'redeem') {
        if (customers[idx].points < 100) {
          throw { status: 400, message: 'Pontuação de fidelidade insuficiente para resgate.' };
        }
        customers[idx].points -= 100;
        setStorageItem('belostar_customers', customers);
        return { status: 'success', data: { customer: customers[idx] } };
      }
    }

    const matchGet = url.match(loyaltyRegex);
    if (matchGet && method === 'get') {
      const c = customers.find(x => x.id === matchGet[1]);
      if (!c) throw { status: 404, message: 'Conta fidelidade não encontrada' };
      return { status: 'success', data: { points: c.points, loyaltyAccount: { points: c.points } } };
    }
  }

  // --- Rotas Financeiras (/financial) ---
  if (url.startsWith('/financial')) {
    const transactions = getStorageItem<Transaction[]>('belostar_transactions', []);
    const commissions = getStorageItem<Commission[]>('belostar_commissions', []);
    const barbers = getStorageItem<Barber[]>('belostar_barbers', []);
    const appointments = getStorageItem<Appointment[]>('belostar_appointments', []);
    const services = getStorageItem<Service[]>('belostar_services', []);

    if (url.includes('/summary') && method === 'get') {
      const todayStr = format(new Date(), 'yyyy-MM-dd');
      const currentMonthStr = format(new Date(), 'yyyy-MM');

      // 1. Receita diária (incomes de hoje)
      const dailyRevenue = transactions
        .filter(x => x.type === 'INCOME' && x.date.startsWith(todayStr))
        .reduce((a, b) => a + b.amount, 0);

      // 2. Receita mensal (incomes do mês)
      const monthlyRevenue = transactions
        .filter(x => x.type === 'INCOME' && x.date.includes(currentMonthStr))
        .reduce((a, b) => a + b.amount, 0);

      // 3. Despesas mensais (expenses do mês)
      const monthlyExpenses = transactions
        .filter(x => x.type === 'EXPENSE' && x.date.includes(currentMonthStr))
        .reduce((a, b) => a + b.amount, 0);

      const monthlyProfit = monthlyRevenue - monthlyExpenses;

      // 4. Quantidade de atendimentos concluídos
      const completedCount = appointments.filter(x => x.status === 'COMPLETED').length;

      // 5. Ticket médio (faturamento de serviços concluídos / total concluídos)
      const completedIncomes = transactions
        .filter(x => x.type === 'INCOME' && x.appointmentId)
        .reduce((a, b) => a + b.amount, 0);
      const averageTicket = completedCount > 0 ? completedIncomes / completedCount : 0;

      // 6. Contagem de clientes
      const newCustomersCount = getStorageItem<Customer[]>('belostar_customers', []).length;

      // 7. Cancelamentos
      const cancellationsCount = appointments.filter(x => x.status === 'CANCELLED').length;

      // 8. Serviço mais vendido
      const completedApps = appointments.filter(x => x.status === 'COMPLETED');
      const serviceCounts: Record<string, number> = {};
      completedApps.forEach(x => {
        serviceCounts[x.serviceId] = (serviceCounts[x.serviceId] || 0) + 1;
      });
      let topServiceId = '';
      let topServiceCount = 0;
      Object.entries(serviceCounts).forEach(([id, count]) => {
        if (count > topServiceCount) {
          topServiceCount = count;
          topServiceId = id;
        }
      });
      const topService = topServiceId ? {
        name: services.find(s => s.id === topServiceId)?.name || 'Serviço',
        count: topServiceCount
      } : null;

      // 9. Barbeiro Destaque
      const barberRevenues: Record<string, number> = {};
      completedApps.forEach(x => {
        const service = services.find(s => s.id === x.serviceId);
        const price = service ? service.price : 0;
        barberRevenues[x.barberId] = (barberRevenues[x.barberId] || 0) + price;
      });
      let topBarberId = '';
      let topBarberRevenue = 0;
      Object.entries(barberRevenues).forEach(([id, rev]) => {
        if (rev > topBarberRevenue) {
          topBarberRevenue = rev;
          topBarberId = id;
        }
      });
      const topBarber = topBarberId ? {
        name: barbers.find(b => b.id === topBarberId)?.name || 'Barbeiro',
        revenue: topBarberRevenue
      } : null;

      return {
        status: 'success',
        data: {
          dailyRevenue,
          monthlyRevenue,
          monthlyExpenses,
          monthlyProfit,
          completedCount,
          averageTicket,
          newCustomersCount,
          recurrentCustomersCount: 0,
          cancellationsCount,
          noShowsCount: 0,
          topService,
          topBarber
        }
      };
    }

    if (url.includes('/commissions') && method === 'get') {
      const completedApps = appointments.filter(x => x.status === 'COMPLETED');
      const customers = getStorageItem<Customer[]>('belostar_customers', []);

      const reports = barbers.map(barber => {
        const barberApps = completedApps.filter(x => x.barberId === barber.id);

        const populatedApps = barberApps.map(app => {
          const customer = customers.find(c => c.id === app.customerId) || { name: 'Cliente Desconhecido', phone: '', email: '' };
          const service = services.find(s => s.id === app.serviceId) || { name: 'Serviço Desconhecido', price: 0 };
          const commission = commissions.find(co => co.appointmentId === app.id) || { amount: service.price * 0.5 };

          return {
            ...app,
            customer,
            service,
            commission,
          };
        });

        const totalCommissions = populatedApps.reduce((acc, curr) => acc + curr.commission.amount, 0);

        return {
          barberId: barber.id,
          barberName: barber.name,
          appointmentsCount: populatedApps.length,
          totalCommissions,
          appointments: populatedApps,
        };
      });

      return { status: 'success', data: { commissions: reports } };
    }

    if (url.includes('/transactions')) {
      if (method === 'get') {
        return { status: 'success', data: { transactions } };
      }
      if (method === 'post') {
        // Criar despesa
        const newTx: Transaction = {
          id: 't_' + Math.random().toString(36).substr(2, 9),
          type: 'EXPENSE',
          description: data.description,
          amount: Number(data.amount),
          date: data.date || new Date().toISOString(),
        };
        transactions.push(newTx);
        setStorageItem('belostar_transactions', transactions);
        return { status: 'success', data: { transaction: newTx } };
      }
    }
  }

  // --- Rotas de Configuração de Horários (/settings) ---
  if (url.startsWith('/settings')) {
    const hours = getStorageItem<BusinessHour[]>('belostar_hours', []);

    if (method === 'get') {
      return { status: 'success', data: { hours } };
    }

    if (method === 'put') {
      const updatedHours = data.hours as BusinessHour[];
      setStorageItem('belostar_hours', updatedHours);
      return { status: 'success', data: { hours: updatedHours } };
    }
  }

  throw { status: 404, message: 'Rota ou recurso não encontrado.' };
}

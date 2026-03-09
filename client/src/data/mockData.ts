export interface Service {
    id: number;
    name: string;
    price: number;
    time: string;
}

export interface Professional {
    id: number;
    name: string;
}

export const services: Service[] = [
    { id: 1, name: 'Corte + Barba', price: 70.00, time: '50 min' },
    { id: 2, name: 'Barba Completa', price: 35.00, time: '25 min' },
    { id: 3, name: 'Tratamento Capilar', price: 80.00, time: '40 min' },
    { id: 4, name: 'Corte Infantil', price: 50.00, time: '40 min' },
    { id: 5, name: 'Degradê', price: 20.00, time: '20 min' },
    { id: 6, name: 'Corte de Cabelo (Social)', price: 45.00, time: '30 min' },
];

export const professionals: Professional[] = [
    { id: 1, name: 'Bruno' },
    { id: 2, name: 'Vini Barber' },
    { id: 3, name: 'Mestre Japa' },
    { id: 4, name: 'Barba Negra' },
];

export const availableTimes = [
    '08:00', '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00'
];

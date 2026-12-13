// Spanish text for the services (the /es/servicios/ page). Ids, icons and photos come from services.ts.
import { services, type Service } from './services';

const es: Record<string, Omit<Service, 'id' | 'image' | 'icon'>> = {
  'airport-transfer': {
    title: 'Traslados al aeropuerto',
    short: 'Te recogemos en el aeropuerto de Medellín, Cartagena o Bogotá y te llevamos directo a tu hotel, con un conductor esperándote.',
    intro: '¿Llegas a Colombia? Un conductor te espera a la salida con un letrero y te lleva directo a tu hotel. Sin taxis, sin regatear y sin estrés después de un vuelo largo.',
    points: ['El conductor te espera a la salida con un letrero', 'Seguimiento del vuelo, aunque se retrase', 'Medellín, Cartagena y Bogotá', 'Vehículos para parejas, familias y grupos'],
    formTitle: 'Reserva tu traslado al aeropuerto',
    fields: [
      { name: 'landing_date', label: '¿Cuándo llegas?', type: 'date' },
      { name: 'landing_airport', label: '¿A qué aeropuerto llegas?', type: 'select', options: ['Medellín', 'Cartagena', 'Bogotá'] },
      { name: 'destination', label: '¿A dónde vas?', type: 'text', placeholder: 'Dirección o nombre del hotel', full: true },
    ],
  },
  transfers: {
    title: 'Traslados entre ciudades',
    short: 'Transporte privado entre ciudades: Medellín, Salento y el Eje Cafetero, Guatapé, Jardín y más.',
    intro: '¿Te mueves a otra ciudad? Un traslado privado puerta a puerta, con un conductor local que conoce el camino. Puedes parar en la vía para ver un paisaje, comer o visitar algo.',
    points: ['Puerta a puerta, de hotel a hotel', 'Paradas en el camino si quieres', 'Precio fijo acordado antes', 'Coordinado personalmente con Yonatan'],
    formTitle: 'Reserva un traslado entre ciudades',
    routes: [{ from: 'Medellín', to: 'Salento', image: 'salento-colombia-wax-palm', note: 'El Valle del Cocora y las palmas de cera, unas 6–7 horas' }],
    fields: [
      { name: 'from', label: 'Desde', type: 'text', placeholder: 'Ej.: Medellín' },
      { name: 'to', label: 'Hasta', type: 'text', placeholder: 'Ej.: Guatapé' },
      { name: 'date', label: 'Fecha', type: 'date' },
    ],
  },
  flights: {
    title: 'Reserva de vuelos',
    short: 'Vuelos nacionales en Colombia e internacionales: buscamos el vuelo indicado y lo reservamos por ti.',
    intro: '¿Necesitas un vuelo dentro de Colombia o al exterior? Buscamos el vuelo que encaja con tu ruta, comparamos precios y horarios, y lo reservamos por ti.',
    points: ['Vuelos nacionales e internacionales', 'Comparamos aerolíneas, precios y horarios', 'Ajustado a tu ruta y tus tours', 'Ayuda con equipaje y cambios'],
    formTitle: 'Solicitud de reserva de vuelo',
    fields: [
      { name: 'from', label: 'Desde', type: 'text', placeholder: 'Ej.: Medellín' },
      { name: 'to', label: 'Hacia', type: 'text', placeholder: 'Ej.: Cartagena' },
      { name: 'date', label: 'Fecha', type: 'date' },
    ],
  },
  'trip-planning': {
    title: 'Planeación de tu viaje',
    short: '¿No sabes por dónde empezar? Te armamos un itinerario personal por Colombia.',
    intro: '¿Confundido? ¿No sabes por dónde empezar? ¡Para eso estamos! Háblame y te armo un itinerario a tu medida: destinos, orden, alojamiento, tours, traslados y vuelos.',
    points: ['Itinerario personal según tu tiempo y presupuesto', 'Recomendaciones que conozco de verdad', 'Traslados, vuelos y tours coordinados', 'Acompañamiento personal por WhatsApp durante todo tu viaje'],
    formTitle: 'Planeemos tu viaje',
    fields: [
      { name: 'arrival_date', label: '¿Cuándo llegas?', type: 'date' },
      { name: 'days', label: '¿Por cuántos días?', type: 'text', placeholder: 'Ej.: dos semanas' },
      { name: 'message', label: 'Cuéntanos un poco: qué te gusta y qué es importante para ti', type: 'textarea', full: true, required: false },
    ],
  },
};

export const servicesEs: Service[] = services.map((s) => ({ ...s, ...es[s.id] }));

/** Spanish destination names (cards and filters on the Spanish site). */
export const destNamesEs: Record<string, string> = {
  medellin: 'Medellín',
  guatape: 'Guatapé',
  jardin: 'Jardín',
  antioquia: 'Pueblos de Antioquia',
  salento: 'Eje Cafetero (Salento)',
  cartagena: 'Cartagena',
  'santa-marta': 'Santa Marta',
  amazonas: 'Amazonas (Leticia)',
};

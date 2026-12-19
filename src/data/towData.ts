export type VehicleCategory =
  | 'turismo'
  | 'furgoneta'
  | 'motocicleta'
  | 'vehiculo-ligero';

export type ServiceReason =
  | 'averia'
  | 'traslado'
  | 'bloqueado'
  | 'accidente';

export type TimeSlot = 'diurno' | 'nocturno';

export type PaymentOption = 'Bizum' | 'Tarjeta en grúa' | 'Efectivo';

export interface BrandContact {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  email: string;
  address: string;
  mapsUrl: string;
  fleetAssetPath: string;
  logoAssetPath: string;
  fleetWidePath: string;
  fleetFrontPath: string;
  fleetSidePath: string;
}

export const BRAND_CONTACT: BrandContact = {
  name: 'JGrúas Maravilla',
  phoneDisplay: '653 983 911',
  phoneHref: 'tel:+34653983911',
  whatsappDigits: '34653983911',
  email: 'gruasmaravilla@gmail.com',
  address: 'Ronda de les Marjals 35, 46713 Playa de Bellreguard (Valencia)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ronda+de+les+Marjals+35,+46713+Playa+de+Bellreguard,+Valencia',
  fleetAssetPath: '/assets/aistudio/IMG-20261207-WA0000_197325f6.jpg',
  logoAssetPath: '/assets/jgruas_logo.jpg',
  fleetWidePath: '/assets/jgruas_flota.jpg',
  fleetFrontPath: '/assets/jgruas_frontal.jpg',
  fleetSidePath: '/assets/jgruas_lateral.jpg',
};

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  coverageNote: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Asistencia urgente en carretera 24h',
    summary:
      'Salida directa ante averías mecánicas, fallos eléctricos, pinchazos o pérdida de llave en cualquier vía de La Safor.',
    detail:
      'Atendemos incidencias en casco urbano, playas, polígonos industriales y enlaces rápidos como la N-332, AP-7 y CV-60 durante las 24 horas.',
    coverageNote: 'Respuesta media 15–25 min en zona Safor',
  },
  {
    number: '02',
    title: 'Traslado programado de vehículos',
    summary:
      'Portes puerta a puerta entre domicilio, taller mecánico, concesionario, compraventa o estación ITV.',
    detail:
      'Carga limpia sobre plataforma deslizante Iveco Daily con protección de bajos y sujeción multipunto en llanta sin rozaduras.',
    coverageNote: 'Ruta local, provincial e interurbana',
  },
  {
    number: '03',
    title: 'Rescate de motocicletas y furgonetas',
    summary:
      'Equipamiento adaptado para dos ruedas, scooters, quads y furgonetas comerciales hasta 3.500 kg de MMA.',
    detail:
      'Empleamos cepo delantero estabilizador para motocicletas y cabrestante eléctrico guiado para furgonetas o vehículos sin tracción.',
    coverageNote: 'Cinchas homologadas y rampa de ángulo bajo',
  },
  {
    number: '04',
    title: 'Extracción en accesos estrechos y garajes',
    summary:
      'Maniobrabilidad precisa en calles peatonales, paseos marítimos, caminos rurales y salidas de sótano.',
    detail:
      'Nuestra plataforma compacta accede donde los camiones pesados no entran, reduciendo tiempos de corte de vía y espera.',
    coverageNote: 'Base operativa en Playa de Bellreguard',
  },
];

export interface VehicleSpec {
  id: VehicleCategory;
  label: string;
  headline: string;
  description: string;
  maxWeight: string;
  tieDownSystem: string;
  rampProfile: string;
  imageUrl: string;
  imageAlt: string;
  commonCases: string[];
}

export const VEHICLE_SPECS: VehicleSpec[] = [
  {
    id: 'turismo',
    label: 'Turismos',
    headline: 'Carga suave para berlinas, compactos, SUV y deportivos',
    description:
      'Plataforma hidráulica inclinable con ángulo reducido para proteger paragolpes bajos, faldones y sensores delanteros.',
    maxWeight: 'Hasta 2.600 kg por turismo',
    tieDownSystem: '4 puntos de amarre sobre banda de rodadura',
    rampProfile: 'Rampa deslizante con calzos de baja inclinación',
    imageUrl: '/assets/jgruas_flota.jpg',
    imageAlt:
      'Flota real Iveco Daily de JGrúas Maravilla preparada para carga de turismos',
    commonCases: [
      'Avería de motor, embrague o alternador',
      'Pinchazo sin rueda de repuesto',
      'Traslado a taller oficial o paso de ITV',
    ],
  },
  {
    id: 'furgoneta',
    label: 'Furgonetas',
    headline: 'Rescate para furgones comerciales, campers y reparto',
    description:
      'Chasis Iveco Daily preparado para carga estable de furgonetas de reparto, vehículos de obra y furgones camperizados.',
    maxWeight: 'Hasta 3.500 kg MMA en plataforma',
    tieDownSystem: 'Cabrestante eléctrico + eslingas reforzadas',
    rampProfile: 'Plataforma larga de acero antideslizante',
    imageUrl: '/assets/jgruas_lateral.jpg',
    imageAlt:
      'Vista lateral real de la grúa plataforma Iveco Daily de JGrúas Maravilla para furgonetas',
    commonCases: [
      'Inmovilización en reparto urbano o polígonos',
      'Traslado con carga o herramienta profesional',
      'Asistencia en autovía AP-7 y nacional N-332',
    ],
  },
  {
    id: 'motocicleta',
    label: 'Motocicletas',
    headline: 'Sujeción vertical segura para motos y scooters',
    description:
      'Transporte en posición vertical con tope de rueda delantera y cinchas textiles suaves que evitan tensiones sobre carenados y manillares.',
    maxWeight: 'Scooters, trail, naked y gran cilindrada',
    tieDownSystem: 'Cepo frontal bloqueado + 4 cinchas textiles',
    rampProfile: 'Carril de carga continua sin escalón',
    imageUrl: '/src/assets/images/real_tow_motocicleta_1796672781806.jpg',
    imageAlt:
      'Grúa plataforma Iveco Daily trasladando una motocicleta asegurada con cinchas y cepo delantero',
    commonCases: [
      'Fallo eléctrico, batería o avería en ruta',
      'Pinchazo en carretera de costa o puerto',
      'Traslado entre particulares o concesionarios',
    ],
  },
  {
    id: 'vehiculo-ligero',
    label: 'Vehículos ligeros',
    headline: 'Movilidad urbana, microcoches y cuadriciclos',
    description:
      'Recogida rápida para vehículos sin carnet, cuadriciclos eléctricos, buggies y pequeños utilitarios de servicio.',
    maxWeight: 'Desde 350 kg hasta 1.500 kg',
    tieDownSystem: 'Anclaje regulable para vías estrechas',
    rampProfile: 'Piso continuo apto para ruedas de pequeño diámetro',
    imageUrl: '/assets/jgruas_frontal.jpg',
    imageAlt:
      'Unidad frontal real Iveco Daily de JGrúas Maravilla Servicio 24H matrícula 4148 JVL',
    commonCases: [
      'Agotamiento de batería en microcoche eléctrico',
      'Fallo de transmisión o bloqueo de freno',
      'Porte seguro a servicio técnico especializado',
    ],
  },
];

export interface CoverageZone {
  id: string;
  name: string;
  distanceKm: number;
  etaWindow: string;
  corridors: string;
  highlights: string;
  mapsQuery: string;
  baseSurchargeEur: number;
}

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: 'bellreguard',
    name: 'Playa de Bellreguard y Bellreguard',
    distanceKm: 2,
    etaWindow: '10–15 min',
    corridors: 'Ronda de les Marjals · N-332 · Camino de la Playa',
    highlights: 'Base operativa principal. Despacho inmediato 24 horas.',
    mapsQuery: 'Playa+de+Bellreguard,+Valencia',
    baseSurchargeEur: 0,
  },
  {
    id: 'gandia',
    name: 'Gandía y Grau i Platja',
    distanceKm: 6,
    etaWindow: '12–20 min',
    corridors: 'N-332 · CV-670 · Puerto y Playa de Gandía',
    highlights: 'Cobertura completa en centro urbano, polígonos y zona marítima.',
    mapsQuery: 'Gandia,+Valencia',
    baseSurchargeEur: 5,
  },
  {
    id: 'oliva',
    name: 'Oliva y Oliva Nova',
    distanceKm: 9,
    etaWindow: '15–22 min',
    corridors: 'N-332 · Enlace AP-7 Salida 61 · CV-678',
    highlights: 'Asistencia continua en casco urbano, playas y accesos AP-7.',
    mapsQuery: 'Oliva,+Valencia',
    baseSurchargeEur: 10,
  },
  {
    id: 'daimus-miramar-piles',
    name: 'Daimús, Guardamar, Miramar y Piles',
    distanceKm: 4,
    etaWindow: '10–18 min',
    corridors: 'Vía litoral · CV-670 · N-332',
    highlights: 'Acceso ágil en zonas residenciales costeras y calles estrechas.',
    mapsQuery: 'Miramar,+Valencia',
    baseSurchargeEur: 5,
  },
  {
    id: 'xeraco-tavernes',
    name: 'Xeraco y Tavernes de la Valldigna',
    distanceKm: 16,
    etaWindow: '20–28 min',
    corridors: 'N-332 · AP-7 Salida 59 · CV-50',
    highlights: 'Cobertura norte de La Safor, playas y carretera de acceso interior.',
    mapsQuery: 'Tavernes+de+la+Valldigna,+Valencia',
    baseSurchargeEur: 18,
  },
  {
    id: 'interior-safor',
    name: 'Real de Gandía, Palma, Villalonga y CV-60',
    distanceKm: 12,
    etaWindow: '18–25 min',
    corridors: 'CV-60 · CV-680 · CV-685',
    highlights: 'Rescate en corredor interior hacia Ontinyent y comarcas vecinas.',
    mapsQuery: 'Real+de+Gandia,+Valencia',
    baseSurchargeEur: 14,
  },
];

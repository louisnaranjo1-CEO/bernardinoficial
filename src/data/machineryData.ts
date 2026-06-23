import { Machine, Testimonial, DealerBranch } from '../types';

export const MACHINERY_DATA: Machine[] = [
  // CATEGORIA 1: PULVERIZADORAS
  {
    id: 'pulve_ibis_manual',
    name: 'Pulverizadora Bernardin Línea Ibis Manual',
    category: 'pulverizadoras',
    model: 'Equipos Suspendidos y de Arrastre',
    benefitText: 'Chasis ultra-liviano de alta tracción y resistencia',
    productivityMetric: 'Excelente pulverización en botalones de apertura manual',
    imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800',
    description: 'Tanque de producto construido en polietileno de alta densidad. Tanque de agua limpia para lavado de circuito y manos. Bomba de pulverización a diafragma con regulador manual y manómetro.',
    specs: {
      'Bomba': 'Diafragma de 100 lts/min / 140 lts/min',
      'Suspensión': 'Sistema de enganche rápido CAT II',
      'Mangueras': 'Línea de pulverizado en PTFE de alta presión',
      'Opcionales': 'Tanque de agua limpia adicional (USD 125,0) y filtros de llenado'
    },
    priceVariants: [
      { name: 'Tanque 300 lts - Ancho de trabajo 10 m (Manual)', price: '1.931,00' },
      { name: 'Tanque 400 lts - Ancho de trabajo 12 m (Manual)', price: '2.042,00' },
      { name: 'Tanque 600 lts - Ancho de trabajo 12 m (Manual)', price: '2.752,00' },
      { name: 'Tanque 800 lts - Ancho de trabajo 12 m (Manual)', price: '3.412,00' }
    ]
  },
  {
    id: 'pulve_ibis_premium',
    name: 'Pulverizadora Bernardin Línea Ibis Premium',
    category: 'pulverizadoras',
    model: 'Estabilizador con Levante Hidráulico y Bomba UDOR',
    benefitText: 'Estabilizador de botalón con suspensión flotante',
    productivityMetric: 'Bomba italiana UDOR para alto régimen de caudal continuo',
    imageUrl: 'https://images.unsplash.com/photo-1594913785162-e6785b49d524?auto=format&fit=crop&q=80&w=800',
    description: 'Tanque de producto construido en polietileno de alta densidad. Incorpora sistema de levante hidráulico para botalón y bomba premium de alta gama para agricultura tecnificada.',
    isNew: true,
    specs: {
      'Bomba': 'UDOR alta gama a diafragma premium (140 lts/min)',
      'Altura': 'Regulación de altura botalón hidráulica',
      'Estabilizador': 'Mecánico / Neumático dinámico integrado',
      'Picos': 'Picos Triples a 50cm con sistema antigoteo'
    },
    priceVariants: [
      { name: 'Tanque 600 lts - Ancho de trabajo 14 m (Flotante)', price: '5.622,00' },
      { name: 'Tanque 600 lts - Ancho de trabajo 16 m (Flotante)', price: '5.872,00' },
      { name: 'Tanque 800 lts - Ancho de trabajo 16 m (Flotante)', price: '6.281,00' }
    ]
  },
  {
    id: 'pulve_xion_arag',
    name: 'Pulverizadora Bernardin Línea Xion ARAG Control',
    category: 'pulverizadoras',
    model: 'Control ARAG de 5 secciones',
    benefitText: 'Válvula de control ARAG regulada con altísima exactitud',
    productivityMetric: 'Presión controlada electrónicamente para dosificación homogénea',
    imageUrl: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=800',
    description: 'La máxima expresión tecnológica en pulverización suspendida. Agitadores de producto y panel de comando ARAG de última generación. Líneas de pulverizado en acero inoxidable.',
    specs: {
      'Bomba': 'Udor diafragma 170 lts/min o 260 lts/min',
      'Cubiertas': 'Medidas reforzadas 9.50x32 / 11.20x42 para lodo',
      'Panel': 'ARAG eléctrico o computadora de secciones opcional',
      'Apertura': 'Cierre y regulador de altura 100% hidráulico'
    },
    priceVariants: [
      { name: 'Tanque 1500 lts - Ancho 16m - Bomba 140 lts/min (Manual)', price: '15.141,00' },
      { name: 'Tanque 2000 lts - Ancho 16m - Bomba 170 lts/min (Manual)', price: '21.567,00' },
      { name: 'Tanque 2500 lts - Ancho 16m - Bomba 200 lts/min (Manual)', price: '22.437,00' },
      { name: 'Tanque 1500 lts - Ancho 18m - Bomba 170 lts/min (Hidráulica/ARAG)', price: '36.610,00' },
      { name: 'Tanque 2000 lts - Ancho 18m - Bomba 170 lts/min (Hidráulica/ARAG)', price: '46.024,00' },
      { name: 'Tanque 2000 lts - Ancho 21m - Bomba 260 lts/min (Hidráulica/ARAG)', price: '52.492,00' },
      { name: 'Tanque 2500 lts - Ancho 16m - Bomba 260 lts/min (Hidráulica/ARAG)', price: '53.126,00' }
    ]
  },

  // CATEGORIA 2: FERTILIZADORAS
  {
    id: 'fert_sirius_primum',
    name: 'Fertilizadora Bernardin Sirius & Primum',
    category: 'fertilizadoras',
    model: 'Gama de Fertilizadoras Suspendidas por Gravedad',
    benefitText: 'Distribución homogénea monodisco o bidisco de alta penetración',
    productivityMetric: 'Ancho de labor regulable de 6 a 24 metros según ciclo',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800',
    description: 'Tolva de acero con pintura horneada o acero inoxidable a elección. Paletas esparcidoras y platos construidos íntegramente en acero inoxidable para evitar corrosión química por nitrógeno/urea.',
    specs: {
      'Distribución': 'Monodisco en Sirius / Bidisco en Primum',
      'Removedor': 'Removedores rotativos horizontales integrados',
      'Regulación': 'Manual de dosificación milimétrica con palanca externa',
      'Opcionales': 'Distribuidor localizador lateral, lona cobertora'
    },
    priceVariants: [
      { name: 'Línea XA - Tolva 350 lts, manual por Gravedad', price: '815,00' },
      { name: 'Línea SIRIUS - Tolva 500 lts', price: '4.101,00' },
      { name: 'Línea SIRIUS - Tolva 1000 lts', price: '4.826,00' },
      { name: 'Línea PRIMUM - Tolva 900 lts', price: '4.562,00' },
      { name: 'Línea PRIMUM - Tolva 2500 lts', price: '5.254,00' },
      { name: 'Línea PRIMUM Inoxidable - Tolva 900 lts', price: '5.551,00' },
      { name: 'Línea PRIMUM Inoxidable - Tolva 2500 lts', price: '6.827,00' }
    ]
  },
  {
    id: 'fert_infinity_vortex',
    name: 'Fertilizadora Bernardin Infinity & Vortex',
    category: 'fertilizadoras',
    model: 'Fertilizadoras Suspendidas Bidisco de Alta Capacidad',
    benefitText: 'Ancho de labor extraordinario de 36 metros',
    productivityMetric: 'Exclusivo sistema de corte individual y removedores horizontales',
    imageUrl: 'https://images.unsplash.com/photo-1534013414124-8141ee174e1a?auto=format&fit=crop&q=80&w=800',
    description: 'Diseñadas para grandes extensiones de cultivo. Equipadas con componentes de regulación de alta precisión y chasis de montaje reforzado sobre falso bastidor.',
    specs: {
      'Ancho de Labor': 'Hasta 36 m de distribución simétrica',
      'Sistema': 'Corte individual por disco mediante cilindros independientes',
      'Componentes': 'Toda la línea de contacto fabricada en acero inoxidable',
      'Chasis': 'Compatible con carro de arrastre simple o balancín'
    },
    priceVariants: [
      { name: 'Línea INFINITY - Tolva 900 lts', price: '4.612,00' },
      { name: 'Línea INFINITY - Tolva 2500 lts', price: '5.304,00' },
      { name: 'Línea INFINITY Inoxidable - Tolva 1700 lts', price: '6.532,00' },
      { name: 'Línea VORTEX - Tolva 2750 lts', price: '6.506,00' },
      { name: 'Línea VORTEX - Tolva 4000 lts', price: '7.198,00' },
      { name: 'Línea VORTEX Inoxidable - Tolva 1300 lts', price: '7.412,00' },
      { name: 'Línea VORTEX Inoxidable - Tolva 2000 lts', price: '8.212,00' }
    ]
  },
  {
    id: 'fert_arrastre_cinta',
    name: 'Fertilizadoras de Cinta M3000, Quasar & Magnum',
    category: 'fertilizadoras',
    model: 'Dosificación por Cinta Transportadora y Platos Bidisco',
    benefitText: 'Accionamiento proporcional y cinta de alto volumen de 500mm a 800mm',
    productivityMetric: 'Distribución masiva para arrozales y llanuras exigentes',
    imageUrl: 'https://images.unsplash.com/photo-1594913785162-e6785b49d524?auto=format&fit=crop&q=80&w=800',
    description: 'La solución definitiva para la fertilización a gran escala. Cuentan con cinta de goma transportadora accionada de manera proporcional a la velocidad de avance, asegurando dosificaciones precisas ante cualquier relieve.',
    specs: {
      'Ancho de labor': '24 metros (M3000) / 36 metros (Quasar y Magnum)',
      'Dosificación': 'Cinta de goma reforzada con rodillos de acero al boro',
      'Chasis': 'Arrastre con rueda de mando o carro balancín direccional',
      'Balanzas': 'Sistemas de monitoreo Hook con celdas de carga opcionales'
    },
    priceVariants: [
      { name: 'Línea M3000 XS - Arrastre Tolva 3000 lts', price: '16.438,00' },
      { name: 'Línea M3000 XS Inox - Arrastre Tolva 3000 lts', price: '18.068,00' },
      { name: 'Línea M3000 XS - Balancín Direccional 3000 lts', price: '18.892,00' },
      { name: 'Línea QUASAR 3700 - Arrastre Tolva 3700 lts', price: '16.407,00' },
      { name: 'Línea QUASAR 3700 Inox - Arrastre Tolva 3700 lts', price: '19.111,00' },
      { name: 'Línea QUASAR 3700 - Balancín Direccional 11L15 3700 lts', price: '19.534,00' },
      { name: 'Línea MAGNUM e+ - Arrastre Tolva 5000 lts', price: '14.970,00' },
      { name: 'Línea MAGNUM e+ Inox - Arrastre 5000 lts', price: '29.515,00' },
      { name: 'Línea MAGNUM e+ - Balancín Tolva 5000 lts', price: '31.821,00' },
      { name: 'Línea TITANIUM - Arrastre Tolva 6500 lts', price: '33.421,00' },
      { name: 'Línea TITANIUM Inox - Arrastre Tolva 6500 lts', price: '37.711,00' },
      { name: 'Línea QUANTUM - Arrastre Tolva 8000 lts', price: '35.380,00' },
      { name: 'Línea QUANTUM - Arrastre Tolva 10000 lts', price: '36.664,00' }
    ]
  },
  {
    id: 'fert_omega_autopropulsada',
    name: 'Fertilizadora Autopropulsada Bernardin OMEGA',
    category: 'fertilizadoras',
    model: 'Gama OMEGA 5000 y OMEGA 6500',
    benefitText: 'Cabina presurizada con aire acondicionado y filtro de carbón activo',
    productivityMetric: 'Motor turbodiésel MWM de 165 HP con caja EATON sincronizada',
    imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800',
    description: 'El acoplamiento tecnológico total en fertilización de precisión. Suspensión neumática independiente en las 4 ruedas y frenos de disco de alta fuerza. Cuenta con computadora VERION con mapeador satelital de dosis variable.',
    isNew: true,
    specs: {
      'Motor': 'MWM Turbodiésel 6 cilindros, refrigerado por agua, 165 HP',
      'Transmisión': 'EATON de 5 marchas sincronizadas de alta resistencia',
      'Suspensión': 'Totalmente neumática con pulmones activos',
      'Control': 'Pantalla táctil VERION con dosis variable georreferenciada'
    },
    priceVariants: [
      { name: 'OMEGA 5000 - Tolva 5000 lts, botalón de 36 m', price: '446.425,00' },
      { name: 'OMEGA 6500 - Tolva 6500 lts, botalón de 44 m', price: '508.925,00' }
    ]
  },

  // CATEGORIA 3: SEGADORAS
  {
    id: 'segadora_tambores',
    name: 'Segadora de Tambores Bernardin Series Z',
    category: 'segadoras',
    model: 'Línea de Suspensión Reforzada para Pasturas',
    benefitText: 'Dispositivo mecánico de seguridad contra golpes y repliegue',
    productivityMetric: 'Velocidad de corte inigualable con ajuste fino de altura',
    imageUrl: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800',
    description: 'Acopla perfectamente a tractores pequeños o medianos desde 40hp. Sistema de plegado mecánico e hidráulico opcional. Cuchillas y platos tratados para máxima duración contra piedras.',
    specs: {
      'Tambores': '2 tambores rotantes simétricos con cuchillas palanca',
      'Protección': 'Cortina de lona protectora metálica de alta seguridad',
      'Eje': 'Accionamiento directo por toma de fuerza integrada',
      'Montaje': 'Adaptable a enganches hidráulicos estándar de 3 puntos'
    },
    priceVariants: [
      { name: 'Modelo Z 010/H - Ancho de labor 1,65 m (Min 40 HP)', price: '5.637,00' },
      { name: 'Modelo Z 010/1H - Ancho de labor 1,85 m (Min 60 HP)', price: '5.931,00' }
    ]
  },
  {
    id: 'segadora_discos_samba',
    name: 'Segadora de Discos Bernardin SAMBA',
    category: 'segadoras',
    model: 'Línea SAMBA de Alta Producción en Pastos',
    benefitText: 'Mecanismo de corte LITECUT rápido con cambio ágil de cuchillas',
    productivityMetric: 'Suspensión lateral por muelles compensadores de terreno',
    imageUrl: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=800',
    description: 'Excelente ajuste de copiado de terreno para cortes al ras libre de malezas. Placas de desgaste en patines deslizantes construidas en aceros especiales antidesgaste.',
    specs: {
      'Corte': 'LITECUT con discos elípticos de alto perfil',
      'Cuchillas': 'Cambio ultrarápido mediante palanca tensora',
      'Seguridad': 'Fusibles mecánicos independientes por cada disco',
      'Segadoras': 'Apta para trabajar en pendientes de hasta 30 grados'
    },
    priceVariants: [
      { name: 'SAMBA 201 - Ancho 2,00m - 5 Discos 10 Cuchillas (30hp)', price: '10.985,00' },
      { name: 'SAMBA 201 Premium - Enganche rápido reforzado', price: '13.135,00' },
      { name: 'SAMBA 241 - Ancho 2,40m - 6 Discos 12 Cuchillas (45hp)', price: '16.352,00' },
      { name: 'SAMBA 281 - Ancho 2,80m - 7 Discos 14 Cuchillas (60hp)', price: '17.547,00' },
      { name: 'SAMBA 321 - Ancho 3,20m - 8 Discos 16 Cuchillas (75hp)', price: '19.077,00' }
    ]
  },
  {
    id: 'segadora_perfectcut',
    name: 'Segadoras de Discos & Acondicionadoras PerfectCUT',
    category: 'segadoras',
    model: 'Gama PerfectCUT y Acondicionadoras de Arrastre',
    benefitText: 'Platos de corte PerfectCUT con engranajes en baño de aceite continuo',
    productivityMetric: 'Acondicionador con rodillos de goma helicoidales para forraje premium',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800',
    description: 'Segadoras premium de discos autocompensables. Diseñadas para secado rápido y homogéneo en la producción de heno y silos proteicos. Las de arrastre permiten anchos notables minimizando el pisoteo.',
    isNew: true,
    specs: {
      'Caja de Engranajes': 'Totalmente sellada, libre de mantenimiento periódico',
      'Conector': 'Conexión hidráulica rápida KENNFIXX integrada',
      'Rodado': 'Llantas de arrastre 400/50x15" de excelente flotación',
      'Velocidad': 'Corte eficiente sin repicar, excelente tasa de rebrote'
    },
    priceVariants: [
      { name: 'KDT 260 - Ancho 2,60m - 6 Discos 12 Cuchillas (70hp)', price: '19.976,00' },
      { name: 'KDT 300 - Ancho 3,00m - 7 Discos 14 Cuchillas (80hp)', price: '21.756,00' },
      { name: 'KDT 340 - Ancho 3,40m - 8 Discos 16 Cuchillas (90hp)', price: '23.322,00' },
      { name: 'KDC 300 - Arrastre sin Acondicionador 3,00m (80hp)', price: '46.163,00' },
      { name: 'KDC 340 - Arrastre sin Acondicionador 3,40m (90hp)', price: '46.719,00' },
      { name: 'KDC 390 - Arrastre sin Acondicionador 3,90m (100hp)', price: '52.281,00' },
      { name: 'KDC 301 W - Arrastre con Acondicionador de Rodillos 3,00m', price: '58.399,00' },
      { name: 'KDC 341 W - Arrastre con Acondicionador de Rodillos 3,40m', price: '61.736,00' }
    ]
  },

  // CATEGORIA 4: LINEA DE FORRAJES Y GRANOS
  {
    id: 'emb_forraje',
    name: 'Embutidoras y Quebradoras de Forraje Bernardin',
    category: 'forrajes',
    model: 'Sistemas Integrados de Ensilado y Bolsa',
    benefitText: 'Embutido uniforme con compactación óptima libre de aire',
    productivityMetric: 'Altísima productividad: hasta 140 tn/h con caja quebradora doble',
    imageUrl: 'https://images.unsplash.com/photo-1594913785162-e6785b49d524?auto=format&fit=crop&q=80&w=800',
    description: 'Maquinaria robusta para la conservación de granos húmedos y forrajes. Cuentan con noria de carga lateral accionada de forma hidráulica y rollo diente grueso o fino configurable para el quebrado de maíz.',
    specs: {
      'Capacidad': 'Silo bolsas de 6 o 9 pies intercambiables',
      'Compactación': 'Freno de ruedas mecánico regulable de gran agarre',
      'Accionamiento': 'Toma de fuerza del tractor 540 rpm, mínimo 70hp',
      'Opcionales': 'Kit inoculador con bomba eléctrica, tolva sinfín de carga'
    },
    priceVariants: [
      { name: 'Embutidora de Forraje 6\' - Capacidad 30 tn/h', price: '14.920,00' },
      { name: 'Embutidora/Quebradora (x1 Caja) - Bolsa 6\' (25 tn/h)', price: '17.612,00' },
      { name: 'Embutidora/Quebradora (x1 Caja) - Bolsa 9\' (25 tn/h)', price: '20.128,00' },
      { name: 'Embutidora/Quebradora (x1 Caja) - Bolsa 6\' (50 tn/h)', price: '23.172,00' },
      { name: 'Embutidora/Quebradora (x1 Caja) - Bolsa 9\' (70 tn/h)', price: '29.812,00' },
      { name: 'Embutidora/Quebradora (x2 Cajas) - Bolsa 6\' (100 tn/h)', price: '38.727,00' },
      { name: 'Embutidora/Quebradora (x2 Cajas) - Bolsa 9\' (140 tn/h)', price: '48.862,00' }
    ]
  },
  {
    id: 'racionadoras_rollos',
    name: 'Transportadores de Rollos & Tolvas Racionadoras',
    category: 'forrajes',
    model: 'Equipos para Movimiento de Rollos y Alimentación',
    benefitText: 'Chasis tubular reforzado de alta resistencia a la flexión llanera',
    productivityMetric: 'Optimizado para la alimentación directa del rodeo ganadero',
    imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800',
    description: 'Chasis de alta sustentación equipado con neumáticos de alta flotación. Tolva de descarga con sinfines lubricados al baño de aceite continuo para alimentos balanceados y silos.',
    specs: {
      'Transporte': 'Ruedas de alta flotación para potreros húmedos',
      'Cuerpos': 'Estructuras de descarga telescópicas de largo alcance',
      'Sinfín': 'Diámetro de descarga robusto de accionamiento hidráulico',
      'Tracción': 'Lanza de tiro con amortiguador contra baches estructurales'
    },
    priceVariants: [
      { name: 'Transportador de Rollos - Capacidad: 1 Rollo (Standard 1.1 tn)', price: '1.965,00' },
      { name: 'Transportador de Rollos - Capacidad: 2 Rollos (Cilindros Hidráulicos)', price: '5.323,00' },
      { name: 'Elevador de Rollos - Altura máx 4 mts (1.1 tn)', price: '5.919,00' },
      { name: 'Transportador de Rollos de Arrastre - Capacidad: 6 Rollos (Cargador)', price: '16.289,00' },
      { name: 'Tolva Racionadora 3 TT - 2 celdas, llantas 11L16', price: '9.388,00' },
      { name: 'Tolva Racionadora 6 TT - hasta 4 celdas, llantas alta flotación', price: '19.584,00' },
      { name: 'Tolva Racionadora 9 TT - hasta 4 celdas, llantas especiales', price: '25.694,00' }
    ]
  },

  // CATEGORIA 5: PROCESADORAS DE ALIMENTO (MOLEDORAS Y QUEBRADORAS)
  {
    id: 'procesadoras_aba',
    name: 'Moledoras-Mezcladoras ABA Bernardin',
    category: 'procesadoras',
    model: 'Gama de Plantas de Procesamiento de Alimento Balanceado (MINI a MAXI)',
    benefitText: 'Molienda fina y mezclado perfecto en minutos con mínimo consumo energético',
    productivityMetric: 'Desde 200 kg/h (Fincas pequeñas) hasta 4.0 tn/h (Grandes agropecuarias)',
    imageUrl: 'https://images.unsplash.com/photo-1534013414124-8141ee174e1a?auto=format&fit=crop&q=80&w=800',
    description: 'Plantas elaboradoras de alimento para aves, bovinos y porcinos. Estructuras fijas con motor eléctrico o móviles accionadas por toma de fuerza de tractor. Balanzas electrónicas de recetas opcionales.',
    specs: {
      'Tambores': 'Martillos de acero especial cementado intercambiables',
      'Mezclador': 'Sinfín interior vertical de flujo helicoidal ascendente',
      'Balanzas': 'Sistemas Hook con indicador electrónico y recetas en modelos premium',
      'Chasis': 'Reforzado con tolva de pesaje de carga baja'
    },
    priceVariants: [
      { name: 'Plantas MINI 50k - Productividad 200 kg/h (Fija s/motor)', price: '2.471,00' },
      { name: 'Plantas MINI 100k - Productividad 400 kg/h (Fija s/motor)', price: '4.282,00' },
      { name: 'PRIMMA 300k - Móvil TDF (Capacidad 1.2 tn/h)', price: '9.256,00' },
      { name: 'PRIMMA 300k - Fija s/motores eléctricos', price: '8.071,00' },
      { name: 'MEDDIUM 500k - Móvil TDF (Capacidad 2.0 tn/h)', price: '11.184,00' },
      { name: 'MEDDIUM 500k - Fija s/motores eléctricos', price: '10.096,00' },
      { name: 'MAXI 1000k - Móvil TDF (Capacidad 4.0 tn/h)', price: '15.746,00' }
    ]
  },
  {
    id: 'quebradoras_fijas_moviles',
    name: 'Quebradoras de Granos Bernardin Series TM',
    category: 'procesadoras',
    model: 'Modelos Fijos y Transportables de Alta Velocidad',
    benefitText: 'Quebrado homogoneo sin pérdidas por pulverización fina',
    productivityMetric: 'Hasta 60 toneladas por hora para procesos industriales continuos',
    imageUrl: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=800',
    description: 'Equipadas con rolos templados de excelente durabilidad para la trituración homogénea de maíz y sorgo. Opción de botalón plegable y sinfín hidráulico en modelos transportables.',
    specs: {
      'Rolos': 'Par de rodillos estrías finas o gruesas templados',
      'Mando': 'Acoplamiento cardánico con junta homocinética de seguridad',
      'Rodado': 'Carro de traslado de llantas reforzadas 6.50x16',
      'Caudal': 'Sinfín de alimentación de paso variable de gran caudal'
    },
    priceVariants: [
      { name: 'Moledora Transportable - 3000 kg/h (Zaranda 8mm)', price: '11.187,00' },
      { name: 'Moledora Transportable - 9000 kg/h (Zaranda 8mm)', price: '15.139,00' },
      { name: 'Quebradora Fija TM 45 - Eléctrica con soporte p/motor 3hp', price: '5.890,00' },
      { name: 'Quebradora Fija TM 100 - Eléctrica con soporte', price: '5.796,00' },
      { name: 'Quebradora Fija TM 200 - Eléctrica con soporte 20hp', price: '8.042,00' },
      { name: 'Quebradora Fija TM 270 - Eléctrica con soporte 50hp', price: '12.760,00' },
      { name: 'Quebradora Móvil TM 100 - TDF tractor c/carro y neumáticos', price: '9.705,00' },
      { name: 'Quebradora Móvil TM 200 - TDF tractor', price: '12.737,00' },
      { name: 'Quebradora Móvil TM 240 - TDF telescópica plegable', price: '17.478,00' }
    ]
  },

  // CATEGORIA 6: RASTRAS, TERRENO Y NIVELADORAS
  {
    id: 'rastras_acondicionadoras',
    name: 'Rastras Rápidas Acondicionadoras ARES',
    category: 'rastras',
    model: 'Gama Ares Pesada de Discos para Prep de Suelo',
    benefitText: 'Doble hilera de discos dentados con rolo trasero tubular',
    productivityMetric: 'Roturación rápida en suelos ultra-compactados del llano',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800',
    description: 'Diseñadas para la rotura rápida del suelo y preparación ideal para siembra directa. Incorporan rodamientos blindados de discos libres de mantenimiento y regulación hidráulica cómoda por cilindros dobles.',
    specs: {
      'Discos': 'Doble hilera de discos elípticos de 22"',
      'Espaciamiento': 'Distancia óptima de 25 cm para fluir rastrojos',
      'Soporte': 'Pliegue hidráulico integrado en modelos desde 4.00m',
      'Seguridad': 'Brazos portadiscos con elastómeros de amortiguación activos'
    },
    priceVariants: [
      { name: 'Rastra ARES BTHD40 - Ancho 4,00m - Cuerpo plegable', price: '38.303,00' },
      { name: 'Rastra ARES BTHD45 - Ancho 4,50m', price: '40.281,00' },
      { name: 'Rastra ARES BTHD50 - Ancho 5,00m', price: '42.259,00' },
      { name: 'Rastra ARES BTHD60 - Ancho 6,00m', price: '45.676,00' },
      { name: 'Rastra Suspendida BT30 - Ancho 3,00m', price: '13.950,00' },
      { name: 'Rastra Suspendida BT35 - Ancho 3,50m', price: '15.661,00' },
      { name: 'Rastra Suspendida BT40 - Ancho 4,00m', price: '23.081,00' }
    ]
  },
  {
    id: 'niveladoras_terreno',
    name: 'Niveladoras de Arrastre & Subsoladores',
    category: 'rastras',
    model: 'Niveladoras Serie B y Subsoladores Suspendidos GB',
    benefitText: 'Cuchillas en acero al boro cementado de excelente resistencia',
    productivityMetric: 'Excelente emparejamiento de camellones y curvas de nivel agrícolas',
    imageUrl: 'https://images.unsplash.com/photo-1534013414124-8141ee174e1a?auto=format&fit=crop&q=80&w=800',
    description: 'Niveladoras articuladas ideales para canalización de riesgos y adecuación de terrenos planos. Subsoladores pesados de púas con protección contra piedras por fusible mecánico.',
    specs: {
      'Hoyadoras': 'Hoyadora suspendida mechas autoalineables',
      'Desmalezadora': 'Cuchillas oscilantes de alta resistencia en acero al boro',
      'Cinta': 'Niveladoras de 5 cilindros hidráulicos integrados',
      'Chasis': 'Estructural de alto espesor 150x100x8 mm de viga tubular'
    },
    priceVariants: [
      { name: 'Niveladora de Arrastre torre baja con 5 cilindros', price: '12.002,00' },
      { name: 'Niveladora de Arrastre torre alta con 5 cilindros', price: '12.931,00' },
      { name: 'Niveladora de Arrastre Articulada 3.60 m', price: '18.186,00' },
      { name: 'Niveladora Trasera 3 puntos - Labor 2.15 mts', price: '2.291,00' },
      { name: 'Niveladora Trasera 3 puntos de Cilindro Hidráulico 2.30 mts', price: '2.855,00' },
      { name: 'Subsolador GB 30.4 (4 Púas) - Ancho 3.0 m (130-150hp)', price: '17.173,00' },
      { name: 'Subsolador GB 30.6 (6 Púas) - Ancho 3.0 m (150-170hp)', price: '19.151,00' },
      { name: 'Subsolador GB 40.8 (8 Púas) - Ancho 4.0 m (160-190hp)', price: '24.366,00' }
    ]
  },
  {
    id: 'hoyadoras_desmalezadoras',
    name: 'Desmalezadoras, Hoyadoras y Equipos Auxiliares',
    category: 'rastras',
    model: 'Gama de Limpieza y Preparación Territorial',
    benefitText: 'Hélices de acero reforzadas con safe de fricción de gran protección',
    productivityMetric: 'Múltiples opciones de corte suspendidas y de arrastre reforzadas',
    imageUrl: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800',
    description: 'Chasis robusto y resistente diseñado para desmonte en potreros, desmalezado vial y forestal. Maquinaria preparada para resistir el trabajo rudo constante.',
    specs: {
      'Cuchillas': 'Sistema de cuchillas oscilantes de aleación forjada',
      'Hoyadoras': 'Equipadas con mechas desde 230mm hasta 380mm',
      'Chipeadoras': 'Capacidad de triturado de ramas hasta 150mm',
      'Transmisión': 'Cajas multiplicadoras en baño de aceite de alta resistencia'
    },
    priceVariants: [
      { name: 'Desmalezadora Liviana Suspendida - Labor 1.50 m', price: '2.487,00' },
      { name: 'Desmalezadora Liviana Arrastre - Labor 2.00 m', price: '4.842,00' },
      { name: 'Desmalezadora Reforzada Suspendida - Labor 1.50 m', price: '2.948,00' },
      { name: 'Desmalezadora Reforzada Arrastre - Labor 2.00 m', price: '5.188,00' },
      { name: 'Desmalezadora Vial - Labor 3.50 m con 2 hélices', price: '19.626,00' },
      { name: 'Hoyadora Suspendida con mecha certificada', price: '2.967,00' },
      { name: 'Trituradora de Ramas Suspendida (Accionamiento hidráulico)', price: '7.527,00' },
      { name: 'Plataforma Stripper Algodón Alysa - Labor 3.75 m', price: '75.818,00' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test_1',
    name: 'Yovany Albarrán',
    location: 'Calabozo, Guárico',
    crop: 'Asociación de Arroceros de Guárico',
    quote: 'La tecnología de botalón suspendido de Bernardin aguantó la zafra completa bajo el fango del sistema de riego del río Guárico sin dar tirones. Lo que más valoramos aquí es que si llamamos al soporte técnico de Bernardin, al día siguiente llega la camioneta de repuestos original directo hasta el portón de la hacienda. Eso vale oro.',
    rating: 5,
    machineUsed: 'Pulverizadora Xion ARAG',
    avatarUrl: 'https://picsum.photos/seed/farmer1/100/100'
  },
  {
    id: 'test_2',
    name: 'Ing. Mercedes Torres',
    location: 'Turén, Portuguesa',
    crop: 'Cultivos de Maíz y Girasol Turén',
    quote: 'Aquí en Portuguesa la competencia es dura y el factor tiempo aprieta. Compramos la Fertilizadora Magnum e+ de arrastre por cinta y logramos nutrir todo nuestro lote en un tiempo récord. No desperdicia material, y la dosificación proporcional nos ahorró casi un 15% de insumos.',
    rating: 5,
    machineUsed: 'Fertilizadora Magnum e+',
    avatarUrl: 'https://picsum.photos/seed/farmer2/100/100'
  },
  {
    id: 'test_3',
    name: 'Don Ramón Ortega',
    location: 'Barinas, Edo. Barinas',
    crop: 'Hacienda La Fortaleza (Sorgo y Forrajes)',
    quote: 'Las plantas ABA MINI y las embutidoras de Bernardin son lo más confiable que ha llegado a mi finca. No tienen computadoras complicadas que te dejen varado en medio de la llanura bajo lluvias inclementes. Solidez industrial pura. Bernardin entiende la realidad del llano.',
    rating: 5,
    machineUsed: 'Planta ABA MINI & Embutidora 6\'',
    avatarUrl: 'https://picsum.photos/seed/farmer3/100/100'
  }
];

export const DEALER_BRANCHES: DealerBranch[] = [
  {
    id: 'branch_acarigua',
    city: 'Acarigua (Sede Principal & Concesionario)',
    state: 'Portuguesa',
    address: 'Av. Circunvalación Sur, Local 14-A, Zona Industrial Acarigua',
    phone: '+58 (255) 621-1250',
    email: 'ventas.acarigua@bernardin.com.ve',
    whatsapp: '584145551234',
    manager: 'Ing. Carlos Mendoza (Gerente de Repuestos y Servicio)'
  },
  {
    id: 'branch_calabozo',
    city: 'Calabozo (Sucursal Central de Riego)',
    state: 'Guárico',
    address: 'Calle Principal cruce con Carretera Nacional, Frente a la Represa',
    phone: '+58 (246) 871-3320',
    email: 'soporte.calabozo@bernardin.com.ve',
    whatsapp: '584125555678',
    manager: 'Téc. Argenis Silva (Coordinador de Campo)'
  },
  {
    id: 'branch_barinas',
    city: 'Barinas (Concesionario y Distribución)',
    state: 'Barinas',
    address: 'Av. Agustín Codazzi, Galpón Bernardin, Zona de Talleres',
    phone: '+58 (273) 542-8800',
    email: 'contacto.barinas@bernardin.com.ve',
    whatsapp: '584165559012',
    manager: 'Roberto Cárdenas (Atención Comercial)'
  }
];

export const KEY_DIFFERENTIALS = [
  {
    title: 'Repuestos Originales en Suelo Nacional',
    description: 'Almacén central ubicado en Acarigua con más de 12.000 repuestos originales catalogados (correas, cuchillas, filtros, camisas, piñones y rodamientos). Despacho rápido para que tu maquinaria de zafra nunca se detenga.',
    bulletPoint: 'Evita perder valioso tiempo buscando piezas en el exterior.',
    iconName: 'Wrench'
  },
  {
    title: 'Unidades de Soporte Móvil',
    description: 'Nuestras patrullas técnicas equipadas con herramientas especializadas y mecánicos altamente calificados se trasladan directo hasta tu parcela en Portuguesa, Barinas, Guárico, Cojedes y Yaracuy.',
    bulletPoint: 'Atención experimentada con riguroso sello Bernardin.',
    iconName: 'Truck'
  },
  {
    title: 'Asesoría de Labranza y Forraje',
    description: 'Diseñamos tu planta procesadora ABA o calculamos el ancho de rastra y potencia que tu tractor necesita de acuerdo con las condiciones arcillosas y húmedas del suelo nacional.',
    bulletPoint: 'Ingeniería robusta y dimensionada a tus necesidades campestres.',
    iconName: 'Calculator'
  }
];

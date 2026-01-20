export interface Product {
    id: string;
    name: string;
    category: 'cargadores' | 'cables' | 'audifonos' | 'powerbanks' | 'smartwatches' | 'accesorios';
    price: number;
    originalPrice?: number;
    description: string;
    image: string;
    featured: boolean;
    tags: ('nuevo' | 'popular' | 'oferta')[];
    stock: boolean;
    whatsappMessage: string;
}

export const products: Product[] = [
    {
        id: 'cargador-25w-samsung',
        name: 'Cargador Original Samsung 25W USB-C',
        category: 'cargadores',
        price: 45,
        originalPrice: 65,
        description: 'Carga súper rápida para Samsung Galaxy A15, A05s, A54 y serie S. Calidad garantizada.',
        image: 'https://image-us.samsung.com/us/smartphones/galaxy-note10/accessories/gallery/ep-ta800_white/EP-TA800_002_L-Perspective_White_USMod.jpg',
        featured: true,
        tags: ['popular', 'nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cargador Samsung 25W que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cargador-30w-motorola',
        name: 'Cargador Motorola TurboPower 30W',
        category: 'cargadores',
        price: 55,
        originalPrice: 75,
        description: 'Carga TurboPower original para Motorola Moto G14, G54, G84 y más. Incluye cable USB-C.',
        image: 'https://m.media-amazon.com/images/I/61jgjfb3zoL._AC_SL1500_.jpg',
        featured: true,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cargador Motorola 30W que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'funda-redmi-13c',
        name: 'Funda Silicona Pro para Redmi 13C',
        category: 'accesorios',
        price: 20,
        description: 'Protección premium transparente con bordes reforzados para el Redmi 13C.',
        image: 'https://ae01.alicdn.com/kf/S7a9f75ed9cae42a8bef4a34b469a10031.jpg',
        featured: true,
        tags: ['popular', 'nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la funda para Redmi 13C que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'funda-galaxy-a15',
        name: 'Funda Hybrid Clear para Galaxy A15',
        category: 'accesorios',
        price: 25,
        description: 'Diseño ultra delgado y resistente para el nuevo Samsung Galaxy A15.',
        image: 'https://images.samsung.com/is/image/samsung/p6pim/uk/ef-qa156ctegww/gallery/uk-galaxy-a15-a15-5g-ef-qa156-ef-qa156ctegww-539281734',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la funda para Galaxy A15 que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'adaptador-otg-usbc',
        name: 'Adaptador Metálico USB-C OTG',
        category: 'accesorios',
        price: 15,
        description: 'Conecta memorias USB, mouse o teclados a tu celular Android fácilmente.',
        image: 'https://m.media-amazon.com/images/I/413bZHV%2BuEL._AC_SL1500_.jpg',
        featured: false,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Adaptador OTG que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'funda-galaxy-a05s-hybrid',
        name: 'Funda Armor Hybrid Galaxy A05s',
        category: 'accesorios',
        price: 30,
        description: 'Protección de grado militar para tu Samsung A05s. Resistente a caídas fuertes.',
        image: 'https://media.ldlc.com/r1600/ld/products/00/06/09/18/LD0006091886.jpg',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la funda Armor para Galaxy A05s que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cargador-20w-apple',
        name: 'Cargador 20W USB-C (Estilo iPhone)',
        category: 'cargadores',
        price: 35,
        originalPrice: 50,
        description: 'Carga rápida garantizada para iPhone 11 al 15. Compacto y seguro.',
        image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MWVV3?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=Z0NhK081OTZRcVdjS2kxLys5ZGpDUWtuVHYzMERCZURia3c5SzJFOTlPaUxZRW05UENvR2I1ditwQTlTUkJwZHVBYVpQODZ2VDA1a1lBSm83UHYrTWc',
        featured: false,
        tags: ['popular', 'oferta'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cargador 20W USB-C que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'redmi-buds-6-play',
        name: 'Audífonos Redmi Buds 6 Play',
        category: 'audifonos',
        price: 39,
        originalPrice: 55,
        description: 'Sonido potente, larga batería y conexión estable Bluetooth 5.3.',
        image: 'https://mistore.fi/cdn/shop/files/RedmiBuds6Play_1.png',
        featured: true,
        tags: ['nuevo', 'popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa los Redmi Buds 6 Play que vi en su catálogo. ¿Está disponible? 💚'
    },
    // ... remaining original products adjusted ...
    {
        id: 'cable-ugreen-usbc-60w',
        name: 'Cable Ugreen USB-C a USB-C 60W',
        category: 'cables',
        price: 25,
        description: 'Cable reforzado de nylon, 1 metro. Soporta carga rápida PD.',
        image: 'https://m.media-amazon.com/images/I/61N+6Ea4O4L._AC_SL1500_.jpg',
        featured: true,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cable Ugreen USB-C que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'powerbank-xiaomi-20k',
        name: 'Power Bank Xiaomi 20,000mAh',
        category: 'powerbanks',
        price: 85,
        originalPrice: 110,
        description: 'Carga hasta 3 dispositivos a la vez. Ideal para viajes largos.',
        image: 'https://i01.appmifile.com/v1/MI_18455B3E4DA70622637B8C838A00BC99/pms_1567595353.44755152.jpg',
        featured: true,
        tags: ['popular', 'oferta'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la Power Bank Xiaomi 20k que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'smartwatch-t900-ultra',
        name: 'Smartwatch T900 Ultra (Serie 9 Clone)',
        category: 'smartwatches',
        price: 75,
        originalPrice: 100,
        description: 'Llamadas Bluetooth, notificaciones, modo deporte y pantalla HD.',
        image: 'https://m.media-amazon.com/images/I/61Z6-Wv5XqL._AC_SL1500_.jpg',
        featured: true,
        tags: ['popular', 'oferta'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Smartwatch T900 Ultra que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'soporte-moto-impermeable',
        name: 'Soporte de Moto Impermeable',
        category: 'accesorios',
        price: 30,
        description: 'Protección total contra lluvia y vibraciones. Ideal para delivery.',
        image: 'https://m.media-amazon.com/images/I/71Xm8+I+FLL._AC_SL1500_.jpg',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Soporte de Moto que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cargador-33w-xiaomi',
        name: 'Combo Cargador 33W + Cable Turbo',
        category: 'cargadores',
        price: 45,
        originalPrice: 65,
        description: 'Especial para Xiaomi y Redmi con carga turbo 33W.',
        image: 'https://i01.appmifile.com/v1/MI_18455B3E4DA70622637B8C838A00BC99/pms_1623830919.46782245.png',
        featured: true,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Combo 33W Xiaomi que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'audifonos-lenovo-lp40',
        name: 'Audífonos Lenovo LP40 Pro',
        category: 'audifonos',
        price: 35,
        originalPrice: 45,
        description: 'Diseño semi-in-ear ergonómico y sonido cristalino.',
        image: 'https://m.media-amazon.com/images/I/51r2XkS9vBL._AC_SL1200_.jpg',
        featured: false,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa los Lenovo LP40 Pro que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cargador-65w-gan',
        name: 'Cargador 65W GaN Multipuerto',
        category: 'cargadores',
        price: 110,
        originalPrice: 150,
        description: 'Carga tu laptop y celular al mismo tiempo. Tecnología GaN.',
        image: 'https://m.media-amazon.com/images/I/61R1q1QxVvL._AC_SL1500_.jpg',
        featured: false,
        tags: ['popular', 'nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cargador 65W GaN que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cable-micro-usb-hoco',
        name: 'Cable Micro-USB Hoco Largo',
        category: 'cables',
        price: 12,
        description: 'Cable económico y duradero para modelos clásicos.',
        image: 'https://m.media-amazon.com/images/I/51KzL+b6TGL._AC_SL1000_.jpg',
        featured: false,
        tags: [],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cable Micro-USB que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'cable-magsafe-iphone',
        name: 'Cable Lightning Reforzado 2m',
        category: 'cables',
        price: 20,
        description: 'Doble longitud para mayor comodidad. Base reforzada.',
        image: 'https://m.media-amazon.com/images/I/61m1h9+W6-L._AC_SL1500_.jpg',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Cable Lightning 2m que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'powerbank-magsafe',
        name: 'Power Bank MagSafe 5,000mAh',
        category: 'powerbanks',
        price: 65,
        description: 'Magnetismo fuerte para iPhone 12 en adelante. Carga sin cables.',
        image: 'https://m.media-amazon.com/images/I/51vTq9S3kVL._AC_SL1500_.jpg',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la Power Bank MagSafe que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'smartwatch-serie-8-ultra-max',
        name: 'Smartwatch Watch 8 Ultra Max',
        category: 'smartwatches',
        price: 90,
        originalPrice: 130,
        description: 'La mejor calidad en materiales y fluidez de sistema.',
        image: 'https://m.media-amazon.com/images/I/61-u8yv8r9L._AC_SL1500_.jpg',
        featured: false,
        tags: ['popular', 'oferta'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Watch 8 Ultra Max que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'soporte-auto-magnetico',
        name: 'Soporte Auto Magnético 360',
        category: 'accesorios',
        price: 15,
        description: 'Fijación fuerte y rotación completa. No daña la rejilla.',
        image: 'https://m.media-amazon.com/images/I/61eU3v+U9vL._AC_SL1500_.jpg',
        featured: false,
        tags: ['nuevo'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa el Soporte Auto Magnético que vi en su catálogo. ¿Está disponible? 💚'
    },
    {
        id: 'mica-privacidad-iphone',
        name: 'Mica de Vidrio Privacidad 9H',
        category: 'accesorios',
        price: 20,
        description: 'Vidrio templado que impide que vean tu pantalla de lado.',
        image: 'https://m.media-amazon.com/images/I/71Y+8m1Y4bL._AC_SL1500_.jpg',
        featured: false,
        tags: ['popular'],
        stock: true,
        whatsappMessage: 'Hola! Me interesa la Mica de Privacidad que vi en su catálogo. ¿Está disponible? 💚'
    }
];

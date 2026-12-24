// ☕ Carta digital (página /carta, pensada para el QR de las mesas).
// ⚠️ PENDIENTE: platos y precios son EJEMPLOS hasta que la dueña facilite la carta real.
//    Mientras CARTA_DE_EJEMPLO sea true se muestra un aviso discreto arriba.
//
// Cómo se escribe cada cosa:
// - Textos: 'Texto' (igual en los dos idiomas) o { es: 'Texto', en: 'Text' }.
// - precio: 2.2  ·  dos tamaños: [2.2, 3.4] (se ve "2,20 / 3,40")  ·  suplemento: '+0,50' con extra: true.
// - marcas: 'recomendado' 👍, 'invierno' ❄️, 'verano' ☀️, 'casero' (obrador propio), 'vegano', 'sinGluten'.
// - imagen: ruta en /public/images/ (p. ej. '/images/tarta-queso.webp') o null.
//   Las de /images/ejemplo/ son fotos provisionales con licencia libre (ver CREDITOS.md en esa carpeta):
//   cámbialas por fotos reales de los productos en cuanto las haya.
// - Cada sección puede llevar imagen (foto ancha bajo el título) y encuadre (qué parte de la foto se ve).

export const CARTA_DE_EJEMPLO = true;

export const DESTACADO = {
  etiqueta: { es: 'Destacado del mes', en: 'Highlight of the month' },
  titulo: '#KohTaoLatte',
  texto: {
    es: 'Doble espresso, leche cremosa, un toque de coco y canela. Nuestro guiño a la isla que nos da nombre.',
    en: 'Double espresso, creamy milk, a hint of coconut and cinnamon. Our nod to the island that gives us our name.',
  },
  precio: 3.9,
  imagen: '/images/ejemplo/destacado.webp',
};

export const SECCIONES = [
  {
    id: 'cafes',
    imagen: '/images/ejemplo/cafes.webp',
    encuadre: '50% 55%',
    titulo: { es: 'Cafés', en: 'Coffee' },
    subtitulo: { es: 'Recién molido, cada mañana', en: 'Freshly ground every morning' },
    nota: { es: 'Precios: taza pequeña / grande', en: 'Prices: small / large cup' },
    items: [
      { nombre: 'Espresso', precio: [1.3, 1.7] },
      { nombre: 'Cortado', precio: 1.4 },
      { nombre: { es: 'Café con leche', en: 'Café con leche (latte)' }, precio: [1.6, 2.2] },
      { nombre: 'Americano', precio: [1.5, 2] },
      { nombre: { es: 'Leche manchada', en: 'Milk with a dash of coffee' }, precio: 1.5 },
      { nombre: 'Capuchino', descripcion: { es: 'Espuma de leche y cacao', en: 'Milk foam and cocoa' }, precio: [2.2, 3] },
      { nombre: 'Flat White', descripcion: { es: 'Doble espresso con leche texturizada', en: 'Double espresso with velvety milk' }, precio: 2.6, marcas: ['recomendado'] },
      { nombre: 'Latte', precio: [2.2, 3] },
      { nombre: { es: 'Bombón', en: 'Bombón (condensed milk)' }, descripcion: { es: 'Con leche condensada', en: 'With condensed milk' }, precio: 1.8 },
      { nombre: 'Mocha', descripcion: { es: 'Espresso, chocolate y leche', en: 'Espresso, chocolate and milk' }, precio: 3.2 },
      { nombre: '#KohTaoLatte', descripcion: { es: 'Coco y canela', en: 'Coconut and cinnamon' }, precio: 3.9, marcas: ['recomendado'] },
    ],
  },
  {
    id: 'sin-cafe',
    imagen: '/images/ejemplo/sin-cafe.webp',
    encuadre: '50% 55%',
    titulo: '#NoCoffee',
    subtitulo: { es: 'Para los que no son de café', en: 'For non-coffee lovers' },
    items: [
      { nombre: { es: 'Colacao', en: 'Cocoa milk' }, precio: 1.8 },
      { nombre: { es: 'Chocolate a la taza', en: 'Thick hot chocolate' }, precio: 2.8, marcas: ['invierno'] },
      { nombre: 'Matcha Latte', precio: [3.2, 3.9] },
      { nombre: 'Chai Latte', precio: 3.2 },
      { nombre: 'Dirty Chai', descripcion: { es: 'Chai con un shot de espresso', en: 'Chai with an espresso shot' }, precio: 3.8, marcas: ['recomendado'] },
      { nombre: 'Golden Latte', descripcion: { es: 'Cúrcuma, jengibre y canela', en: 'Turmeric, ginger and cinnamon' }, precio: 3.5 },
    ],
    extras: {
      titulo: { es: 'Extras', en: 'Extras' },
      items: [
        { nombre: { es: 'Leche vegetal (avena, soja, almendra)', en: 'Plant milk (oat, soy, almond)' }, precio: '+0,30' },
        { nombre: { es: 'Leche sin lactosa', en: 'Lactose-free milk' }, precio: '+0,00' },
        { nombre: { es: 'Shot extra de espresso', en: 'Extra espresso shot' }, precio: '+0,60' },
        { nombre: { es: 'Sirope (caramelo, vainilla, avellana)', en: 'Syrup (caramel, vanilla, hazelnut)' }, precio: '+0,50' },
        { nombre: { es: 'Nata', en: 'Whipped cream' }, precio: '+0,60' },
      ],
    },
  },
  {
    id: 'tes',
    imagen: '/images/ejemplo/tes.webp',
    encuadre: '50% 50%',
    titulo: { es: 'Tés e infusiones', en: 'Tea & infusions' },
    subtitulo: { es: 'Una pausa sin prisa', en: 'A slow break' },
    items: [
      { nombre: { es: 'Té verde', en: 'Green tea' }, precio: 1.8 },
      { nombre: { es: 'Té negro', en: 'Black tea' }, precio: 1.8 },
      { nombre: 'Rooibos', precio: 1.8 },
      { nombre: { es: 'Té moruno con hierbabuena', en: 'Moroccan mint tea' }, precio: 2.2, marcas: ['recomendado'] },
      { nombre: { es: 'Manzanilla', en: 'Chamomile' }, precio: 1.6 },
      { nombre: { es: 'Poleo menta', en: 'Pennyroyal mint' }, precio: 1.6 },
      { nombre: { es: 'Infusión de frutos rojos', en: 'Red berries infusion' }, precio: 1.8 },
    ],
  },
  {
    id: 'frias',
    imagen: '/images/ejemplo/frias.webp',
    encuadre: '50% 60%',
    titulo: { es: 'Bebidas frías', en: 'Cold drinks' },
    subtitulo: { es: 'Refrescantes y caseras', en: 'Refreshing and homemade' },
    items: [
      { nombre: { es: 'Café con hielo', en: 'Iced coffee' }, precio: 1.8, marcas: ['verano'] },
      { nombre: 'Iced Latte', precio: 3.2, marcas: ['verano'] },
      { nombre: 'Iced Matcha', precio: 3.9, marcas: ['verano'] },
      { nombre: 'Frappé', descripcion: { es: 'Café, caramelo o vainilla', en: 'Coffee, caramel or vanilla' }, precio: 3.9, marcas: ['verano'] },
      { nombre: { es: 'Limonada casera', en: 'Homemade lemonade' }, precio: 2.8, marcas: ['casero'] },
      { nombre: { es: 'Refrescos', en: 'Soft drinks' }, precio: 2 },
      { nombre: { es: 'Agua mineral', en: 'Mineral water' }, precio: 1.2 },
    ],
  },
  {
    id: 'zumos',
    titulo: { es: 'Zumos y smoothies', en: 'Juices & smoothies' },
    subtitulo: { es: 'Fruta natural, al momento', en: 'Fresh fruit, made to order' },
    tipo: 'fichas',
    items: [
      { nombre: { es: 'Zumo de naranja', en: 'Orange juice' }, descripcion: { es: 'Naranja recién exprimida', en: 'Freshly squeezed orange' }, precio: [2.5, 3.5], etiqueta: 'Classic', imagen: '/images/ejemplo/zumo-naranja.webp' },
      { nombre: 'Tropical', descripcion: { es: 'Mango, piña y maracuyá', en: 'Mango, pineapple and passion fruit' }, precio: 4.5, etiqueta: 'Koh Tao', imagen: '/images/ejemplo/zumo-tropical.webp', marcas: ['recomendado'] },
      { nombre: 'Red Energy', descripcion: { es: 'Fresa, plátano y naranja', en: 'Strawberry, banana and orange' }, precio: 4.5, etiqueta: 'Energy', imagen: '/images/ejemplo/red-energy.webp' },
      { nombre: 'Green Detox', descripcion: { es: 'Manzana, espinaca, pepino y jengibre', en: 'Apple, spinach, cucumber and ginger' }, precio: 4.8, etiqueta: 'Detox', imagen: '/images/ejemplo/green-detox.webp', marcas: ['vegano'] },
      { nombre: { es: 'Batido de chocolate', en: 'Chocolate shake' }, descripcion: { es: 'Con nata', en: 'With whipped cream' }, precio: 4, etiqueta: { es: 'Batido', en: 'Shake' }, imagen: '/images/ejemplo/batido-chocolate.webp' },
    ],
  },
  {
    id: 'dulces',
    imagen: '/images/ejemplo/dulces.webp',
    encuadre: '50% 45%',
    titulo: { es: 'Tartas y dulces', en: 'Cakes & sweets' },
    subtitulo: { es: 'De nuestro obrador', en: 'Baked in-house' },
    bloques: [
      {
        titulo: { es: 'Tartas', en: 'Cakes' },
        items: [
          { nombre: { es: 'Tarta de queso', en: 'Baked cheesecake' }, descripcion: { es: 'Cremosa y horneada, con base de galleta', en: 'Creamy and baked, on a biscuit base' }, precio: 4.5, marcas: ['casero', 'recomendado'] },
          { nombre: 'Carrot cake', descripcion: { es: 'Zanahoria y nueces con frosting de queso', en: 'Carrot and walnuts with cream cheese frosting' }, precio: 4.5, marcas: ['casero'] },
          { nombre: { es: 'Tres chocolates', en: 'Triple chocolate' }, descripcion: { es: 'Chocolate negro, con leche y blanco', en: 'Dark, milk and white chocolate' }, precio: 4.5, marcas: ['casero'] },
          { nombre: { es: 'Tarta del día', en: 'Cake of the day' }, descripcion: { es: 'Pregunta por la de hoy', en: 'Ask for today’s' }, precio: 4.5, marcas: ['casero'] },
        ],
      },
      {
        titulo: { es: 'Bollería', en: 'Pastries' },
        items: [
          { nombre: { es: 'Croissant de mantequilla', en: 'Butter croissant' }, precio: 1.8 },
          { nombre: { es: 'Napolitana de chocolate', en: 'Chocolate pastry' }, precio: 2 },
          { nombre: { es: 'Croissant mixto', en: 'Ham & cheese croissant' }, precio: 3.2 },
          { nombre: { es: 'Bizcocho casero (porción)', en: 'Homemade sponge cake (slice)' }, precio: 2.5, marcas: ['casero'] },
          { nombre: 'Cookies', descripcion: { es: 'Pregunta por las variedades', en: 'Ask for flavours' }, precio: 2.5, marcas: ['casero'] },
          { nombre: { es: 'Churros con chocolate', en: 'Churros with hot chocolate' }, precio: 3.5, marcas: ['invierno'] },
        ],
      },
    ],
  },
  {
    id: 'tostadas',
    imagen: '/images/ejemplo/tostadas.webp',
    encuadre: '50% 50%',
    titulo: { es: 'Tostadas', en: 'Toasts' },
    subtitulo: { es: 'Media o entera', en: 'Half or whole' },
    nota: { es: 'Precios: media / entera', en: 'Prices: half / whole' },
    bloques: [
      {
        titulo: { es: 'Clásicas', en: 'Classics' },
        items: [
          { nombre: { es: 'Aceite de oliva virgen extra', en: 'Extra virgin olive oil' }, precio: [1.5, 2.2] },
          { nombre: { es: 'Tomate y AOVE', en: 'Tomato and olive oil' }, precio: [1.8, 2.5], marcas: ['recomendado'] },
          { nombre: { es: 'Mantequilla y mermelada', en: 'Butter and jam' }, precio: [1.8, 2.5] },
          { nombre: { es: 'Tomate y jamón serrano', en: 'Tomato and serrano ham' }, precio: [2.8, 4] },
          { nombre: { es: 'Tomate, atún y orégano', en: 'Tomato, tuna and oregano' }, precio: [2.5, 3.5] },
          { nombre: { es: 'Zurrapa de lomo', en: 'Zurrapa (spiced pork spread)' }, precio: [2.5, 3.5], marcas: ['invierno'] },
        ],
      },
      {
        titulo: 'Signature',
        destacado: true,
        items: [
          { nombre: 'Avocado Toast', descripcion: { es: 'Pan de masa madre, aguacate, huevo poché y semillas', en: 'Sourdough, avocado, poached egg and seeds' }, precio: 6.5, marcas: ['recomendado'] },
          { nombre: { es: 'Salmón y queso crema', en: 'Salmon & cream cheese' }, descripcion: { es: 'Salmón ahumado, queso crema, rúcula y eneldo', en: 'Smoked salmon, cream cheese, rocket and dill' }, precio: 7 },
          { nombre: 'Burrata', descripcion: { es: 'Burrata, tomates asados, pesto y pistacho', en: 'Burrata, roasted tomatoes, pesto and pistachio' }, precio: 7.5 },
          { nombre: { es: 'Tostada francesa', en: 'French toast' }, descripcion: { es: 'Brioche, frutos rojos, sirope de arce y nata', en: 'Brioche, red berries, maple syrup and cream' }, precio: 6.5, marcas: ['casero'] },
        ],
      },
    ],
    extras: {
      titulo: { es: 'Añade a tu tostada', en: 'Add to your toast' },
      items: [
        { nombre: { es: 'Aguacate', en: 'Avocado' }, precio: '+1,50' },
        { nombre: { es: 'Huevo', en: 'Egg' }, precio: '+1,00' },
        { nombre: { es: 'Pavo', en: 'Turkey' }, precio: '+1,20' },
        { nombre: { es: 'Pan sin gluten', en: 'Gluten-free bread' }, precio: '+1,00' },
      ],
    },
  },
  {
    id: 'salado',
    imagen: '/images/ejemplo/salado.webp',
    encuadre: '50% 45%',
    titulo: { es: 'Sándwiches y bagels', en: 'Sandwiches & bagels' },
    subtitulo: { es: 'Para el mediodía', en: 'For lunchtime' },
    items: [
      { nombre: { es: 'Sándwich mixto', en: 'Ham & cheese toastie' }, descripcion: { es: 'Jamón cocido y queso', en: 'Cooked ham and cheese' }, precio: 3.5 },
      { nombre: { es: 'Mixto con huevo', en: 'Toastie with egg' }, descripcion: { es: 'Jamón cocido, queso y huevo a la plancha', en: 'Ham, cheese and fried egg' }, precio: 4.5 },
      { nombre: 'Club Koh Tao', descripcion: { es: 'Pollo, bacon, lechuga, tomate y mayonesa', en: 'Chicken, bacon, lettuce, tomato and mayo' }, precio: 7.5, marcas: ['recomendado'] },
      { nombre: { es: 'Bagel de salmón', en: 'Salmon bagel' }, descripcion: { es: 'Queso crema, salmón ahumado y rúcula', en: 'Cream cheese, smoked salmon and rocket' }, precio: 6.5 },
      { nombre: { es: 'Bagel vegetal', en: 'Veggie bagel' }, descripcion: { es: 'Hummus, aguacate, tomate y brotes', en: 'Hummus, avocado, tomato and sprouts' }, precio: 6, marcas: ['vegano'] },
    ],
  },
];

export const ALERGENOS_AVISO = {
  es: 'Si tienes alguna alergia o intolerancia, pregúntanos: te informamos de los alérgenos de cada producto.',
  en: 'If you have any allergy or intolerance, just ask: we will tell you the allergens in each product.',
};

// Recomendaciones de la portada ("Selección del mes"). etiquetas: dos palabras que lo describen.
export const RECOMENDACIONES = [
  {
    nombre: 'Carrot cake',
    descripcion: { es: 'Zanahoria, nueces y frosting de queso, hecha cada mañana por nuestra dueña.', en: 'Carrot, walnuts and cream cheese frosting, made every morning by our owner.' },
    etiquetas: [{ es: 'Casera', en: 'Homemade' }, { es: 'Especiada', en: 'Spiced' }],
    imagen: '/images/recomendacion-tartas.jpg',
  },
  {
    nombre: '#KohTaoLatte',
    descripcion: { es: 'Doble espresso, leche cremosa, coco y canela.', en: 'Double espresso, creamy milk, coconut and cinnamon.' },
    etiquetas: [{ es: 'Tropical', en: 'Tropical' }, { es: 'Suave', en: 'Smooth' }],
    imagen: '/images/ejemplo/kohtao-latte.webp',
  },
  {
    nombre: 'Avocado Toast',
    descripcion: { es: 'Pan de masa madre, aguacate, huevo poché y semillas.', en: 'Sourdough, avocado, poached egg and seeds.' },
    etiquetas: [{ es: 'Fresca', en: 'Fresh' }, { es: 'Completa', en: 'Hearty' }],
    imagen: '/images/ejemplo/avocado-toast.webp',
  },
];

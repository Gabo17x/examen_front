const TASA_COP = 4000; // USD -> COP

const formateador = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export const formatearPrecio = (valor) => formateador.format(valor);

// Solo queremos frutas; este objeto filtra y traduce
const NOMBRES_ES = {
  Apple: 'Manzana',
  Kiwi: 'Kiwi',
  Lemon: 'Limón',
  Mulberry: 'Mora',
  Strawberry: 'Fresa',
  Watermelon: 'Sandía',
};

const TIPOS = {
  Apple: 'De mesa',
  Kiwi: 'De mesa',
  Watermelon: 'De mesa',
  Lemon: 'Cítricas',
  Mulberry: 'Frutos rojos',
  Strawberry: 'Frutos rojos',
};

export const esFruta = (p) => p.title in NOMBRES_ES;

export const normalizarFruta = (p) => ({
  id: p.id,
  titulo: NOMBRES_ES[p.title] ?? p.title,
  precio: Math.round((p.price * TASA_COP) / 100) * 100, // COP por kilo
  imagen: p.thumbnail,
  categoria: TIPOS[p.title] ?? 'Otras',
});
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'f1',
    name: 'Clásica al Romero',
    description: 'Romero fresco, sal marina, aceite de oliva virgen extra.',
    price: '$6.50',
    category: 'focaccia',
    imageUrl: 'https://picsum.photos/600/400?random=1',
    popular: true
  },
  {
    id: 'f2',
    name: 'Pomodorini y Albahaca',
    description: 'Tomates cherry, albahaca fresca, orégano.',
    price: '$7.50',
    category: 'focaccia',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    popular: true
  },
  {
    id: 'f3',
    name: 'Tartufo y Hongos',
    description: 'Crema de trufa, hongos silvestres, mozzarella.',
    price: '$9.00',
    category: 'focaccia',
    imageUrl: 'https://picsum.photos/600/400?random=3'
  },
  {
    id: 'f4',
    name: 'Aceitunas Negras',
    description: 'Aceitunas negras, tomillo, cebolla morada.',
    price: '$7.00',
    category: 'focaccia',
    imageUrl: 'https://picsum.photos/600/400?random=4'
  },
  {
    id: 'c1',
    name: 'Espresso Doble',
    description: 'Doble shot, rico e intenso.',
    price: '$3.50',
    category: 'coffee',
    imageUrl: 'https://picsum.photos/600/400?random=5'
  },
  {
    id: 'c2',
    name: 'Cappuccino Artesanal',
    description: 'Espuma de leche sedosa, espresso, toque de cacao.',
    price: '$4.50',
    category: 'coffee',
    imageUrl: 'https://picsum.photos/600/400?random=6',
    popular: true
  },
  {
    id: 'c3',
    name: 'Cold Brew Vainilla',
    description: 'Macerado 12 horas, toque de vaina de vainilla.',
    price: '$5.00',
    category: 'coffee',
    imageUrl: 'https://picsum.photos/600/400?random=7'
  },
  {
    id: 'c4',
    name: 'Latte Macchiato',
    description: 'Leche vaporizada manchada con espresso.',
    price: '$4.75',
    category: 'coffee',
    imageUrl: 'https://picsum.photos/600/400?random=8'
  }
];

export const NAV_LINKS = [
  { name: 'Nosotros', href: '#about' },
  { name: 'Menú', href: '#menu' },
  { name: 'Concierge IA', href: '#concierge' },
  { name: 'Visítanos', href: '#contact' },
];
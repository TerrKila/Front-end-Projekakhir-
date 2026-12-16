export const menuItems = [
  {
    id: 'p1',
    name: 'Butterscotch Coffee Latte',
    category: 'Coffee',
    price: 15000,
    image: '/assets/ButterscotchCoffeeLatte_15k.jpg',
    desc: 'Espresso lembut, susu creamy, dan manis butterscotch.',
  },
  {
    id: 'p2',
    name: 'Caramel Coffee Latte',
    category: 'Coffee',
    price: 15000,
    image: '/assets/CaramelCoffeeLatte_15k.jpg',
    desc: 'Perpaduan kopi dan karamel yang seimbang.',
  },
  {
    id: 'p3',
    name: 'Chocolate Milk',
    category: 'Non Coffee',
    price: 18000,
    image: '/assets/Chocolattemilk_18k.jpg',
    desc: 'Cokelat kaya rasa dengan susu segar.',
  },
  {
    id: 'p4',
    name: 'Coffee Americano',
    category: 'Coffee',
    price: 10000,
    image: '/assets/CoffeAmericano_10k.jpg',
    desc: 'Espresso dengan karakter kopi yang bold.',
  },
  {
    id: 'p5',
    name: 'Brown Sugar Coffee Latte',
    category: 'Coffee',
    price: 15000,
    image: '/assets/T_Brownsugarcoffeelatte_15k.jpg',
    desc: 'Kopi susu dengan sentuhan gula aren.',
  },
  {
    id: 'p6',
    name: 'Brown Sugar Matcha Latte',
    category: 'Matcha',
    price: 20000,
    image: '/assets/BrownSugarMatchaLatte_20k.jpg',
    desc: 'Matcha earthy, susu, dan brown sugar.',
  },
  {
    id: 'p7',
    name: 'Butterscotch Matcha Latte',
    category: 'Matcha',
    price: 20000,
    image: '/assets/ButterscotchMatchaLatte_20k.jpg',
    desc: 'Matcha khas Tabuh dengan butterscotch.',
  },
  {
    id: 'p8',
    name: 'Caramel Matcha Latte',
    category: 'Matcha',
    price: 20000,
    image: '/assets/Caramelmatchalatte.jpg',
    desc: 'Matcha creamy dengan karamel.',
  },
];

export const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);

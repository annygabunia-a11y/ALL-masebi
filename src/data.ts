export interface Product {
  id: string;
  amount: number;
  price: number;
  color: string;
  iconColor: string;
  buttonColor: string;
  buttonHoverColor: string;
  redirectUrl: string;
  isPremium?: boolean;
}

export const products: Product[] = [
  {
    id: 'p1',
    amount: 2195,
    price: 70,
    color: 'pink',
    iconColor: 'text-pink-500',
    buttonColor: 'bg-purple-600',
    buttonHoverColor: 'hover:bg-purple-500',
    redirectUrl: 'https://tiny.keepz.me/bdh28bz2'
  },
  {
    id: 'p2',
    amount: 3688,
    price: 120,
    color: 'darkpink',
    iconColor: 'text-rose-600',
    buttonColor: 'bg-purple-600',
    buttonHoverColor: 'hover:bg-purple-500',
    redirectUrl: 'https://tiny.keepz.me/muwkcy96'
  },
  {
    id: 'p3',
    amount: 5532,
    price: 170,
    color: 'lightpurple',
    iconColor: 'text-purple-400',
    buttonColor: 'bg-purple-600',
    buttonHoverColor: 'hover:bg-purple-500',
    redirectUrl: 'https://tiny.keepz.me/5bmd358r'
  },
  {
    id: 'p4',
    amount: 9288,
    price: 250,
    color: 'golden',
    iconColor: 'text-yellow-400',
    buttonColor: 'bg-yellow-500',
    buttonHoverColor: 'hover:bg-yellow-400',
    redirectUrl: 'https://tiny.keepz.me/5bmd358r',
    isPremium: true
  }
];

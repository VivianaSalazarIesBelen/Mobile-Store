export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  providerId: number;
  stock: number;
}

export const products = [
  { id: 1, name: 'Phone XL', price: 799, description: 'A large phone...', providerId: 101, stock: 10 },
  { id: 2, name: 'Phone Mini', price: 699, description: 'A great phone...', providerId: 102, stock: 5 },
  { id: 3, name: 'Phone Standard', price: 299, description: '', providerId: 101, stock: 0 },
];

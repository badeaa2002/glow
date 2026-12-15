export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export type Newproduct = {
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export interface CartItem {
  id: number;
  image: string;
  name: string;
  price: number;
  quantity: number;
}

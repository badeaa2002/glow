export type Product = {
  id: string;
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
  id: string;
  image: string;
  name: string;
  price: number;
  quantity: number;
}

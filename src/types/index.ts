export type Monster = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
};

export type CartItem = Monster & {
  quantity: number;
};

// export type CartItem = Pick<Monster, 'id' | 'name' | 'price' > & {
//     quantity: number
// }
// export type CartItem = Omit<Monster, 'id' | 'name' | 'price' > & {
//     quantity: number
// }

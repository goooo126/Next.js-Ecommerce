export interface ProductCart {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  thumbnail: string;
}

export interface CartData {
  products: ProductCart[];
  total: number;
  discountedTotal: number;
  totalQuantity: number;
}
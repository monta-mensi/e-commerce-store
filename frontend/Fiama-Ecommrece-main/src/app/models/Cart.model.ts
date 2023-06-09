import { Product } from "./Product.model";

export class Cart {
    id?: number;
    product: Product;
    quantity: number;
}
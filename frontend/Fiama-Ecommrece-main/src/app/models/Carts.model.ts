import { Cart } from "./Cart.model";
import { Client } from "./Client.model";
import { Product } from "./Product.model";

export  class Carts {
    id?: number;
    client: Client;
    items: Cart[];
}
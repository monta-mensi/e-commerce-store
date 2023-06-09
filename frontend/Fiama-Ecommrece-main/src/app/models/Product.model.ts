export class Product {
    id?: number;
    nom?: string;
    photo?: string | null;
    prix_unitaire?: number;
    description?: string;
    ref?: string;
    remise?: number;
    stock?: number;
    categories?:string[];
    delai?: string;
    point?: number;
  
  }
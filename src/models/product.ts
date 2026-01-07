export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
}

// In-memory storage
export const products: Product[] = [];

import { Request, Response } from 'express';
import { Product, products } from '../models/product';

export const createProduct = (req: Request, res: Response) => {
    const { name, description, price } = req.body;
    
    if (!name || !price) {
        res.status(400).json({ message: 'Name and price are required' });
        return;
    }

    const newProduct: Product = {
        id: Date.now().toString(),
        name,
        description: description || '',
        price: Number(price)
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
};

export const getProducts = (req: Request, res: Response) => {
    res.json(products);
};

export const getProductById = (req: Request, res: Response) => {
    const { id } = req.params;
    const product = products.find(p => p.id === id);

    if (!product) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }

    res.json(product);
};

export const updateProduct = (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description, price } = req.body;

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }

    const updatedProduct = {
        ...products[productIndex],
        id, // Ensure ID doesn't change
        name: name || products[productIndex].name,
        description: description || products[productIndex].description,
        price: price !== undefined ? Number(price) : products[productIndex].price
    };

    products[productIndex] = updatedProduct;
    res.json(updatedProduct);
};

export const deleteProduct = (req: Request, res: Response) => {
    const { id } = req.params;
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }

    products.splice(productIndex, 1);
    res.status(204).send();
};

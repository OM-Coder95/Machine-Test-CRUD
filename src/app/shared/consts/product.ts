import { Iproduct } from "../models/product";

export const productArr: Array<Iproduct> = [
    {
        id: "P001",
        productName: "iPhone 15",
        price: "65000",
        category: "Electronics",
        productImg: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
        isAvailable: true
    },
    {
        id: "P002",
        productName: "Samsung Galaxy S24",
        price: "72000",
        category: "Electronics",
        productImg: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        isAvailable: true
    },
    {
        id: "P003",
        productName: "Nike Air Max",
        price: "4500",
        category: "Fashion",
        productImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        isAvailable: false
    },
    {
        id: "P004",
        productName: "Levi's Jeans",
        price: "2500",
        category: "Fashion",
        productImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
        isAvailable: true
    },
    {
        id: "P005",
        productName: "MacBook Air M2",
        price: "95000",
        category: "Electronics",
        productImg: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
        isAvailable: true
    },
    {
        id: "P006",
        productName: "Office Chair",
        price: "5500",
        category: "Furniture",
        productImg: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500",
        isAvailable: false
    },
    {
        id: "P007",
        productName: "Wooden Table",
        price: "8500",
        category: "Furniture",
        productImg: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500",
        isAvailable: true
    },
    {
        id: "P008",
        productName: "Headphones",
        price: "1800",
        category: "Accessories",
        productImg: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        isAvailable: true
    },
    {
        id: "P009",
        productName: "Smart Watch",
        price: "3500",
        category: "Accessories",
        productImg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        isAvailable: false
    },
    {
        id: "P010",
        productName: "Canon Camera",
        price: "55000",
        category: "Electronics",
        productImg: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        isAvailable: true
    }
];

export const categoriesArr: Array<string> = [
    "Electronics",
    "Fashion",
    "Furniture",
    "Accessories",
    "Sports",
    "Home Appliances",
    "Books",
    "Beauty"
];
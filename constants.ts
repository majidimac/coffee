import { Material, Product, FixedCost } from './types';

/**
 * This file contains the initial data for the application.
 * This data is used to populate the state when the application is first loaded.
 */

export const INITIAL_MATERIALS: Material[] = [
    { id: 'm1', name: 'دانه قهوه (عربیکا)', unit: 'کیلوگرم', costPerUnit: 800000 },
    { id: 'm2', name: 'شیر پرچرب', unit: 'لیتر', costPerUnit: 35000 },
    { id: 'm3', name: 'سیروپ کارامل', unit: 'لیتر', costPerUnit: 450000 },
    { id: 'm4', name: 'پودر شکلات', unit: 'کیلوگرم', costPerUnit: 300000 },
    { id: 'm5', name: 'لیوان بیرون‌بر', unit: 'عدد', costPerUnit: 2000 },
    { id: 'm6', name: 'پاکت قهوه (250 گرم)', unit: 'عدد', costPerUnit: 5000 },
    { id: 'm7', name: 'پاکت قهوه (1 کیلو)', unit: 'عدد', costPerUnit: 12000 },
];

export const INITIAL_FIXED_COSTS: FixedCost[] = [
    { id: 'fc1', name: 'اجاره مغازه', amount: 15000000 },
    { id: 'fc2', name: 'حقوق باریستا', amount: 12000000 },
    { id: 'fc3', name: 'قبض برق', amount: 2000000 },
    { id: 'fc4', name: 'اینترنت و تلفن', amount: 500000 },
    { id: 'fc5', name: 'مالیات و عوارض', amount: 1000000 },
];

export const INITIAL_PRODUCTS: Product[] = [
    {
        id: 'p1',
        name: 'اسپرسو سینگل',
        sellingPrice: 45000,
        dailySalesEstimate: 30,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 }, // 18g coffee
            { materialId: 'm5', amount: 1 },    // 1 cup
        ]
    },
    {
        id: 'p2',
        name: 'کاپوچینو',
        sellingPrice: 65000,
        dailySalesEstimate: 20,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.15 }, // 150ml milk
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p3',
        name: 'لاته',
        sellingPrice: 70000,
        dailySalesEstimate: 25,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.2 },  // 200ml milk
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p4',
        name: 'موکا',
        sellingPrice: 85000,
        dailySalesEstimate: 10,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.2 },
            { materialId: 'm4', amount: 0.02 }, // 20g chocolate
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p5',
        name: 'فروش قهوه (1 کیلو)',
        sellingPrice: 1100000,
        dailySalesEstimate: 1,
        unit: 'بسته',
        recipe: [
            { materialId: 'm1', amount: 1 },    // 1kg coffee
            { materialId: 'm7', amount: 1 },    // 1 bag
        ]
    }
];